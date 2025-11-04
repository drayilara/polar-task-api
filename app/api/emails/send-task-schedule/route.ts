import { NextRequest, NextResponse } from 'next/server'
import resend from '@/lib/resend-client'
import { taskDueSoonEmailHtml, taskOverdueEmailHtml } from '@/lib/email-templates/task-assignment-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, recipientEmail, taskTitle, taskDescription, priority, dueDate, overdueBy } = body

    if (!type || !recipientEmail || !taskTitle) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields: type, recipientEmail, taskTitle' },
        { status: 400 }
      )
    }

    if (type !== 'due-soon' && type !== 'overdue') {
      return NextResponse.json(
        { ok: false, error: 'Invalid type. Must be "due-soon" or "overdue"' },
        { status: 400 }
      )
    }

    let subject: string
    let html: string

    if (type === 'due-soon') {
      subject = `Task due soon: "${taskTitle}"`
      html = taskDueSoonEmailHtml({
        taskTitle,
        taskDescription,
        priority,
        dueDate,
      })
    } else {
      // overdue
      subject = `Task overdue: "${taskTitle}"`
      html = taskOverdueEmailHtml({
        taskTitle,
        taskDescription,
        priority,
        dueDate,
        overdueBy,
      })
    }

    console.log('[send-task-schedule] Sending email:', { type, to: recipientEmail, taskTitle })

    const { data, error } = await resend.emails.send({
      from: 'Sodiq <sodiq@polartask.cc>',
      to: [recipientEmail],
      subject,
      html,
    })

    if (error) {
      console.error('[send-task-schedule] Resend error:', error)
      await notifyErrorToSlack({
        endpoint: '/api/emails/send-task-schedule',
        error,
        requestBody: { type, recipientEmail, taskTitle },
        statusCode: 400
      })
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
    }

    console.log('[send-task-schedule] Email sent successfully:', data?.id)
    return NextResponse.json({ ok: true, emailId: data?.id ?? null })
  } catch (error: any) {
    console.error('[send-task-schedule] Error:', error?.message || error)
    await notifyErrorToSlack({
      endpoint: '/api/emails/send-task-schedule',
      error,
      statusCode: 500
    })
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send task schedule email' },
      { status: 500 }
    )
  }
}
