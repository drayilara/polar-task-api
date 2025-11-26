// @ts-nocheck
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { stripe, updateWorkspacePlan, markTrialExpired } from '@/lib/billing'
import { sendSlackWebhookNotification } from '@/lib/slack-notifications'

// Disable body parsing for webhook signature verification
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      )
    }

    if (!process.env.STRIPE_WEBHOOK_SECRET) {
      console.error('[Webhook] Missing STRIPE_WEBHOOK_SECRET')
      return NextResponse.json(
        { error: 'Webhook secret not configured' },
        { status: 500 }
      )
    }

    // Verify webhook signature
    let event: Stripe.Event
    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET
      )
    } catch (err: any) {
      console.error('[Webhook] Signature verification failed:', err.message)
      return NextResponse.json(
        { error: `Webhook signature verification failed: ${err.message}` },
        { status: 400 }
      )
    }

    console.log('[Webhook] Received event:', event.type, event.id)

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        await handleCheckoutCompleted(session)
        break
      }

      case 'customer.subscription.created': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionCreated(subscription)
        break
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionUpdated(subscription)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionDeleted(subscription)
        break
      }

      default:
        console.log('[Webhook] Unhandled event type:', event.type)
    }

    return NextResponse.json({ received: true })
  } catch (error: any) {
    console.error('[Webhook] Error processing webhook:', error)
    return NextResponse.json(
      { error: error?.message || 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

/**
 * Handle successful checkout session completion
 */
async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  try {
    console.log('[Webhook] Processing checkout.session.completed')
    console.log('[Webhook] Session ID:', session.id)
    console.log('[Webhook] Session metadata:', session.metadata)
    console.log('[Webhook] Session customer:', session.customer)
    console.log('[Webhook] Session subscription:', session.subscription)

    const workspaceId = session.metadata?.workspaceId
    const userId = session.metadata?.userId

    if (!workspaceId) {
      console.error('[Webhook] CRITICAL: No workspaceId in session metadata')
      console.error('[Webhook] Full session metadata:', JSON.stringify(session.metadata))

      // Send Slack notification for error
      await sendSlackWebhookNotification({
        eventType: 'checkout.session.completed',
        sessionId: session.id,
        customerId: session.customer as string,
        error: 'No workspaceId in session metadata',
        metadata: session.metadata
      })

      throw new Error('No workspaceId in session metadata')
    }

    console.log('[Webhook] Found workspaceId:', workspaceId)
    console.log('[Webhook] Found userId:', userId)

    // Get subscription details
    const subscriptionId = session.subscription as string
    if (!subscriptionId) {
      console.error('[Webhook] CRITICAL: No subscription ID in session')

      // Send Slack notification for error
      await sendSlackWebhookNotification({
        eventType: 'checkout.session.completed',
        workspaceId,
        userId,
        sessionId: session.id,
        customerId: session.customer as string,
        error: 'No subscription ID in checkout session'
      })

      throw new Error('No subscription ID in checkout session')
    }

    console.log('[Webhook] Retrieving subscription:', subscriptionId)
    const subscription = await stripe.subscriptions.retrieve(subscriptionId)
    console.log('[Webhook] Subscription metadata:', subscription.metadata)
    console.log('[Webhook] Subscription status:', subscription.status)
    console.log('[Webhook] Subscription items:', subscription.items.data[0]?.price.id)

    const stripeData = {
      customerId: session.customer as string,
      subscriptionId: subscription.id,
      priceId: subscription.items.data[0].price.id,
      status: subscription.status,
      currentPeriodEnd: null // Let subscription events handle this
    }

    console.log('[Webhook] About to update workspace:', workspaceId)
    console.log('[Webhook] With plan: plus')
    console.log('[Webhook] With stripe data:', JSON.stringify(stripeData))

    // Update workspace to Plus plan
    await updateWorkspacePlan(workspaceId, 'plus', stripeData)

    console.log('[Webhook] ✅ Successfully updated workspace to plus plan:', workspaceId)

    // Send success notification to Slack
    await sendSlackWebhookNotification({
      eventType: 'checkout.session.completed',
      workspaceId,
      userId,
      customerId: session.customer as string,
      subscriptionId: subscription.id,
      sessionId: session.id,
      amount: session.amount_total || 0,
      currency: session.currency || 'usd',
      status: 'success',
      metadata: {
        subscriptionStatus: subscription.status,
        priceId: subscription.items.data[0]?.price.id
      }
    })
  } catch (error) {
    console.error('[Webhook] ❌ Error handling checkout completion:', error)

    // Send error notification to Slack
    await sendSlackWebhookNotification({
      eventType: 'checkout.session.completed',
      workspaceId: session.metadata?.workspaceId,
      userId: session.metadata?.userId,
      sessionId: session.id,
      customerId: session.customer as string,
      error: error?.message || 'Unknown error',
      metadata: session.metadata
    })

    throw error
  }
}

/**
 * Handle new subscription creation
 */
async function handleSubscriptionCreated(subscription: Stripe.Subscription) {
  try {
    console.log('[Webhook] Processing customer.subscription.created')
    console.log('[Webhook] Subscription ID:', subscription.id)
    console.log('[Webhook] Subscription metadata:', subscription.metadata)
    console.log('[Webhook] Subscription status:', subscription.status)

    const workspaceId = subscription.metadata?.workspaceId
    const userId = subscription.metadata?.userId

    if (!workspaceId) {
      console.error('[Webhook] CRITICAL: No workspaceId in subscription metadata')
      console.error('[Webhook] Full subscription metadata:', JSON.stringify(subscription.metadata))

      // Send Slack notification for error
      await sendSlackWebhookNotification({
        eventType: 'customer.subscription.created',
        subscriptionId: subscription.id,
        customerId: subscription.customer as string,
        error: 'No workspaceId in subscription metadata',
        metadata: subscription.metadata
      })

      throw new Error('No workspaceId in subscription metadata')
    }

    console.log('[Webhook] Found workspaceId:', workspaceId)
    console.log('[Webhook] Found userId:', userId)

    // Update workspace with subscription data
    await updateWorkspacePlan(workspaceId, 'plus', {
      customerId: subscription.customer as string,
      subscriptionId: subscription.id,
      priceId: subscription.items.data[0].price.id,
      status: subscription.status,
      currentPeriodEnd: subscription.items.data[0]?.current_period_end
        ? new Date(subscription.items.data[0].current_period_end * 1000).toISOString()
        : null
    })

    console.log('[Webhook] ✅ Subscription created for workspace:', workspaceId)

    // Send success notification to Slack
    await sendSlackWebhookNotification({
      eventType: 'customer.subscription.created',
      workspaceId,
      userId,
      customerId: subscription.customer as string,
      subscriptionId: subscription.id,
      status: subscription.status,
      metadata: {
        priceId: subscription.items.data[0].price.id,
        quantity: subscription.items.data[0].quantity,
        currentPeriodEnd: subscription.current_period_end
          ? new Date(subscription.current_period_end * 1000).toISOString()
          : null
      }
    })
  } catch (error) {
    console.error('[Webhook] ❌ Error handling subscription creation:', error)
    throw error
  }
}

/**
 * Handle subscription update (quantity change, status change, etc.)
 */
async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  try {
    console.log('[Webhook] Processing customer.subscription.updated')
    console.log('[Webhook] Subscription metadata:', subscription.metadata)

    const workspaceId = subscription.metadata?.workspaceId
    const userId = subscription.metadata?.userId

    if (!workspaceId) {
      console.error('[Webhook] CRITICAL: No workspaceId in subscription metadata')
      console.error('[Webhook] Full subscription metadata:', JSON.stringify(subscription.metadata))

      // Send Slack notification for error
      await sendSlackWebhookNotification({
        eventType: 'customer.subscription.updated',
        subscriptionId: subscription.id,
        customerId: subscription.customer as string,
        error: 'No workspaceId in subscription metadata',
        metadata: subscription.metadata
      })

      throw new Error('No workspaceId in subscription metadata')
    }

    // Update workspace with latest subscription data
    await updateWorkspacePlan(workspaceId, 'plus', {
      customerId: subscription.customer as string,
      subscriptionId: subscription.id,
      priceId: subscription.items.data[0].price.id,
      status: subscription.status,
      currentPeriodEnd: subscription.items.data[0]?.current_period_end
        ? new Date(subscription.items.data[0].current_period_end * 1000).toISOString()
        : null
    })

    console.log('[Webhook] ✅ Subscription updated for workspace:', workspaceId)

    // Send success notification to Slack
    await sendSlackWebhookNotification({
      eventType: 'customer.subscription.updated',
      workspaceId,
      userId,
      customerId: subscription.customer as string,
      subscriptionId: subscription.id,
      status: subscription.status,
      metadata: {
        priceId: subscription.items.data[0].price.id,
        quantity: subscription.items.data[0].quantity
      }
    })
  } catch (error) {
    console.error('[Webhook] ❌ Error handling subscription update:', error)
    throw error
  }
}

/**
 * Handle subscription deletion (cancellation)
 */
async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  try {
    console.log('[Webhook] Processing customer.subscription.deleted')
    const workspaceId = subscription.metadata?.workspaceId
    const userId = subscription.metadata?.userId

    if (!workspaceId) {
      console.error('[Webhook] CRITICAL: No workspaceId in subscription metadata')

      // Send Slack notification for error
      await sendSlackWebhookNotification({
        eventType: 'customer.subscription.deleted',
        subscriptionId: subscription.id,
        customerId: subscription.customer as string,
        error: 'No workspaceId in subscription metadata',
        metadata: subscription.metadata
      })

      throw new Error('No workspaceId in subscription metadata')
    }

    // Mark subscription as expired
    await markTrialExpired(workspaceId)

    console.log('[Webhook] ✅ Subscription deleted, workspace marked as expired:', workspaceId)

    // Send notification to Slack
    await sendSlackWebhookNotification({
      eventType: 'customer.subscription.deleted',
      workspaceId,
      userId,
      customerId: subscription.customer as string,
      subscriptionId: subscription.id,
      status: 'canceled',
      metadata: subscription.canceled_at ? {
        canceledAt: new Date(subscription.canceled_at * 1000).toISOString()
      } : {}
    })
  } catch (error) {
    console.error('[Webhook] ❌ Error handling subscription deletion:', error)
    throw error
  }
}

