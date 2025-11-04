import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { inviteEmailHtml } from '@/lib/email-templates/invite-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
    try {
      const { invites } = await request.json()

      if (!invites || invites.length === 0) {
        return NextResponse.json({ ok: false, error: 'No invites provided' }, { status: 400 })
      }

      console.log(`[send-batch-invite] Sending batch of ${invites.length} invites`)

      const chromeStoreUrl = process.env.CHROME_STORE_URL

      // Prepare batch emails
      const emails = invites.map((invite: any) => {
        const subject = `You've been invited to PolarTask${invite.workspaceName ? ` – ${invite.workspaceName}` : ''}`
        const url = `https://mail.google.com/mail/u/#polartask?inviteId=${invite.inviteId}&workspaceId=${invite.workspaceId}&email=${encodeURIComponent(invite.email)}&workspaceName=${encodeURIComponent(invite.workspaceName || 'PolarTask')}`
        const html = inviteEmailHtml({
          inviterName: invite.inviterName,
          inviterEmail: invite.inviterEmail,
          workspaceName: invite.workspaceName,
          url,
          chromeStoreUrl,
          invitedEmail: invite.email,
        })

        return {
          from: 'Sodiq <sodiq@polartask.cc>',
          to: [invite.email],
          subject,
          html,
        }
      })

      const { data, error } = await resend.batch.send(emails)

      if (error) {
        console.error('[send-batch-invite] Resend error:', error)
        await notifyErrorToSlack({
          endpoint: '/api/emails/send-batch-invite',
          error,
          requestBody: { inviteCount: invites.length },
          statusCode: 400
        })
        return NextResponse.json({ ok: false, error: error.message }, { status: 400 })
      }

      console.log('[send-batch-invite] Batch sent successfully:', data?.length)
      return NextResponse.json({
        ok: true,
        data: data,
        sent: data?.length ?? 0,
      })
    } catch (error: any) {
      console.error('[send-batch-invite] Error:', error?.message || error)
      await notifyErrorToSlack({
        endpoint: '/api/emails/send-batch-invite',
        error,
        statusCode: 500
      })
      return NextResponse.json(
        { ok: false, error: error?.message || 'Failed to send batch' },
        { status: 500 }
      )
    }
  }