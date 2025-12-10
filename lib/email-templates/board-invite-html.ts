export function boardInviteEmailHtml({
  inviterName,
  inviterEmail,
  workspaceName,
  boardNames,
  url,
  invitedEmail,
  role,
}: {
  inviterName?: string | null
  inviterEmail?: string | null
  workspaceName?: string | null
  boardNames: string[]
  url: string
  invitedEmail?: string
  role?: 'admin' | 'member'
}) {
  const boardCount = boardNames.length
  const boardListDisplay = boardCount === 1
    ? boardNames[0]
    : boardCount === 2
    ? `${boardNames[0]} and ${boardNames[1]}`
    : `${boardNames.slice(0, -1).join(', ')}, and ${boardNames[boardNames.length - 1]}`

  const roleText = role === 'admin' ? 'Admin' : 'Member'

  return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>You're invited to ${boardCount > 1 ? 'boards' : 'a board'} on PolarTask</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F8FAFC; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="margin: 0 auto; max-width: 600px; background-color: #FFFFFF; border-radius: 16px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);">

          <!-- Header -->
          <tr>
            <td style="padding: 32px 32px 24px 32px; text-align: center; background: linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%); border-radius: 16px 16px 0 0;">
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #FFFFFF; line-height: 32px;">
                Board Invitation
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px;">

              <!-- Invitation Message -->
              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 24px; color: #0F172A;">
                <strong style="font-weight: 600;">${inviterName || inviterEmail}</strong> has invited you to collaborate on
                ${boardCount > 1 ? 'the following boards' : 'a board'} in
                <strong style="font-weight: 600;">${workspaceName || 'their PolarTask workspace'}</strong>.
              </p>

              <!-- Board List -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF5FF; border-radius: 12px; margin-bottom: 24px; border: 1px solid #E9D5FF;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0 0 12px 0; font-size: 13px; font-weight: 600; color: #7C3AED; line-height: 16px; text-transform: uppercase; letter-spacing: 0.5px;">
                      ${boardCount > 1 ? 'Boards' : 'Board'}
                    </p>
                    <p style="margin: 0; font-size: 16px; font-weight: 600; color: #1E293B; line-height: 24px;">
                      ${boardListDisplay}
                    </p>
                    <p style="margin: 12px 0 0 0; font-size: 13px; color: #7C3AED; line-height: 16px;">
                      Your role: <strong>${roleText}</strong>
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Board-only access notice -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FEF3C7; border-radius: 12px; margin-bottom: 24px; border: 1px solid #FCD34D;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <p style="margin: 0; font-size: 14px; color: #92400E; line-height: 20px;">
                      <strong>Note:</strong> This is a board-level invite. You'll have access to ${boardCount > 1 ? 'these specific boards' : 'this specific board'} only, not the entire workspace.
                    </p>
                  </td>
                </tr>
              </table>

              ${invitedEmail ? `
              <!-- Invited Email Notice -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #EEF2FF; border-radius: 12px; margin-bottom: 32px;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <p style="margin: 0; font-size: 13px; font-weight: 600; color: #4F46E5; line-height: 16px; margin-bottom: 4px;">
                      Invited email:
                    </p>
                    <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1E293B; line-height: 20px;">
                      ${invitedEmail}
                    </p>
                  </td>
                </tr>
              </table>
              ` : ''}

              <!-- Primary CTA: Join Board -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 32px;">
                <tr>
                  <td style="text-align: center;">
                    <a href="${url}" target="_blank" style="display: inline-block; background-color: #7C3AED; color: #FFFFFF; font-size: 16px; font-weight: 500; text-decoration: none; padding: 14px 32px; border-radius: 16px; min-width: 200px; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);">
                      Join ${boardCount > 1 ? 'Boards' : 'Board'}
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Fallback Link -->
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                If the button doesn't work, copy and paste this link:
              </p>
              <p style="margin: 0; padding: 12px; background-color: #F8FAFC; border-radius: 8px; font-size: 12px; line-height: 16px; color: #0F172A; word-break: break-all; font-family: 'Courier New', monospace;">
                ${url}
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="margin: 0 0 12px 0; font-size: 12px; line-height: 16px; color: #475569;">
                If you didn't expect this invitation, you can safely ignore this email.
              </p>
              <p style="margin: 0; font-size: 12px; line-height: 16px; color: #475569;">
                <a href="https://polartask.cc/privacy" target="_blank" style="color: #7C3AED; text-decoration: none;">Privacy Policy</a>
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
