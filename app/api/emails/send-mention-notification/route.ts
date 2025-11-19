import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { mentionNotificationEmailHtml } from '@/lib/email-templates/comment-notifications-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const {
      recipientEmail,
      commenterName,
      commenterPhoto,
      taskTitle,
      commentPreview,
      taskDescription,
      priority
    } = await request.json()

    const subject = `You were mentioned in "${taskTitle}"`

    const html = mentionNotificationEmailHtml({
      commenterName,
      commenterPhoto,
      taskTitle,
      commentPreview,
      taskDescription,
      priority,
    })

    console.log('[send-mention-notification] Sending to:', recipientEmail, 'Commenter:', commenterName)

    const { data, error } = await resend.emails.send({
      from: 'Sodiq <sodiq@polartask.cc>',
      to: [recipientEmail],
      subject,
      html,
    })

    if (error) {
      console.error('[send-mention-notification] Resend error:', error)
      await notifyErrorToSlack({
        endpoint: '/api/emails/send-mention-notification',
        error,
        requestBody: { recipientEmail, taskTitle, commenterName },
        statusCode: 400
      })
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[send-mention-notification] Email sent successfully:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[send-mention-notification] Error:', error?.message || error)
    await notifyErrorToSlack({
      endpoint: '/api/emails/send-mention-notification',
      error,
      statusCode: 500
    })
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send mention notification' },
      { status: 500 }
    )
  }
}
