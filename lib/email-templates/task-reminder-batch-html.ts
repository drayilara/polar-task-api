// lib/email-templates/task-reminder-batch-html.ts
// Batch email template for custom task reminders
// Shows multiple tasks in a single email grouped by user

export type ReminderTaskItem = {
  taskTitle: string
  taskDescription?: string | null
  projectName: string
  priority?: string | null
  dueDate?: string | null
}

// Priority configuration for email styling
const priorityConfig: Record<string, { color: string; bg: string }> = {
  low: { color: "#059669", bg: "#ECFDF5" },     // emerald-600, emerald-50
  normal: { color: "#4F46E5", bg: "#EEF2FF" },  // indigo-600, indigo-50
  high: { color: "#D97706", bg: "#FFFBEB" },    // amber-600, amber-50
  urgent: { color: "#E11D48", bg: "#FFF1F2" }   // rose-600, rose-50
}

/**
 * Safely resolves priority style configuration
 * Maps extension priority values to API priority styles
 */
function resolvePriorityStyle(priority: any): { color: string; bg: string } {
  const normalizedPriority = priority?.toString().toLowerCase().trim()

  const priorityMap: Record<string, string> = {
    'standard': 'normal',
    'priority': 'high',
    'urgent': 'urgent',
    'low': 'low',
    'normal': 'normal',
    'high': 'high'
  }

  const mappedPriority = normalizedPriority ? priorityMap[normalizedPriority] : undefined

  if (mappedPriority && priorityConfig[mappedPriority]) {
    return priorityConfig[mappedPriority]
  }

  return priorityConfig.normal
}

/**
 * Gets display label for priority value
 */
function getPriorityLabel(priority: any): string {
  const normalizedPriority = priority?.toString().toLowerCase().trim()

  const labelMap: Record<string, string> = {
    'standard': 'Standard',
    'priority': 'Priority',
    'urgent': 'Urgent',
    'low': 'Low',
    'normal': 'Normal',
    'high': 'High'
  }

  return labelMap[normalizedPriority || ''] || 'Normal'
}

/**
 * Generates HTML for a single task item in the batch
 */
function taskItemHtml(task: ReminderTaskItem): string {
  const priorityStyle = resolvePriorityStyle(task.priority)
  const priorityLabel = getPriorityLabel(task.priority)

  return `
    <tr>
      <td style="padding: 16px; background-color: #F8FAFC; border-radius: 12px; margin-bottom: 12px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Task Title -->
          <tr>
            <td style="padding-bottom: 8px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="width: 24px; padding-right: 8px; vertical-align: top;">
                    <div style="width: 20px; height: 20px; background-color: #4F46E5; border-radius: 10px; display: inline-block; text-align: center; line-height: 18px; color: #FFFFFF; font-size: 11px;">🔔</div>
                  </td>
                  <td>
                    <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: #0F172A; line-height: 22px;">
                      ${task.taskTitle}
                    </h3>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          ${task.taskDescription ? `
          <tr>
            <td style="padding-bottom: 12px; padding-left: 28px;">
              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                ${task.taskDescription.length > 150 ? task.taskDescription.substring(0, 150) + '...' : task.taskDescription}
              </p>
            </td>
          </tr>
          ` : ''}

          <!-- Task Meta -->
          <tr>
            <td style="padding-left: 28px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <!-- Project -->
                  <td style="padding-right: 16px;">
                    <span style="font-size: 12px; color: #475569; font-weight: 500;">Project:</span>
                    <span style="font-size: 12px; color: #0F172A; font-weight: 500; margin-left: 4px;">${task.projectName}</span>
                  </td>
                  <!-- Priority -->
                  <td style="padding-right: 16px;">
                    <span style="font-size: 12px; color: #475569; font-weight: 500;">Priority:</span>
                    <span style="padding: 2px 8px; background-color: ${priorityStyle.bg}; border-radius: 6px; font-size: 11px; font-weight: 500; color: ${priorityStyle.color}; margin-left: 4px;">
                      ${priorityLabel}
                    </span>
                  </td>
                  ${task.dueDate ? `
                  <!-- Due Date -->
                  <td>
                    <span style="font-size: 12px; color: #475569; font-weight: 500;">Due:</span>
                    <span style="font-size: 12px; color: #0F172A; font-weight: 500; margin-left: 4px;">${task.dueDate}</span>
                  </td>
                  ` : ''}
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <!-- Spacer -->
    <tr><td style="height: 12px;"></td></tr>
  `
}

/**
 * Generates the batch reminder email HTML
 * Sends multiple task reminders in a single email
 */
export function taskReminderBatchEmailHtml({
  userName,
  tasks,
}: {
  userName: string
  tasks: ReminderTaskItem[]
}): string {
  const headerColor = "#4F46E5" // indigo-600
  const taskCount = tasks.length
  const headerTitle = taskCount === 1
    ? "You have a task reminder"
    : `You have ${taskCount} task reminders`

  const taskListHtml = tasks.map(task => taskItemHtml(task)).join('')

  return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${headerTitle}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F8FAFC; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="margin: 0 auto; max-width: 600px; background-color: #FFFFFF; border-radius: 16px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);">

          <!-- Header -->
          <tr>
            <td style="padding: 32px 32px 24px 32px; text-align: center; background-color: ${headerColor}; border-radius: 16px 16px 0 0;">
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #FFFFFF; line-height: 32px;">
                ${headerTitle}
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px;">

              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 24px; color: #0F172A;">
                Hi <strong style="font-weight: 600;">${userName}</strong>, here ${taskCount === 1 ? 'is a reminder' : 'are your reminders'} for the following task${taskCount === 1 ? '' : 's'}:
              </p>

              <!-- Task List -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px;">
                ${taskListHtml}
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to view and work on ${taskCount === 1 ? 'this task' : 'these tasks'}.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                This is an automated reminder from PolarTask.
              </p>
              <p style="margin: 0; font-size: 12px; line-height: 16px; color: #475569;">
                <a href="https://polartask.cc/privacy" target="_blank" style="color: #4F46E5; text-decoration: none;">Privacy Policy</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `
}

/**
 * Generates subject line for the batch reminder email
 */
export function taskReminderBatchSubject(taskCount: number): string {
  if (taskCount === 1) {
    return "You have a task reminder"
  }
  return `You have ${taskCount} task reminders`
}
