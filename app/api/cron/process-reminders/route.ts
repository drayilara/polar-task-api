// app/api/cron/process-reminders/route.ts
// Cron job endpoint that runs every 5 minutes to process custom task reminders
// - Queries pending reminders where fireAt <= now
// - Groups by user for batch email sending
// - Skips reminders for completed/archived tasks
// - Auto-cleans sent reminders older than 7 days

import { NextResponse } from 'next/server'
import { db, FieldValue } from '@/lib/firebase-admin'
import resend from '@/lib/resend-client'
import {
  taskReminderBatchEmailHtml,
  taskReminderBatchSubject,
  type ReminderTaskItem
} from '@/lib/email-templates/task-reminder-batch-html'

// =========================================
// Types
// =========================================

type ReminderDoc = {
  id: string
  userId: string
  workspaceId: string
  taskId: string
  projectId: string
  taskTitle: string
  projectName: string
  fireAt: FirebaseFirestore.Timestamp
  status: 'pending' | 'sent' | 'cancelled'
  sentAt?: FirebaseFirestore.Timestamp
  createdAt: FirebaseFirestore.Timestamp
  createdBy: string
}

type TaskDoc = {
  id: string
  title: string
  description?: string
  priority?: string
  status: string
  endDate?: FirebaseFirestore.Timestamp | null
  isArchived?: boolean
  completedAt?: FirebaseFirestore.Timestamp | null
}

type UserDoc = {
  displayName?: string
  email?: string
}

type MembershipDoc = {
  email?: string
  emailEnabled?: boolean
}

type EmailPayload = {
  from: string
  to: string
  subject: string
  html: string
}

type ReminderUpdate = {
  ref: FirebaseFirestore.DocumentReference
  status: 'sent'
}

type InAppNotification = {
  workspaceId: string
  userId: string
  notification: {
    type: string
    taskId: string
    taskTitle: string
    projectId: string
    projectName: string
    workspaceId: string
    reminderId: string
    eventId: string
  }
}

// =========================================
// Helper Functions
// =========================================

/**
 * Chunk array for batch operations
 */
function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

/**
 * Format date for email display
 */
function formatDateForEmail(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

/**
 * Get 7 days ago timestamp for cleanup query
 */
function getSevenDaysAgo(): Date {
  const date = new Date()
  date.setDate(date.getDate() - 7)
  return date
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
      console.error('[ProcessReminders] Unauthorized cron request')
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  // Allow manual trigger in development with ?test=true
  const url = new URL(request.url)
  const isTestRun = url.searchParams.get('test') === 'true'

  const now = new Date()
  console.log(`[ProcessReminders] Starting cron job at ${now.toISOString()}`, { isTestRun })

  // Results tracking
  const results = {
    remindersFound: 0,
    remindersProcessed: 0,
    remindersSkipped: 0,
    remindersSent: 0,
    emailsSent: 0,
    usersNotified: 0,
    cleanedUp: 0,
    inAppNotifications: 0,
    errors: [] as string[]
  }

  try {
    // =========================================
    // Step 1: Query pending reminders that are due
    // =========================================
    console.log('[ProcessReminders] Querying pending reminders...')

    const remindersSnap = await db
      .collection('reminders')
      .where('status', '==', 'pending')
      .where('fireAt', '<=', now)
      .limit(500) // Process up to 500 per run
      .get()

    results.remindersFound = remindersSnap.docs.length
    console.log(`[ProcessReminders] Found ${results.remindersFound} pending reminders`)

    if (remindersSnap.docs.length === 0) {
      // Still run cleanup even if no new reminders
      await cleanupOldReminders(results)

      return NextResponse.json({
        success: true,
        message: 'No pending reminders to process',
        timestamp: now.toISOString(),
        results
      })
    }

    // =========================================
    // Step 2: Group reminders by userId
    // =========================================
    const remindersByUser = new Map<string, ReminderDoc[]>()

    for (const doc of remindersSnap.docs) {
      const reminder = { id: doc.id, ...doc.data() } as ReminderDoc
      const existing = remindersByUser.get(reminder.userId) || []
      existing.push(reminder)
      remindersByUser.set(reminder.userId, existing)
    }

    console.log(`[ProcessReminders] Grouped reminders for ${remindersByUser.size} users`)

    // =========================================
    // Step 3: Process each user's reminders
    // =========================================
    const emailsToSend: EmailPayload[] = []
    const reminderUpdates: ReminderUpdate[] = []
    const remindersToDelete: string[] = []
    const inAppNotifications: InAppNotification[] = []

    for (const [userId, reminders] of remindersByUser) {
      try {
        await processUserReminders(
          userId,
          reminders,
          emailsToSend,
          reminderUpdates,
          remindersToDelete,
          inAppNotifications,
          results
        )
      } catch (error: any) {
        console.error(`[ProcessReminders] Error processing user ${userId}:`, error)
        results.errors.push(`User ${userId}: ${error?.message || 'Unknown error'}`)
      }
    }

    // =========================================
    // Step 4: Batch send emails via Resend (max 100 per batch)
    // =========================================
    if (emailsToSend.length > 0) {
      console.log(`[ProcessReminders] Sending ${emailsToSend.length} emails in batches...`)
      const EMAIL_BATCH_SIZE = 100

      for (let i = 0; i < emailsToSend.length; i += EMAIL_BATCH_SIZE) {
        const emailBatch = emailsToSend.slice(i, i + EMAIL_BATCH_SIZE)
        try {
          await resend.batch.send(emailBatch)
          results.emailsSent += emailBatch.length
          console.log(`[ProcessReminders] Sent batch of ${emailBatch.length} emails (${i + emailBatch.length}/${emailsToSend.length})`)
        } catch (error: any) {
          console.error(`[ProcessReminders] Error sending email batch:`, error)
          results.errors.push(`Email batch error: ${error?.message || 'Unknown error'}`)
        }
      }
    }

    // =========================================
    // Step 5: Batch update reminder statuses to 'sent'
    // =========================================
    if (reminderUpdates.length > 0) {
      console.log(`[ProcessReminders] Updating ${reminderUpdates.length} reminders to 'sent'...`)
      const FIRESTORE_BATCH_SIZE = 500

      for (let i = 0; i < reminderUpdates.length; i += FIRESTORE_BATCH_SIZE) {
        const updateBatch = reminderUpdates.slice(i, i + FIRESTORE_BATCH_SIZE)
        try {
          const batch = db.batch()
          updateBatch.forEach(({ ref }) => {
            batch.update(ref, {
              status: 'sent',
              sentAt: FieldValue.serverTimestamp()
            })
          })
          await batch.commit()
          results.remindersSent += updateBatch.length
          console.log(`[ProcessReminders] Updated batch of ${updateBatch.length} reminders (${i + updateBatch.length}/${reminderUpdates.length})`)
        } catch (error: any) {
          console.error(`[ProcessReminders] Error updating reminder batch:`, error)
          results.errors.push(`Reminder update batch error: ${error?.message || 'Unknown error'}`)
        }
      }
    }

    // =========================================
    // Step 6: Delete reminders for completed/archived tasks
    // =========================================
    if (remindersToDelete.length > 0) {
      console.log(`[ProcessReminders] Deleting ${remindersToDelete.length} reminders for completed/archived tasks...`)
      const FIRESTORE_BATCH_SIZE = 500

      for (let i = 0; i < remindersToDelete.length; i += FIRESTORE_BATCH_SIZE) {
        const deleteBatch = remindersToDelete.slice(i, i + FIRESTORE_BATCH_SIZE)
        try {
          const batch = db.batch()
          deleteBatch.forEach((reminderId) => {
            batch.delete(db.collection('reminders').doc(reminderId))
          })
          await batch.commit()
          results.remindersSkipped += deleteBatch.length
          console.log(`[ProcessReminders] Deleted batch of ${deleteBatch.length} reminders (${i + deleteBatch.length}/${remindersToDelete.length})`)
        } catch (error: any) {
          console.error(`[ProcessReminders] Error deleting reminder batch:`, error)
          results.errors.push(`Reminder delete batch error: ${error?.message || 'Unknown error'}`)
        }
      }
    }

    // =========================================
    // Step 7: Create in-app notifications (non-blocking)
    // =========================================
    if (inAppNotifications.length > 0) {
      console.log(`[ProcessReminders] Creating ${inAppNotifications.length} in-app notifications...`)
      const notifResults = await Promise.allSettled(
        inAppNotifications.map(({ workspaceId, userId, notification }) =>
          createInAppNotification(workspaceId, userId, notification)
        )
      )
      results.inAppNotifications = notifResults.filter(r => r.status === 'fulfilled').length
    }

    // =========================================
    // Step 8: Cleanup old sent reminders (7 days)
    // =========================================
    await cleanupOldReminders(results)

    results.remindersProcessed = results.remindersSent + results.remindersSkipped
    results.usersNotified = emailsToSend.length

    console.log('[ProcessReminders] Cron job completed', results)

    return NextResponse.json({
      success: true,
      timestamp: now.toISOString(),
      results
    })

  } catch (error: any) {
    console.error('[ProcessReminders] Cron job failed:', {
      message: error?.message,
      code: error?.code,
      details: error?.details,
      stack: error?.stack
    })
    return NextResponse.json(
      { error: 'Cron job failed', message: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    )
  }
}

// =========================================
// Process reminders for a single user
// =========================================
async function processUserReminders(
  userId: string,
  reminders: ReminderDoc[],
  emailsToSend: EmailPayload[],
  reminderUpdates: ReminderUpdate[],
  remindersToDelete: string[],
  inAppNotifications: InAppNotification[],
  results: any
): Promise<void> {
  // Get user info for email
  const userSnap = await db.collection('users').doc(userId).get()
  const userData = userSnap.data() as UserDoc | undefined

  if (!userData?.email) {
    console.log(`[ProcessReminders] User ${userId} has no email, skipping`)
    // Still mark reminders as sent to avoid re-processing
    reminders.forEach(r => {
      reminderUpdates.push({ ref: db.collection('reminders').doc(r.id), status: 'sent' })
    })
    return
  }

  // Check user's email notification preferences via membership
  // Get first workspace membership to check emailEnabled
  const firstReminder = reminders[0]
  const membershipSnap = await db
    .collection('memberships')
    .where('userId', '==', userId)
    .where('workspaceId', '==', firstReminder.workspaceId)
    .limit(1)
    .get()

  const membership = membershipSnap.docs[0]?.data() as MembershipDoc | undefined

  if (membership?.emailEnabled === false) {
    console.log(`[ProcessReminders] User ${userId} has email notifications disabled, skipping email`)
    // Still process in-app notifications and mark as sent
  }

  const userName = userData.displayName || userData.email.split('@')[0]
  const userEmail = userData.email
  const emailEnabled = membership?.emailEnabled !== false

  // Build task list for email
  const taskItems: ReminderTaskItem[] = []
  const validReminders: ReminderDoc[] = []

  for (const reminder of reminders) {
    // Fetch task to check if it's still active
    const taskRef = db
      .collection('workspaces')
      .doc(reminder.workspaceId)
      .collection('projects')
      .doc(reminder.projectId)
      .collection('tasks')
      .doc(reminder.taskId)

    const taskSnap = await taskRef.get()

    if (!taskSnap.exists) {
      // Task was deleted - delete the reminder
      remindersToDelete.push(reminder.id)
      continue
    }

    const task = taskSnap.data() as TaskDoc

    // Skip if task is completed or archived
    if (task.completedAt || task.isArchived) {
      remindersToDelete.push(reminder.id)
      continue
    }

    // Task is valid - add to batch
    validReminders.push(reminder)

    taskItems.push({
      taskTitle: reminder.taskTitle || task.title,
      taskDescription: task.description || null,
      projectName: reminder.projectName,
      priority: task.priority || null,
      dueDate: task.endDate ? formatDateForEmail(task.endDate.toDate()) : null
    })

    // Queue in-app notification
    inAppNotifications.push({
      workspaceId: reminder.workspaceId,
      userId,
      notification: {
        type: 'task_reminder',
        taskId: reminder.taskId,
        taskTitle: reminder.taskTitle || task.title,
        projectId: reminder.projectId,
        projectName: reminder.projectName,
        workspaceId: reminder.workspaceId,
        reminderId: reminder.id,
        eventId: `reminder_${reminder.id}_${Date.now()}`
      }
    })

    // Queue reminder status update
    reminderUpdates.push({ ref: db.collection('reminders').doc(reminder.id), status: 'sent' })
  }

  // Send batch email if user has email enabled and has valid reminders
  if (emailEnabled && taskItems.length > 0) {
    emailsToSend.push({
      from: 'PolarTask <noreply@polartask.cc>',
      to: userEmail,
      subject: taskReminderBatchSubject(taskItems.length),
      html: taskReminderBatchEmailHtml({
        userName,
        tasks: taskItems
      })
    })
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
    projectName: string
    workspaceId: string
    reminderId: string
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
    console.error(`[ProcessReminders] Failed to create in-app notification for user ${userId}:`, error)
  }
}

// =========================================
// Cleanup old sent reminders (7 days)
// =========================================
async function cleanupOldReminders(results: any): Promise<void> {
  try {
    const sevenDaysAgo = getSevenDaysAgo()
    console.log(`[ProcessReminders] Cleaning up sent reminders older than ${sevenDaysAgo.toISOString()}...`)

    const oldRemindersSnap = await db
      .collection('reminders')
      .where('status', '==', 'sent')
      .where('sentAt', '<', sevenDaysAgo)
      .limit(500) // Clean up to 500 per run
      .get()

    if (oldRemindersSnap.docs.length === 0) {
      console.log('[ProcessReminders] No old reminders to clean up')
      return
    }

    console.log(`[ProcessReminders] Found ${oldRemindersSnap.docs.length} old reminders to clean up`)

    const FIRESTORE_BATCH_SIZE = 500
    const oldReminderIds = oldRemindersSnap.docs.map(doc => doc.id)

    for (let i = 0; i < oldReminderIds.length; i += FIRESTORE_BATCH_SIZE) {
      const deleteBatch = oldReminderIds.slice(i, i + FIRESTORE_BATCH_SIZE)
      try {
        const batch = db.batch()
        deleteBatch.forEach((reminderId) => {
          batch.delete(db.collection('reminders').doc(reminderId))
        })
        await batch.commit()
        results.cleanedUp += deleteBatch.length
        console.log(`[ProcessReminders] Cleaned up ${deleteBatch.length} old reminders`)
      } catch (error: any) {
        console.error(`[ProcessReminders] Error cleaning up old reminders:`, error)
        results.errors.push(`Cleanup error: ${error?.message || 'Unknown error'}`)
      }
    }
  } catch (error: any) {
    console.error('[ProcessReminders] Error in cleanup query:', error)
    results.errors.push(`Cleanup query error: ${error?.message || 'Unknown error'}`)
  }
}
