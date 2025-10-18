import { NextRequest, NextResponse } from 'next/server'
import { formatSlackMessage } from '@/lib/slack'

export async function POST(request: NextRequest) {
  try {
    const { type, data } = await request.json()

    if (!type || !data) {
      return NextResponse.json(
        { ok: false, error: 'Missing type or data' },
        { status: 400 }
      )
    }

    // Get webhook URL from environment based on type
    const webhookUrl = type === "support"
      ? process.env.SLACK_SUPPORT_URL
      : process.env.SLACK_FEEDBACK_URL

    if (!webhookUrl) {
      console.error('[slack] Webhook URL not configured for type:', type)
      return NextResponse.json(
        { ok: false, error: 'Slack webhook not configured' },
        { status: 500 }
      )
    }

    // Format Slack message
    const slackMessage = formatSlackMessage(type, data)

    console.log('[slack] Sending notification:', { type, webhookUrl: webhookUrl.substring(0, 30) + '...' })

    // Send to Slack
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(slackMessage),
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      console.error('[slack] Webhook failed:', { status: response.status, text })
      return NextResponse.json(
        { ok: false, error: `Slack webhook failed: ${response.status}` },
        { status: 500 }
      )
    }

    console.log('[slack] Notification sent successfully')
    return NextResponse.json({ ok: true })
  } catch (error: any) {
    console.error('[slack] Error:', error?.message || error)
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to send Slack notification' },
      { status: 500 }
    )
  }
}
