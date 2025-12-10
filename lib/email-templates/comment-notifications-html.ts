/**
 * Email HTML templates for comment notifications
 * Follows PolarTask email design system with table-based layouts and inline CSS
 */

export function commentNotificationEmailHtml({
  commenterName,
  commenterPhoto,
  taskTitle,
  commentPreview,
  taskDescription,
  priority,
}: {
  commenterName: string
  commenterPhoto?: string | null
  taskTitle: string
  commentPreview: string
  taskDescription?: string | null
  priority?: string | null
}) {
  const headerColor = "#7C3AED" // violet-600
  const headerTitle = "New comment on your task"
  const accentBg = "#F5F3FF" // violet-50
  const accentBorder = "#7C3AED" // violet-600

  // Truncate comment preview if too long (max 200 chars)
  const truncatedComment = commentPreview.length > 200
    ? commentPreview.substring(0, 200) + '...'
    : commentPreview

  // Get first letter for fallback avatar (with safe array access)
  const commenterInitial = commenterName?.[0]?.toUpperCase() || "?"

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

              <!-- Commenter Info with Avatar -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px;">
                <tr>
                  <td>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-right: 12px; vertical-align: middle;">
                          ${commenterPhoto ? `
                            <img src="${commenterPhoto}" alt="${commenterName}" style="width: 40px; height: 40px; border-radius: 50%; display: block;" />
                          ` : `
                            <div style="width: 40px; height: 40px; border-radius: 50%; background-color: #7C3AED; display: flex; align-items: center; justify-content: center;">
                              <span style="font-size: 16px; font-weight: 600; color: #FFFFFF; line-height: 1;">${commenterInitial}</span>
                            </div>
                          `}
                        </td>
                        <td style="vertical-align: middle;">
                          <p style="margin: 0; font-size: 16px; line-height: 24px; color: #0F172A;">
                            <strong style="font-weight: 600;">${commenterName}</strong> left a comment on a task you're following.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 20px; background-color: ${accentBg}; border-radius: 12px; border-left: 4px solid ${accentBorder};">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 ${taskDescription ? '12px' : '0px'} 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                      ${taskTitle}
                    </h2>

                    ${taskDescription ? `
                    <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                      ${taskDescription}
                    </p>
                    ` : ""}
                  </td>
                </tr>
              </table>

              <!-- Comment Preview -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: #F8FAFC; border-radius: 8px; border-left: 3px solid #CBD5E1;">
                <tr>
                  <td style="padding: 16px;">
                    <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #64748B; font-weight: 500; text-transform: uppercase; letter-spacing: 0.025em;">
                      Comment
                    </p>
                    <p style="margin: 0; font-size: 14px; line-height: 20px; color: #334155; font-style: italic;">
                      "${truncatedComment}"
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to view the full conversation and reply.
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

export function mentionNotificationEmailHtml({
  commenterName,
  commenterPhoto,
  taskTitle,
  commentPreview,
  taskDescription,
  priority,
}: {
  commenterName: string
  commenterPhoto?: string | null
  taskTitle: string
  commentPreview: string
  taskDescription?: string | null
  priority?: string | null
}) {
  const headerColor = "#0891B2" // cyan-600
  const headerTitle = "You were mentioned in a comment"
  const accentBg = "#ECFEFF" // cyan-50
  const accentBorder = "#0891B2" // cyan-600

  // Truncate comment preview if too long (max 200 chars)
  const truncatedComment = commentPreview.length > 200
    ? commentPreview.substring(0, 200) + '...'
    : commentPreview

  // Get first letter for fallback avatar (with safe array access)
  const commenterInitial = commenterName?.[0]?.toUpperCase() || "?"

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
              <!-- @ Symbol Icon -->
              <div style="margin: 0 auto 12px auto; width: 48px; height: 48px; background-color: rgba(255, 255, 255, 0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 28px; font-weight: 700; color: #FFFFFF; line-height: 1;">@</span>
              </div>
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #FFFFFF; line-height: 32px;">
                ${headerTitle}
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px;">

              <!-- Commenter Info with Avatar -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px;">
                <tr>
                  <td>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-right: 12px; vertical-align: middle;">
                          ${commenterPhoto ? `
                            <img src="${commenterPhoto}" alt="${commenterName}" style="width: 40px; height: 40px; border-radius: 50%; display: block;" />
                          ` : `
                            <div style="width: 40px; height: 40px; border-radius: 50%; background-color: #0891B2; display: flex; align-items: center; justify-content: center;">
                              <span style="font-size: 16px; font-weight: 600; color: #FFFFFF; line-height: 1;">${commenterInitial}</span>
                            </div>
                          `}
                        </td>
                        <td style="vertical-align: middle;">
                          <p style="margin: 0; font-size: 16px; line-height: 24px; color: #0F172A;">
                            <strong style="font-weight: 600;">${commenterName}</strong> mentioned you in a comment.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 20px; background-color: ${accentBg}; border-radius: 12px; border-left: 4px solid ${accentBorder};">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 ${taskDescription ? '12px' : '0px'} 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                      ${taskTitle}
                    </h2>

                    ${taskDescription ? `
                    <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                      ${taskDescription}
                    </p>
                    ` : ""}
                  </td>
                </tr>
              </table>

              <!-- Comment Preview with Mention Highlight -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: ${accentBg}; border-radius: 8px; border-left: 3px solid ${accentBorder};">
                <tr>
                  <td style="padding: 16px;">
                    <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #0E7490; font-weight: 500; text-transform: uppercase; letter-spacing: 0.025em;">
                      Comment
                    </p>
                    <p style="margin: 0; font-size: 14px; line-height: 20px; color: #164E63; font-style: italic;">
                      "${truncatedComment}"
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to read the full comment and respond.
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

export function descriptionMentionEmailHtml({
  mentionerName,
  taskTitle,
}: {
  mentionerName: string
  taskTitle: string
}) {
  const headerColor = "#0891B2" // cyan-600
  const headerTitle = "You were mentioned in a task"
  const accentBg = "#ECFEFF" // cyan-50
  const accentBorder = "#0891B2" // cyan-600

  // Get first letter for fallback avatar (with safe array access)
  const mentionerInitial = mentionerName?.[0]?.toUpperCase() || "?"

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
              <!-- @ Symbol Icon -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 auto 12px auto;">
                <tr>
                  <td style="width: 48px; height: 48px; background-color: rgba(255, 255, 255, 0.2); border-radius: 12px; text-align: center; vertical-align: middle;">
                    <span style="font-size: 28px; font-weight: 700; color: #FFFFFF; line-height: 48px;">@</span>
                  </td>
                </tr>
              </table>
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #FFFFFF; line-height: 32px;">
                ${headerTitle}
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px;">

              <!-- Mentioner Info -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px;">
                <tr>
                  <td style="padding-right: 12px; vertical-align: middle; width: 40px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="width: 40px; height: 40px; border-radius: 50%; background-color: #0891B2; text-align: center; vertical-align: middle;">
                          <span style="font-size: 16px; font-weight: 600; color: #FFFFFF; line-height: 40px;">${mentionerInitial}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td style="vertical-align: middle;">
                    <p style="margin: 0; font-size: 16px; line-height: 24px; color: #0F172A;">
                      <strong style="font-weight: 600;">${mentionerName}</strong> mentioned you in a task description.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Task Card -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 24px; background-color: ${accentBg}; border-radius: 12px; border-left: 4px solid ${accentBorder};">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0; font-size: 18px; font-weight: 600; color: #0F172A; line-height: 24px;">
                      ${taskTitle}
                    </h2>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 20px; color: #475569;">
                Open PolarTask in Gmail to view the task and respond.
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
