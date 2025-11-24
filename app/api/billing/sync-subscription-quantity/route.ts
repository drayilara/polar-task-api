import { NextRequest, NextResponse } from 'next/server'
import { syncSubscriptionQuantity } from '@/lib/billing'
import { sendSlackWebhookNotification } from '@/lib/slack-notifications'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workspaceId } = body

    if (!workspaceId) {
      return NextResponse.json(
        { error: 'Missing workspaceId parameter' },
        { status: 400 }
      )
    }

    console.log('[SyncQuantityAPI] Syncing subscription quantity for workspace:', workspaceId)

    const result = await syncSubscriptionQuantity(workspaceId)

    if (!result.success) {
      // Send Slack notification for error
      await sendSlackWebhookNotification({
        eventType: 'subscription.quantity.sync',
        workspaceId,
        error: result.error,
        status: 'failed'
      })

      return NextResponse.json(
        { error: result.error || 'Failed to sync subscription quantity' },
        { status: 400 }
      )
    }

    console.log('[SyncQuantityAPI] ✅ Successfully synced quantity:', result.quantity)

    // Send Slack notification for success
    await sendSlackWebhookNotification({
      eventType: 'subscription.quantity.sync',
      workspaceId,
      status: 'success',
      metadata: {
        newQuantity: result.quantity,
        subscriptionId: result.subscriptionId,
        customerId: result.customerId
      }
    })

    return NextResponse.json({
      success: true,
      quantity: result.quantity,
      message: `Subscription quantity updated to ${result.quantity}`
    })
  } catch (error: any) {
    console.error('[SyncQuantityAPI] ❌ Error:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to sync subscription quantity' },
      { status: 500 }
    )
  }
}
