import resend from '@/lib/resend-client';

  import { NextRequest, NextResponse } from 'next/server'
  import { taskUpdateEmailHtml } from '@/lib/email-templates/task-assignment-html'

  export async function POST(request: NextRequest) {
    try {
      const {
        recipientEmail,
        updaterName,
        taskTitle,
        changes
      } = await request.json()

      const subject = `Task updated: "${taskTitle}"`

      const html = taskUpdateEmailHtml({
        updaterName,
        taskTitle,
        changes,
      })

      console.log('[send-task-update] Sending to:', recipientEmail, 'Changes count:', changes?.length)

      const { data, error } = await resend.emails.send({
        from: 'Sodiq <sodiq@polartask.cc>',
        to: [recipientEmail],
        subject,
        html,
      })

      if (error) {
        console.error('[send-task-update] Resend error:', error)
        return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
      }

      console.log('[send-task-update] Email sent successfully:', data?.id)
      return NextResponse.json({ ok: true, emailId: data?.id ?? null })
    } catch (error: any) {
      console.error('[send-task-update] Error:', error?.message || error)
      return NextResponse.json(
        { ok: false, error: error?.message || 'Failed to send update notification' },
        { status: 500 }
      )
    }
  }