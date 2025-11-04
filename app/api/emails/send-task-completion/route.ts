import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { taskCompletionEmailHtml } from '@/lib/email-templates/task-assignment-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const {
      recipientEmail,
      completerName,
      taskTitle,
      taskDescription,
      priority,
      recipientType
    } = await request.json()

    const subject = `Task completed: "${taskTitle}"`

    const html = taskCompletionEmailHtml({
      completerName,
      taskTitle,
      taskDescription,
      priority,
      recipientType,
    })

    console.log('[send-task-completion] Sending to:', recipientEmail, 'Recipient type:', recipientType)

    const { data, error } = await resend.emails.send({
      from: 'Sodiq <sodiq@polartask.cc>',
      to: [recipientEmail],
      subject,
      html,
    })

    if (error) {
      console.error('[send-task-completion] Resend error:', error)
      await notifyErrorToSlack({
        endpoint: '/api/emails/send-task-completion',
        error,
        requestBody: { recipientEmail, taskTitle, recipientType },
        statusCode: 400
      })
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[send-task-completion] Email sent successfully:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[send-task-completion] Error:', error?.message || error)
    await notifyErrorToSlack({
      endpoint: '/api/emails/send-task-completion',
      error,
      statusCode: 500
    })
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send completion notification' },
      { status: 500 }
    )
  }
}