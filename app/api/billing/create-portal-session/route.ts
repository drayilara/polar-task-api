import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/billing'
import { getWorkspace } from '@/lib/billing'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workspaceId } = body

    if (!workspaceId) {
      return NextResponse.json(
        { error: 'Missing workspaceId' },
        { status: 400 }
      )
    }

    // Get workspace to retrieve customer ID
    const workspace = await getWorkspace(workspaceId)

    if (!workspace.stripe?.customerId) {
      return NextResponse.json(
        { error: 'No Stripe customer found for this workspace' },
        { status: 400 }
      )
    }

    // Determine return URL based on environment
    const baseUrl = process.env.NODE_ENV === 'production'
      ? 'https://polartask.cc'
      : 'http://localhost:3000'

    const returnUrl = `${baseUrl}/billing/manage-billing?workspaceId=${workspaceId}`

    // Create Stripe billing portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: workspace.stripe.customerId,
      return_url: returnUrl
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('[Portal Session] Error:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to create portal session' },
      { status: 500 }
    )
  }
}
