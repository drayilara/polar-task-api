import resend from '@/lib/resend-client';

  import { NextRequest, NextResponse } from 'next/server'
  import { taskAssignmentEmailHtml } from '@/lib/email-templates/task-assignment-html'
  import { verifyAuthToken } from '@/lib/auth-middleware'

  export async function POST(request: NextRequest) {
    // Verify authentication
    const authResult = await verifyAuthToken(request)
    if (!authResult.authenticated) {
      console.error('[send-task-notification] Unauthorized:', authResult.error)
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
    }

    console.log('[send-task-notification] Authenticated user:', authResult.uid)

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
        return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
      }

      console.log('[send-task-notification] Email sent successfully:', data?.id)
      return NextResponse.json({ ok: true, emailId: data?.id ?? null })
    } catch (error: any) {
      console.error('[send-task-notification] Error:', error?.message || error)
      return NextResponse.json(
        { ok: false, error: error?.message || 'Failed to send task notification' },
        { status: 500 }
      )
    }
  }