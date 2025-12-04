import { NextRequest, NextResponse } from 'next/server'
import { formatUninstallFeedbackMessage } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const { feedback, userData } = await request.json()

    if (!feedback || typeof feedback !== 'string') {
      return NextResponse.json(
        { ok: false, error: 'Feedback is required' },
        { status: 400 }
      )
    }

    const webhookUrl = process.env.SLACK_SUPPORT_URL

    if (!webhookUrl) {
      console.error('[uninstall-feedback] SLACK_SUPPORT_URL not configured')
      return NextResponse.json(
        { ok: false, error: 'Slack webhook not configured' },
        { status: 500 }
      )
    }

    const slackMessage = formatUninstallFeedbackMessage({
      feedback,
      uid: userData?.uid || null,
      email: userData?.email || null,
      name: userData?.name || null,
      workspaceId: userData?.workspaceId || null,
      workspaceName: userData?.workspaceName || null,
      role: userData?.role || null,
    })

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(slackMessage),
    })

    if (!response.ok) {
      console.error('[uninstall-feedback] Slack webhook failed:', response.status)
      return NextResponse.json(
        { ok: false, error: 'Failed to send to Slack' },
        { status: 500 }
      )
    }

    console.log('[uninstall-feedback] Feedback sent for user:', userData?.email || userData?.uid || 'anonymous')
    return NextResponse.json({ ok: true })
  } catch (error: any) {
    console.error('[uninstall-feedback] Error:', error?.message || error)
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to submit feedback' },
      { status: 500 }
    )
  }
}
