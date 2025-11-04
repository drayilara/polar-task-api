import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { taskAssignmentEmailHtml } from '@/lib/email-templates/task-assignment-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const {
      recipientEmail,
      assignerName,
      taskTitle,
      taskDescription,
      priority,
      dueDate,
      notificationType
    } = await request.json()

    const isAssigned = notificationType === 'assigned'
    const subject = isAssigned
      ? `You've been assigned to "${taskTitle}"`
      : `You've been removed from "${taskTitle}"`

    const html = taskAssignmentEmailHtml({
      assignerName,
      taskTitle,
      taskDescription,
      priority,
      dueDate,
      notificationType,
    })

    console.log('[send-task-notification] Sending to:', recipientEmail, 'Type:', notificationType)

    const { data, error } = await resend.emails.send({
      from: 'Sodiq <sodiq@polartask.cc>',
      to: [recipientEmail],
      subject,
      html,
    })

    if (error) {
      console.error('[send-task-notification] Resend error:', error)
      await notifyErrorToSlack({
        endpoint: '/api/emails/send-task-notification',
        error,
        requestBody: { recipientEmail, taskTitle, notificationType },
        statusCode: 400
      })
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[send-task-notification] Email sent successfully:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[send-task-notification] Error:', error?.message || error)
    await notifyErrorToSlack({
      endpoint: '/api/emails/send-task-notification',
      error,
      statusCode: 500
    })
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send task notification' },
      { status: 500 }
    )
  }
}