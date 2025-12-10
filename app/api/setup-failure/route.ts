import { NextRequest, NextResponse } from 'next/server'
import { sendSetupFailureNotification } from '@/lib/slack-notifications'

export interface SetupFailurePayload {
  userId: string
  email: string | null
  step: 'user_creation' | 'workspace_creation' | 'validation'
  error: string
  attempts: number
  timestamp: string
  userAgent?: string
}

/**
 * POST /api/setup-failure
 *
 * Reports setup failures to Slack for monitoring.
 * Called by the Chrome extension when user setup fails after all retries.
 */
export async function POST(request: NextRequest) {
  try {
    const body: SetupFailurePayload = await request.json()

    // Validate required fields
    if (!body.userId || !body.step || !body.error) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields: userId, step, error' },
        { status: 400 }
      )
    }

    // Validate step is one of the expected values
    const validSteps = ['user_creation', 'workspace_creation', 'validation']
    if (!validSteps.includes(body.step)) {
      return NextResponse.json(
        { ok: false, error: `Invalid step. Must be one of: ${validSteps.join(', ')}` },
        { status: 400 }
      )
    }

    console.log('[setup-failure] Received failure report:', {
      userId: body.userId,
      email: body.email,
      step: body.step,
      attempts: body.attempts
    })

    // Send Slack notification
    await sendSetupFailureNotification({
      userId: body.userId,
      email: body.email,
      step: body.step,
      error: body.error,
      attempts: body.attempts || 1,
      timestamp: body.timestamp || new Date().toISOString(),
      userAgent: body.userAgent
    })

    console.log('[setup-failure] Slack notification sent successfully')

    return NextResponse.json({ ok: true })
  } catch (error: any) {
    console.error('[setup-failure] Error processing failure report:', error)
    return NextResponse.json(
      { ok: false, error: error?.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
