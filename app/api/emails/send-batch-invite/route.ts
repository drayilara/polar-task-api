import resend from '@/lib/resend-client';
import { NextRequest, NextResponse } from 'next/server'
import { inviteEmailHtml } from '@/lib/email-templates/invite-html'
import { boardInviteEmailHtml } from '@/lib/email-templates/board-invite-html'
import { notifyErrorToSlack } from '@/lib/slack'

export async function POST(request: NextRequest) {
    try {
      const { invites } = await request.json()

      if (!invites || invites.length === 0) {
        return NextResponse.json({ ok: false, error: 'No invites provided' }, { status: 400 })
      }

      console.log(`[send-batch-invite] Sending batch of ${invites.length} invites`)

      // Prepare batch emails
      const emails = invites.map((invite: any) => {
        // Build the web claiming URL (environment-based)
        const baseUrl = process.env.APP_URL || 'https://polartask.cc'
        const url = `${baseUrl}/invite?inviteId=${invite.inviteId}`
        const inviteType = invite.inviteType || 'workspace'
        const projectNames = invite.projectNames || []
        const role = invite.role || 'member'

        let subject: string
        let html: string

        if (inviteType === 'board' && projectNames.length > 0) {
          // Board invite
          const boardCount = projectNames.length
          subject = boardCount === 1
            ? `You're invited to the "${projectNames[0]}" board on PolarTask`
            : `You're invited to ${boardCount} boards on PolarTask`

          html = boardInviteEmailHtml({
            inviterName: invite.inviterName,
            inviterEmail: invite.inviterEmail,
            workspaceName: invite.workspaceName,
            boardNames: projectNames,
            url,
            invitedEmail: invite.email,
            role,
          })
        } else {
          // Workspace invite (default)
          subject = `You've been invited to PolarTask${invite.workspaceName ? ` – ${invite.workspaceName}` : ''}`
          html = inviteEmailHtml({
            inviterName: invite.inviterName,
            inviterEmail: invite.inviterEmail,
            workspaceName: invite.workspaceName,
            url,
            invitedEmail: invite.email,
          })
        }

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