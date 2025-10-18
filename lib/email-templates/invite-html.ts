export function inviteEmailHtml({
    inviterName,
    inviterEmail,
    workspaceName,
    url,
    chromeStoreUrl,
    invitedEmail,
  }: {
    inviterName?: string | null
    inviterEmail?: string | null
    workspaceName?: string | null
    url: string
    chromeStoreUrl?: string
    invitedEmail?: string
  }) {
    const storeUrl = chromeStoreUrl || 'https://chrome.google.com/webstore'

    return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>You're invited to ${workspaceName || 'PolarTask'}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F8FAFC; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="margin: 0 auto; max-width: 600px; background-color: #FFFFFF; border-radius: 16px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);">

          <!-- Header -->
          <tr>
            <td style="padding: 32px 32px 24px 32px; text-align: center; background: linear-gradient(135deg, #4F46E5 0%, #6366F1 100%); border-radius: 16px 16px 0 0;">
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #FFFFFF; line-height: 32px;">
                You're invited to PolarTask
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px;">

              <!-- Invitation Message -->
              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 24px; color: #0F172A;">
                <strong style="font-weight: 600;">${inviterName || inviterEmail}</strong> has invited you to collaborate in
                <strong style="font-weight: 600;">${workspaceName || 'their PolarTask workspace'}</strong>.
              </p>

              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 20px; color: #475569;">
                PolarTask brings task management directly into Gmail. Organize work with kanban boards, smart filters, and real-time team collaboration.
              </p>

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

              <!-- Primary CTA: Install Extension -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 16px;">
                <tr>
                  <td style="text-align: center;">
                    <a href="${storeUrl}" target="_blank" style="display: inline-block; background-color: #4F46E5; color: #FFFFFF; font-size: 16px; font-weight: 500; text-decoration: none; padding: 14px 32px; border-radius: 16px; min-width: 200px; box-shadow: 0 4px 12px rgba(79, 70, 229, 0.2);">
                      Install PolarTask
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Secondary CTA: Join Workspace -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 32px;">
                <tr>
                  <td style="text-align: center;">
                    <a href="${url}" target="_blank" style="display: inline-block; background-color: #FFFFFF; color: #0F172A; font-size: 16px; font-weight: 500; text-decoration: none; padding: 14px 32px; border-radius: 16px; min-width: 200px; border: 2px solid #E2E8F0;">
                      Join ${workspaceName || 'Workspace'}
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Instructions -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0 0 12px 0; font-size: 13px; font-weight: 600; color: #0F172A; line-height: 16px;">
                      Getting started:
                    </p>
                    <ol style="margin: 0; padding-left: 20px; font-size: 14px; line-height: 20px; color: #475569;">
                      <li style="margin-bottom: 8px;">Click "Install PolarTask" to add the extension to Chrome</li>
                      <li>Open Gmail and click "Join ${workspaceName || 'Workspace'}" to accept the invitation</li>
                    </ol>
                  </td>
                </tr>
              </table>

              <!-- Fallback Link -->
              <p style="margin: 0 0 8px 0; font-size: 12px; line-height: 16px; color: #475569;">
                If the buttons don't work, copy and paste this link:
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