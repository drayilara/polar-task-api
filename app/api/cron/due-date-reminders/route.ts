// app/api/cron/due-date-reminders/route.ts
// Cron job endpoint that runs HOURLY to send timezone-aware due date reminders
// - Sends reminders at 8 AM in each user's local timezone
// - 3 reminders per task: day before, day of, day after
//
// OPTIMIZED VERSION:
// - Queries flat `memberships` collection directly by timezone (not all workspaces)
// - Uses collection group query for tasks (1 query per member, not per project)
// - Batch sends emails via Resend (up to 100 per API call)
// - Batch updates Firestore (up to 500 per batch)

// triger

import { NextResponse } from 'next/server'
import { db, FieldValue } from '@/lib/firebase-admin'
import resend from '@/lib/resend-client'
import {
  taskDueSoonEmailHtml,
  taskDueTodayEmailHtml,
  taskOverdueEmailHtml
} from '@/lib/email-templates/task-assignment-html'

// =========================================
// Types
// =========================================

type MembershipDoc = {
  id: string
  workspaceId: string
  userId: string
  email?: string
  timezone?: string
  emailEnabled?: boolean  // User's email notification preference
  role: string
}

type TaskDoc = {
  id: string
  workspaceId: string
  projectId: string
  title: string
  description?: string
  priority?: string
  status: string
  endDate: FirebaseFirestore.Timestamp | null
  assignees: string[]
  isArchived: boolean
  completedAt?: FirebaseFirestore.Timestamp | null
  lastDueSoonNotificationAt: FirebaseFirestore.Timestamp | null
  lastDayOfNotificationAt: FirebaseFirestore.Timestamp | null
  lastOverdueNotificationAt: FirebaseFirestore.Timestamp | null
}

type EmailPayload = {
  from: string
  to: string
  subject: string
  html: string
}

type TaskUpdate = {
  ref: FirebaseFirestore.DocumentReference
  field: 'lastDueSoonNotificationAt' | 'lastDayOfNotificationAt' | 'lastOverdueNotificationAt'
}

type InAppNotification = {
  workspaceId: string
  userId: string
  notification: {
    type: string
    taskId: string
    taskTitle: string
    projectId: string
    workspaceId: string
    eventId: string
  }
}

// =========================================
// Timezone Helper Functions
// =========================================

/**
 * Get all IANA timezone names
 */
function getAllTimezones(): string[] {
  try {
    return Intl.supportedValuesOf('timeZone')
  } catch {
    // Fallback for older environments - common timezones
    return [
      'UTC',
      'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
      'America/Toronto', 'America/Vancouver', 'America/Mexico_City', 'America/Sao_Paulo',
      'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Moscow',
      'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Singapore',
      'Asia/Dubai', 'Asia/Kolkata', 'Asia/Seoul',
      'Australia/Sydney', 'Australia/Melbourne', 'Pacific/Auckland',
      'Africa/Cairo', 'Africa/Lagos', 'Africa/Johannesburg'
    ]
  }
}

/**
 * Check if a timezone is currently at 8 AM (8:00-8:59)
 */
function isTimezoneAt8AM(timezone: string): boolean {
  try {
    const now = new Date()
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      hour12: false
    })
    const hourStr = formatter.format(now)
    const hour = parseInt(hourStr, 10)
    return hour === 8
  } catch {
    return false
  }
}

/**
 * Get today's date in a specific timezone as YYYY-MM-DD
 */
function getTodayInTimezone(timezone: string): string {
  const now = new Date()
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
  return formatter.format(now) // Returns YYYY-MM-DD
}

/**
 * Add days to a YYYY-MM-DD string and return new YYYY-MM-DD string
 */
function addDaysToDateStr(dateStr: string, days: number): string {
  const date = new Date(dateStr + 'T12:00:00Z') // Use noon to avoid DST issues
  date.setDate(date.getDate() + days)
  return date.toISOString().split('T')[0]
}

/**
 * Format date for email display
 */
function formatDateForEmail(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

/**
 * Chunk array for Firestore 'in' queries (max 30) and batch operations
 */
function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

// =========================================
// Main Cron Handler
// =========================================
export async function GET(request: Request) {
  // Verify cron secret (Vercel sends this header for cron jobs)
  const authHeader = request.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET

  // In production, verify the cron secret
  if (process.env.NODE_ENV === 'production' && cronSecret) {
    if (authHeader !== `Bearer ${cronSecret}`) {
      console.error('[DueDateReminders] Unauthorized cron request')
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  // Allow manual trigger in development with ?test=true
  const url = new URL(request.url)
  const isTestRun = url.searchParams.get('test') === 'true'

  const now = new Date()
  const currentHourUTC = now.getUTCHours()

  console.log(`[DueDateReminders] Starting cron job at ${currentHourUTC}:00 UTC`, { isTestRun })

  // Results tracking
  const results = {
    timezonesAt8AM: [] as string[],
    membersAt8AM: 0,
    membersProcessed: 0,
    emailsCollected: 0,
    emailsSent: 0,
    taskUpdates: 0,
    dueSoon: { found: 0, notified: 0 },
    dueToday: { found: 0, notified: 0 },
    overdue: { found: 0, notified: 0 },
    errors: [] as string[]
  }

  try {
    // =========================================
    // Step 1: Find all timezones currently at 8 AM
    // =========================================
    const allTimezones = getAllTimezones()
    const timezonesAt8AM = allTimezones.filter(tz => isTimezoneAt8AM(tz))

    results.timezonesAt8AM = timezonesAt8AM
    console.log(`[DueDateReminders] Timezones at 8 AM: ${timezonesAt8AM.length}`, timezonesAt8AM.slice(0, 10))

    if (timezonesAt8AM.length === 0) {
      console.log('[DueDateReminders] No timezones at 8 AM, exiting')
      return NextResponse.json({
        success: true,
        message: 'No timezones currently at 8 AM',
        timestamp: now.toISOString(),
        results
      })
    }

    // =========================================
    // Step 2: Query flat memberships directly by timezone
    // =========================================
    console.log('[DueDateReminders] Querying memberships by timezone...')
    const timezoneChunks = chunkArray(timezonesAt8AM, 30) // Firestore 'in' max is 30
    const allMembersAt8AM: MembershipDoc[] = []

    for (const chunk of timezoneChunks) {
      const snapshot = await db
        .collection('memberships')
        .where('timezone', 'in', chunk)
        .get()

      for (const doc of snapshot.docs) {
        allMembersAt8AM.push({
          id: doc.id,
          ...doc.data()
        } as MembershipDoc)
      }
    }

    results.membersAt8AM = allMembersAt8AM.length
    console.log(`[DueDateReminders] Found ${allMembersAt8AM.length} members at 8 AM`)

    if (allMembersAt8AM.length === 0) {
      console.log('[DueDateReminders] No members at 8 AM, exiting')
      return NextResponse.json({
        success: true,
        message: 'No members currently at 8 AM',
        timestamp: now.toISOString(),
        results
      })
    }

    // =========================================
    // Step 3: Collect all emails and task updates (don't send yet)
    // =========================================
    const emailsToSend: EmailPayload[] = []
    const taskUpdates: TaskUpdate[] = []
    const inAppNotifications: InAppNotification[] = []

    // Process members in parallel batches of 10
    const MEMBER_BATCH_SIZE = 10

    for (let i = 0; i < allMembersAt8AM.length; i += MEMBER_BATCH_SIZE) {
      const memberBatch = allMembersAt8AM.slice(i, i + MEMBER_BATCH_SIZE)
      await Promise.all(
        memberBatch.map(member =>
          collectEmailsForMember(member, emailsToSend, taskUpdates, inAppNotifications, results)
        )
      )
    }

    results.membersProcessed = allMembersAt8AM.length
    results.emailsCollected = emailsToSend.length
    console.log(`[DueDateReminders] Collected ${emailsToSend.length} emails to send`)

    // =========================================
    // Step 4: Batch send all emails via Resend (max 100 per batch)
    // =========================================
    if (emailsToSend.length > 0) {
      console.log(`[DueDateReminders] Sending ${emailsToSend.length} emails in batches...`)
      const EMAIL_BATCH_SIZE = 100

      for (let i = 0; i < emailsToSend.length; i += EMAIL_BATCH_SIZE) {
        const emailBatch = emailsToSend.slice(i, i + EMAIL_BATCH_SIZE)
        try {
          await resend.batch.send(emailBatch)
          results.emailsSent += emailBatch.length
          console.log(`[DueDateReminders] Sent batch of ${emailBatch.length} emails (${i + emailBatch.length}/${emailsToSend.length})`)
        } catch (error: any) {
          console.error(`[DueDateReminders] Error sending email batch:`, error)
          results.errors.push(`Email batch error: ${error?.message || 'Unknown error'}`)
        }
      }
    }

    // =========================================
    // Step 5: Batch update all task notification timestamps
    // =========================================
    if (taskUpdates.length > 0) {
      console.log(`[DueDateReminders] Updating ${taskUpdates.length} task notification timestamps...`)
      const FIRESTORE_BATCH_SIZE = 500

      for (let i = 0; i < taskUpdates.length; i += FIRESTORE_BATCH_SIZE) {
        const updateBatch = taskUpdates.slice(i, i + FIRESTORE_BATCH_SIZE)
        try {
          const batch = db.batch()
          updateBatch.forEach(({ ref, field }) => {
            batch.update(ref, { [field]: FieldValue.serverTimestamp() })
          })
          await batch.commit()
          results.taskUpdates += updateBatch.length
          console.log(`[DueDateReminders] Updated batch of ${updateBatch.length} tasks (${i + updateBatch.length}/${taskUpdates.length})`)
        } catch (error: any) {
          console.error(`[DueDateReminders] Error updating task batch:`, error)
          results.errors.push(`Task update batch error: ${error?.message || 'Unknown error'}`)
        }
      }
    }

    // =========================================
    // Step 6: Create in-app notifications (non-blocking)
    // =========================================
    if (inAppNotifications.length > 0) {
      console.log(`[DueDateReminders] Creating ${inAppNotifications.length} in-app notifications...`)
      // Create in parallel but don't block on errors
      await Promise.allSettled(
        inAppNotifications.map(({ workspaceId, userId, notification }) =>
          createInAppNotification(workspaceId, userId, notification)
        )
      )
    }

    console.log('[DueDateReminders] Cron job completed', results)

    return NextResponse.json({
      success: true,
      timestamp: now.toISOString(),
      results
    })

  } catch (error: any) {
    console.error('[DueDateReminders] Cron job failed:', {
      message: error?.message,
      code: error?.code,
      details: error?.details,
      metadata: error?.metadata?.getMap?.() || error?.metadata,
      stack: error?.stack
    })
    return NextResponse.json(
      { error: 'Cron job failed', message: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    )
  }
}

// =========================================
// Collect emails for a single member
// =========================================
async function collectEmailsForMember(
  member: MembershipDoc,
  emailsToSend: EmailPayload[],
  taskUpdates: TaskUpdate[],
  inAppNotifications: InAppNotification[],
  results: any
): Promise<void> {
  const { userId, email, timezone, emailEnabled, workspaceId } = member

  // Skip if no email or email notifications disabled
  if (!email) {
    console.log(`[DueDateReminders] Member ${userId} has no email, skipping`)
    return
  }

  if (emailEnabled === false) {
    console.log(`[DueDateReminders] Member ${userId} has email notifications disabled, skipping`)
    return
  }

  const tz = timezone || 'UTC'
  const userToday = getTodayInTimezone(tz)
  const userTomorrow = addDaysToDateStr(userToday, 1)
  const userYesterday = addDaysToDateStr(userToday, -1)

  try {
    // Collection Group Query: Get ALL tasks assigned to this user across ALL workspaces/projects
    const tasksSnap = await db
      .collectionGroup('tasks')
      .where('assignees', 'array-contains', userId)
      .get()

    for (const taskDoc of tasksSnap.docs) {
      const task = taskDoc.data() as TaskDoc
      const taskId = taskDoc.id

      // Extract workspaceId and projectId from document path
      // Path: workspaces/{workspaceId}/projects/{projectId}/tasks/{taskId}
      const pathParts = taskDoc.ref.path.split('/')
      const taskWorkspaceId = pathParts[1]
      const taskProjectId = pathParts[3]

      // Skip completed, archived, or tasks without end date
      if (task.completedAt || task.isArchived || !task.endDate) {
        continue
      }

      // Get task due date as YYYY-MM-DD
      const taskDueDate = task.endDate.toDate()
      const taskDueDateStr = taskDueDate.toISOString().split('T')[0]
      const dueDateFormatted = formatDateForEmail(taskDueDate)

      // =========================================
      // Day BEFORE (task due tomorrow in user's timezone)
      // =========================================
      if (taskDueDateStr === userTomorrow && !task.lastDueSoonNotificationAt) {
        results.dueSoon.found++

        emailsToSend.push({
          from: 'PolarTask <noreply@polartask.cc>',
          to: email,
          subject: `Reminder: "${task.title}" is due tomorrow`,
          html: taskDueSoonEmailHtml({
            taskTitle: task.title,
            taskDescription: task.description || null,
            priority: task.priority || null,
            dueDate: dueDateFormatted
          })
        })

        taskUpdates.push({ ref: taskDoc.ref, field: 'lastDueSoonNotificationAt' })

        inAppNotifications.push({
          workspaceId: taskWorkspaceId,
          userId,
          notification: {
            type: 'task_due_soon',
            taskId,
            taskTitle: task.title,
            projectId: taskProjectId,
            workspaceId: taskWorkspaceId,
            eventId: `due_soon_${taskId}_${Date.now()}`
          }
        })

        results.dueSoon.notified++
      }

      // =========================================
      // Day OF (task due today in user's timezone)
      // =========================================
      if (taskDueDateStr === userToday && !task.lastDayOfNotificationAt) {
        results.dueToday.found++

        emailsToSend.push({
          from: 'PolarTask <noreply@polartask.cc>',
          to: email,
          subject: `Due Today: "${task.title}"`,
          html: taskDueTodayEmailHtml({
            taskTitle: task.title,
            taskDescription: task.description || null,
            priority: task.priority || null,
            dueDate: dueDateFormatted
          })
        })

        taskUpdates.push({ ref: taskDoc.ref, field: 'lastDayOfNotificationAt' })

        inAppNotifications.push({
          workspaceId: taskWorkspaceId,
          userId,
          notification: {
            type: 'task_due_today',
            taskId,
            taskTitle: task.title,
            projectId: taskProjectId,
            workspaceId: taskWorkspaceId,
            eventId: `due_today_${taskId}_${Date.now()}`
          }
        })

        results.dueToday.notified++
      }

      // =========================================
      // Day AFTER (task was due yesterday in user's timezone)
      // =========================================
      if (taskDueDateStr === userYesterday && !task.lastOverdueNotificationAt) {
        results.overdue.found++

        emailsToSend.push({
          from: 'PolarTask <noreply@polartask.cc>',
          to: email,
          subject: `Overdue: "${task.title}" was due yesterday`,
          html: taskOverdueEmailHtml({
            taskTitle: task.title,
            taskDescription: task.description || null,
            priority: task.priority || null,
            dueDate: dueDateFormatted,
            overdueBy: '1 day'
          })
        })

        taskUpdates.push({ ref: taskDoc.ref, field: 'lastOverdueNotificationAt' })

        inAppNotifications.push({
          workspaceId: taskWorkspaceId,
          userId,
          notification: {
            type: 'task_overdue',
            taskId,
            taskTitle: task.title,
            projectId: taskProjectId,
            workspaceId: taskWorkspaceId,
            eventId: `overdue_${taskId}_${Date.now()}`
          }
        })

        results.overdue.notified++
      }
    }
  } catch (error: any) {
    console.error(`[DueDateReminders] Error processing member ${userId}:`, error)
    results.errors.push(`Member ${userId}: ${error?.message || 'Unknown error'}`)
  }
}

// =========================================
// Create in-app notification
// =========================================
async function createInAppNotification(
  workspaceId: string,
  userId: string,
  notification: {
    type: string
    taskId: string
    taskTitle: string
    projectId: string
    workspaceId: string
    eventId: string
  }
): Promise<void> {
  try {
    const notifRef = db
      .collection('workspaces')
      .doc(workspaceId)
      .collection('members')
      .doc(userId)
      .collection('notifications')
      .doc()

    await notifRef.set({
      ...notification,
      read: false,
      createdAt: FieldValue.serverTimestamp()
    })
  } catch (error) {
    // Non-blocking - just log
    console.error(`[DueDateReminders] Failed to create in-app notification for user ${userId}:`, error)
  }
}
