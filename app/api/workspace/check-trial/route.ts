import { NextRequest, NextResponse } from 'next/server'
import { db as adminDb } from '@/lib/firebase-admin'
import { updateWorkspacePlan } from '@/lib/billing'
import { sendSlackWebhookNotification } from '@/lib/slack-notifications'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const workspaceId = searchParams.get('workspaceId')

    if (!workspaceId) {
      return NextResponse.json(
        { error: 'Missing workspaceId parameter' },
        { status: 400 }
      )
    }

    console.log('[CheckTrial] Checking trial status for workspace:', workspaceId)

    // Fetch workspace from Firestore
    const workspaceSnap = await adminDb
      .collection('workspaces')
      .doc(workspaceId)
      .get()

    if (!workspaceSnap.exists) {
      return NextResponse.json(
        { error: 'Workspace not found' },
        { status: 404 }
      )
    }

    const workspaceData = workspaceSnap.data()
    const plan = workspaceData?.plan || 'free'
    const trialEndsAt = workspaceData?.trialEndsAt || null

    // Check if trial has expired
    if (plan === 'trial' && trialEndsAt) {
      const now = new Date()
      const trialEndDate = new Date(trialEndsAt)

      if (now > trialEndDate) {
        console.log('[CheckTrial] Trial expired, auto-downgrading to free plan')
        console.log('[CheckTrial] Trial ended:', trialEndsAt)
        console.log('[CheckTrial] Current time:', now.toISOString())

        // Automatically downgrade to free plan
        await updateWorkspacePlan(workspaceId, 'free', null)

        console.log('[CheckTrial] ✅ Successfully auto-downgraded expired trial to free')

        // Send Slack notification
        await sendSlackWebhookNotification({
          eventType: 'trial.expired',
          workspaceId,
          status: 'downgraded_to_free',
          metadata: {
            trialEndedAt: trialEndsAt,
            downgradedAt: now.toISOString()
          }
        })

        return NextResponse.json({
          expired: true,
          plan: 'free',
          message: 'Trial expired and workspace downgraded to free plan'
        })
      }
    }

    console.log('[CheckTrial] Trial still active or not on trial plan')

    return NextResponse.json({
      expired: false,
      plan,
      trialEndsAt
    })
  } catch (error: any) {
    console.error('[CheckTrial] Error checking trial status:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to check trial status' },
      { status: 500 }
    )
  }
}
