import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { inviteEmailHtml } from '@/lib/email-templates/invite-html'
import { verifyAuthToken } from '@/lib/auth-middleware'

export async function POST(request: NextRequest) {
  // Verify authentication
  const authResult = await verifyAuthToken(request)
  if (!authResult.authenticated) {
    console.error('[send-invite] Unauthorized:', authResult.error)
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  console.log('[send-invite] Authenticated user:', authResult.uid)

  try {
    const { inviteId, workspaceId, workspaceName, inviterName, inviterEmail, email } =
      await request.json()

    const subject = `You've been invited to PolarTask${workspaceName ? ` – ${workspaceName}` : ''}`
    const url = `https://mail.google.com/mail/u/#polartask?inviteId=${inviteId}&workspaceId=${workspaceId}&email=${encodeURIComponent(email)}&workspaceName=${encodeURIComponent(workspaceName || 'PolarTask')}`
    const chromeStoreUrl = process.env.CHROME_STORE_URL
    const html = inviteEmailHtml({ inviterName, inviterEmail, workspaceName, url, chromeStoreUrl, invitedEmail: email })

    console.log('[send-invite] Sending email to:', email)

    const { data, error } = await resend.emails.send({
      from: 'Sodiq <sodiq@polartask.cc>',
      to: [email],
      subject,
      html,
    })

    if (error) {
      console.error('[send-invite] Resend error:', error)
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[send-invite] Email sent successfully:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[send-invite] Error:', error?.message || error)
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send' },
      { status: 500 }
    )
  }
}