import { NextRequest, NextResponse } from 'next/server'
import { stripe, getOrCreateStripeCustomer, getWorkspaceSeatCount, STRIPE_PRICE_ID } from '@/lib/billing'
import { getWorkspace } from '@/lib/billing'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workspaceId, userId, email } = body

    console.log('[Checkout Session] Starting checkout for workspace:', workspaceId, 'user:', userId, 'email:', email)

    if (!workspaceId || !userId) {
      return NextResponse.json(
        { error: 'Missing workspaceId or userId' },
        { status: 400 }
      )
    }

    if (!email) {
      return NextResponse.json(
        { error: 'Missing user email' },
        { status: 400 }
      )
    }

    // Get workspace details
    console.log('[Checkout Session] Fetching workspace details')
    const workspace = await getWorkspace(workspaceId)
    console.log('[Checkout Session] Workspace:', workspace.id, 'Name:', workspace.name)

    // Get seat count for quantity
    const seatCount = await getWorkspaceSeatCount(workspaceId)
    console.log('[Checkout Session] Seat count:', seatCount)

    // Create or get Stripe customer using email from request
    const customerId = await getOrCreateStripeCustomer(
      workspaceId,
      email,
      workspace.name || 'Untitled Workspace'
    )
    console.log('[Checkout Session] Customer ID:', customerId)

    // Determine success and cancel URLs based on environment
    const baseUrl = process.env.NODE_ENV === 'production'
      ? 'https://polartask.cc'
      : 'http://localhost:3000'

    // Create Stripe checkout session
    console.log('[Checkout Session] Creating session with metadata:', { workspaceId, userId })
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: STRIPE_PRICE_ID,
          quantity: seatCount
        }
      ],
      subscription_data: {
        metadata: {
          workspaceId,
          userId
        }
      },
      metadata: {
        workspaceId,
        userId
      },
      success_url: `${baseUrl}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/billing/cancel`,
      allow_promotion_codes: true
    })

    console.log('[Checkout Session] ✅ Session created:', session.id)
    console.log('[Checkout Session] Checkout URL:', session.url)

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('[Checkout Session] ❌ Error:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
