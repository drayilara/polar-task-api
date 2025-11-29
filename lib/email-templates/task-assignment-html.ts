export type Priority = 'low' | 'normal' | 'high' | 'urgent'

export type ChangeDetail = {
  field: string
  oldValue: string
  newValue: string
  type: "changed" | "added" | "removed"
}

// Priority configuration for email styling
const priorityConfig: Record<Priority, { color: string; bg: string }> = {
  low: { color: "#059669", bg: "#ECFDF5" },     // emerald-600, emerald-50
  normal: { color: "#4F46E5", bg: "#EEF2FF" },  // indigo-600, indigo-50
  high: { color: "#D97706", bg: "#FFFBEB" },    // amber-600, amber-50
  urgent: { color: "#E11D48", bg: "#FFF1F2" }   // rose-600, rose-50
}

/**
 * Safely resolves priority style configuration
 * Maps extension priority values to API priority styles
 * Returns 'normal' style as fallback for invalid/undefined priorities
 */
function resolvePriorityStyle(priority: any): { color: string; bg: string } {
  // Normalize input
  const normalizedPriority = priority?.toString().toLowerCase().trim()

  // Map extension priority values to API priority values
  const priorityMap: Record<string, Priority> = {
    'standard': 'normal',   // Extension -> API mapping
    'priority': 'high',     // Extension -> API mapping
    'urgent': 'urgent',     // Direct match
    'low': 'low',           // Direct match
    'normal': 'normal',     // Direct match
    'high': 'high'          // Direct match
  }

  const mappedPriority = normalizedPriority ? priorityMap[normalizedPriority] : undefined

  if (mappedPriority) {
    return priorityConfig[mappedPriority]
  }

  return priorityConfig.normal // Safe fallback
}

/**
 * Gets display label for priority value
 * Handles both extension and API priority values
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

export function taskAssignmentEmailHtml({
  assignerName,
  taskTitle,
  taskDescription,
  priority,
  dueDate,
  notificationType,
}: {
  assignerName: string
  taskTitle: string
  taskDescription?: string | null
  priority?: string | null
  dueDate?: string | null
  notificationType: "assigned" | "removed"
}) {
  const isAssigned = notificationType === "assigned"
  const actionText = isAssigned ? "assigned you to" : "removed you from"
  const headerColor = isAssigned ? "#4F46E5" : "#E11D48" // indigo-600 : rose-600
  const headerTitle = isAssigned ? "You've been assigned to a task" : "You've been removed from a task"
  const accentBg = isAssigned ? "#EEF2FF" : "#FFF1F2" // indigo-50 : rose-50

  const priorityStyle = resolvePriorityStyle(priority)
  const priorityLabel = getPriorityLabel(priority)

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
                <strong style="font-weight: 600;">${assignerName}</strong> ${actionText} a task.
              </p>

              <!-- Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: ${accentBg}; border-radius: 12px; border-left: 4px solid ${headerColor};">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 ${taskDescription ? '12px' : '16px'} 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                      ${taskTitle}
                    </h2>

                    ${taskDescription ? `
                    <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 20px; color: #475569;">
                      ${taskDescription}
                    </p>
                    ` : ""}

                    <!-- Task Meta -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="padding-right: 16px; padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Priority:</td>
                                    <td style="padding: 4px 10px; background-color: ${priorityStyle.bg}; border-radius: 8px; font-size: 12px; font-weight: 500; color: ${priorityStyle.color};">
                                      ${priorityLabel}
                                    </td>
                                  </tr>
                                </table>
                              </td>
                              ${dueDate ? `
                              <td style="padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Due:</td>
                                    <td style="font-size: 12px; color: #0F172A; font-weight: 500;">${dueDate}</td>
                                  </tr>
                                </table>
                              </td>
                              ` : ""}
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                ${isAssigned ? 'Open PolarTask in Gmail to view and work on this task.' : 'You are no longer assigned to this task.'}
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                This is an automated notification from PolarTask.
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

export function taskCompletionEmailHtml({
  completerName,
  taskTitle,
  taskDescription,
  priority,
  recipientType,
}: {
  completerName: string
  taskTitle: string
  taskDescription?: string | null
  priority?: string | null
  recipientType: "creator" | "assignee"
}) {
  const isCreator = recipientType === "creator"
  const headerColor = "#059669" // emerald-600
  const headerTitle = isCreator
    ? "Your task has been completed"
    : "A task you're assigned to has been completed"
  const messageText = isCreator
    ? `<strong style="font-weight: 600;">${completerName}</strong> completed a task you created.`
    : `<strong style="font-weight: 600;">${completerName}</strong> completed a task you're assigned to.`

  const priorityStyle = resolvePriorityStyle(priority)
  const priorityLabel = getPriorityLabel(priority)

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
                ${messageText}
              </p>

              <!-- Completed Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: #ECFDF5; border-radius: 12px; border-left: 4px solid ${headerColor};">
                <tr>
                  <td style="padding: 20px;">

                    <!-- Title with checkmark -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: ${taskDescription ? '12px' : '16px'};">
                      <tr>
                        <td style="width: 24px; padding-right: 8px; vertical-align: top;">
                          <div style="width: 20px; height: 20px; background-color: ${headerColor}; border-radius: 10px; display: inline-block; text-align: center; line-height: 20px; color: #FFFFFF; font-size: 12px; font-weight: bold;">✓</div>
                        </td>
                        <td>
                          <h2 style="margin: 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                            ${taskTitle}
                          </h2>
                        </td>
                      </tr>
                    </table>

                    ${taskDescription ? `
                    <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 20px; color: #475569;">
                      ${taskDescription}
                    </p>
                    ` : ""}

                    <!-- Priority Badge -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Priority:</td>
                        <td style="padding: 4px 10px; background-color: ${priorityStyle.bg}; border-radius: 8px; font-size: 12px; font-weight: 500; color: ${priorityStyle.color};">
                          ${priorityLabel}
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to view all completed tasks.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                This is an automated notification from PolarTask.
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

export function taskUpdateEmailHtml({
  updaterName,
  taskTitle,
  changes,
}: {
  updaterName: string
  taskTitle: string
  changes: ChangeDetail[]
}) {
  const headerColor = "#7C3AED" // violet-600
  const headerTitle = "A task has been updated"

  // Format changes for display
  const formatChange = (change: ChangeDetail): string => {
    const fieldLabels: Record<string, string> = {
      title: "Title",
      description: "Description",
      priority: "Priority",
      startDate: "Start date",
      startTime: "Start time",
      endDate: "Due date",
      endTime: "End time",
      color: "Card color",
      tags: "Tags",
      subtasks: "Subtasks",
      links: "Links"
    }

    const label = fieldLabels[change.field] || change.field

    if (change.type === "added") {
      return `<strong style="font-weight: 600;">${label}</strong> added: ${change.newValue}`
    } else if (change.type === "removed") {
      return `<strong style="font-weight: 600;">${label}</strong> removed: ${change.oldValue}`
    } else {
      // changed
      if (change.field === "description") {
        return `<strong style="font-weight: 600;">${label}</strong> updated`
      }
      return `<strong style="font-weight: 600;">${label}</strong>: ${change.oldValue} → ${change.newValue}`
    }
  }

  const changesRows = changes
    .map((change) => `
      <tr>
        <td style="padding: 0 0 8px 0;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
            <tr>
              <td style="width: 8px; vertical-align: top; padding-top: 6px;">
                <div style="width: 4px; height: 4px; background-color: #7C3AED; border-radius: 2px;"></div>
              </td>
              <td style="padding-left: 12px; font-size: 14px; line-height: 20px; color: #0F172A;">
                ${formatChange(change)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `)
    .join("")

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
                <strong style="font-weight: 600;">${updaterName}</strong> updated a task you're assigned to.
              </p>

              <!-- Task Update Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: #F5F3FF; border-radius: 12px; border-left: 4px solid ${headerColor};">
                <tr>
                  <td style="padding: 20px;">

                    <h2 style="margin: 0 0 16px 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                      ${taskTitle}
                    </h2>

                    <p style="margin: 0 0 12px 0; font-size: 13px; font-weight: 600; color: #475569; text-transform: uppercase; letter-spacing: 0.5px;">
                      Changes:
                    </p>

                    <!-- Changes List -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      ${changesRows}
                    </table>

                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to view the updated task.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                This is an automated notification from PolarTask.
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

export function taskDueSoonEmailHtml({
  taskTitle,
  taskDescription,
  priority,
  dueDate,
}: {
  taskTitle: string
  taskDescription?: string | null
  priority?: string | null
  dueDate?: string | null
}) {
  const headerColor = "#D97706" // amber-600
  const headerTitle = "Task due soon"

  const priorityStyle = resolvePriorityStyle(priority)
  const priorityLabel = getPriorityLabel(priority)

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
                A task you're working on is <strong style="font-weight: 600;">due within the next 24 hours</strong>.
              </p>

              <!-- Due Soon Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: #FFFBEB; border-radius: 12px; border-left: 4px solid ${headerColor};">
                <tr>
                  <td style="padding: 20px;">

                    <!-- Title with warning icon -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: ${taskDescription ? '12px' : '16px'};">
                      <tr>
                        <td style="width: 24px; padding-right: 8px; vertical-align: top;">
                          <div style="width: 20px; height: 20px; background-color: ${headerColor}; border-radius: 10px; display: inline-block; text-align: center; line-height: 20px; color: #FFFFFF; font-size: 12px; font-weight: bold;">!</div>
                        </td>
                        <td>
                          <h2 style="margin: 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                            ${taskTitle}
                          </h2>
                        </td>
                      </tr>
                    </table>

                    ${taskDescription ? `
                    <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 20px; color: #475569;">
                      ${taskDescription}
                    </p>
                    ` : ""}

                    <!-- Task Meta -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="padding-right: 16px; padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Priority:</td>
                                    <td style="padding: 4px 10px; background-color: ${priorityStyle.bg}; border-radius: 8px; font-size: 12px; font-weight: 500; color: ${priorityStyle.color};">
                                      ${priorityLabel}
                                    </td>
                                  </tr>
                                </table>
                              </td>
                              ${dueDate ? `
                              <td style="padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Due:</td>
                                    <td style="font-size: 12px; color: #0F172A; font-weight: 600;">${dueDate}</td>
                                  </tr>
                                </table>
                              </td>
                              ` : ""}
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to work on this task.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                This is an automated notification from PolarTask.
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

export function taskDueTodayEmailHtml({
  taskTitle,
  taskDescription,
  priority,
  dueDate,
}: {
  taskTitle: string
  taskDescription?: string | null
  priority?: string | null
  dueDate?: string | null
}) {
  const headerColor = "#EA580C" // orange-600
  const headerTitle = "Task due today"

  const priorityStyle = resolvePriorityStyle(priority)
  const priorityLabel = getPriorityLabel(priority)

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
                A task you're working on is <strong style="font-weight: 600;">due today</strong>.
              </p>

              <!-- Due Today Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: #FFF7ED; border-radius: 12px; border-left: 4px solid ${headerColor};">
                <tr>
                  <td style="padding: 20px;">

                    <!-- Title with clock icon -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: ${taskDescription ? '12px' : '16px'};">
                      <tr>
                        <td style="width: 24px; padding-right: 8px; vertical-align: top;">
                          <div style="width: 20px; height: 20px; background-color: ${headerColor}; border-radius: 10px; display: inline-block; text-align: center; line-height: 18px; color: #FFFFFF; font-size: 12px; font-weight: bold;">⏰</div>
                        </td>
                        <td>
                          <h2 style="margin: 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                            ${taskTitle}
                          </h2>
                        </td>
                      </tr>
                    </table>

                    ${taskDescription ? `
                    <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 20px; color: #475569;">
                      ${taskDescription}
                    </p>
                    ` : ""}

                    <!-- Task Meta -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="padding-right: 16px; padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Priority:</td>
                                    <td style="padding: 4px 10px; background-color: ${priorityStyle.bg}; border-radius: 8px; font-size: 12px; font-weight: 500; color: ${priorityStyle.color};">
                                      ${priorityLabel}
                                    </td>
                                  </tr>
                                </table>
                              </td>
                              ${dueDate ? `
                              <td style="padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Due:</td>
                                    <td style="font-size: 12px; color: ${headerColor}; font-weight: 600;">${dueDate}</td>
                                  </tr>
                                </table>
                              </td>
                              ` : ""}
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to complete this task before end of day.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                This is an automated notification from PolarTask.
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

export function taskOverdueEmailHtml({
  taskTitle,
  taskDescription,
  priority,
  dueDate,
  overdueBy,
}: {
  taskTitle: string
  taskDescription?: string | null
  priority?: string | null
  dueDate?: string | null
  overdueBy?: string | null
}) {
  const headerColor = "#E11D48" // rose-600
  const headerTitle = "Task overdue"

  const priorityStyle = resolvePriorityStyle(priority)
  const priorityLabel = getPriorityLabel(priority)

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
                A task you're working on is <strong style="font-weight: 600; color: #E11D48;">overdue</strong>.
              </p>

              <!-- Overdue Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: #FFF1F2; border-radius: 12px; border-left: 4px solid ${headerColor};">
                <tr>
                  <td style="padding: 20px;">

                    <!-- Title with X icon -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: ${taskDescription ? '12px' : '16px'};">
                      <tr>
                        <td style="width: 24px; padding-right: 8px; vertical-align: top;">
                          <div style="width: 20px; height: 20px; background-color: ${headerColor}; border-radius: 10px; display: inline-block; text-align: center; line-height: 20px; color: #FFFFFF; font-size: 14px; font-weight: bold;">×</div>
                        </td>
                        <td>
                          <h2 style="margin: 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                            ${taskTitle}
                          </h2>
                        </td>
                      </tr>
                    </table>

                    ${taskDescription ? `
                    <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 20px; color: #475569;">
                      ${taskDescription}
                    </p>
                    ` : ""}

                    <!-- Task Meta -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="padding-right: 16px; padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Priority:</td>
                                    <td style="padding: 4px 10px; background-color: ${priorityStyle.bg}; border-radius: 8px; font-size: 12px; font-weight: 500; color: ${priorityStyle.color};">
                                      ${priorityLabel}
                                    </td>
                                  </tr>
                                </table>
                              </td>
                              ${dueDate ? `
                              <td style="padding-right: 16px; padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Was due:</td>
                                    <td style="font-size: 12px; color: #0F172A; font-weight: 500;">${dueDate}</td>
                                  </tr>
                                </table>
                              </td>
                              ` : ""}
                              ${overdueBy ? `
                              <td style="padding-bottom: 8px;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                  <tr>
                                    <td style="padding-right: 8px; font-size: 12px; color: #475569; font-weight: 500;">Overdue by:</td>
                                    <td style="font-size: 12px; color: #E11D48; font-weight: 600;">${overdueBy}</td>
                                  </tr>
                                </table>
                              </td>
                              ` : ""}
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to complete this task.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                This is an automated notification from PolarTask.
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
