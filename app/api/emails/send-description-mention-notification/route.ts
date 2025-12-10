import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { descriptionMentionEmailHtml } from '@/lib/email-templates/comment-notifications-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const { recipientEmail, mentionerName, taskTitle } = await request.json()

    if (!recipientEmail || !mentionerName || !taskTitle) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields: recipientEmail, mentionerName, taskTitle' },
        { status: 400 }
      )
    }

    const subject = `${mentionerName} mentioned you in "${taskTitle}"`

    const html = descriptionMentionEmailHtml({
      mentionerName,
      taskTitle,
    })

    console.log('[send-description-mention-notification] Sending to:', recipientEmail, 'Mentioner:', mentionerName)

    const { data, error } = await resend.emails.send({
      from: 'Sodiq <sodiq@polartask.cc>',
      to: [recipientEmail],
      subject,
      html,
    })

    if (error) {
      console.error('[send-description-mention-notification] Resend error:', error)
      await notifyErrorToSlack({
        endpoint: '/api/emails/send-description-mention-notification',
        error,
        requestBody: { recipientEmail, taskTitle, mentionerName },
        statusCode: 400
      })
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[send-description-mention-notification] Email sent successfully:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[send-description-mention-notification] Error:', error?.message || error)
    await notifyErrorToSlack({
      endpoint: '/api/emails/send-description-mention-notification',
      error,
      statusCode: 500
    })
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send description mention notification' },
      { status: 500 }
    )
  }
}
