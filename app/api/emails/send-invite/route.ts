import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { inviteEmailHtml } from '@/lib/email-templates/invite-html'
import { boardInviteEmailHtml } from '@/lib/email-templates/board-invite-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const {
      inviteId,
      workspaceId,
      workspaceName,
      inviterName,
      inviterEmail,
      email,
      inviteType = 'workspace', // 'workspace' or 'board'
      projectNames = [], // For board invites
      role = 'member',
    } = await request.json()

    // Build the web claiming URL (environment-based)
    const baseUrl = process.env.APP_URL || 'https://polartask.cc'
    const url = `${baseUrl}/invite?inviteId=${inviteId}`

    let subject: string
    let html: string

    if (inviteType === 'board' && projectNames.length > 0) {
      // Board invite
      const boardCount = projectNames.length
      subject = boardCount === 1
        ? `You're invited to the "${projectNames[0]}" board on PolarTask`
        : `You're invited to ${boardCount} boards on PolarTask`

      html = boardInviteEmailHtml({
        inviterName,
        inviterEmail,
        workspaceName,
        boardNames: projectNames,
        url,
        invitedEmail: email,
        role,
      })
    } else {
      // Workspace invite (default)
      subject = `You've been invited to PolarTask${workspaceName ? ` – ${workspaceName}` : ''}`
      html = inviteEmailHtml({
        inviterName,
        inviterEmail,
        workspaceName,
        url,
        invitedEmail: email,
      })
    }

    console.log('[send-invite] Sending email to:', email)

    const { data, error } = await resend.emails.send({
      from: 'Sodiq <sodiq@polartask.cc>',
      to: [email],
      subject,
      html,
    })

    if (error) {
      console.error('[send-invite] Resend error:', error)
      await notifyErrorToSlack({
        endpoint: '/api/emails/send-invite',
        error,
        requestBody: { email, workspaceName, inviterName },
        statusCode: 400
      })
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[send-invite] Email sent successfully:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[send-invite] Error:', error?.message || error)
    await notifyErrorToSlack({
      endpoint: '/api/emails/send-invite',
      error,
      statusCode: 500
    })
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send' },
      { status: 500 }
    )
  }
}