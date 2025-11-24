import Stripe from 'stripe'
import { db as adminDb, FieldValue } from './firebase-admin'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing STRIPE_SECRET_KEY environment variable')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-11-17.clover' as any,
  typescript: true
})

export const STRIPE_PRICE_ID = process.env.STRIPE_PRICE_ID || 'price_1SVvzJ2RSgXqfKsrZU2NZFmT'
export const STRIPE_PRODUCT_ID = process.env.STRIPE_PRODUCT_ID || 'prod_TSrixLxZD35XJX'

/**
 * Create or retrieve a Stripe customer for a workspace
 */
export async function getOrCreateStripeCustomer(
  workspaceId: string,
  email: string,
  name: string
): Promise<string> {
  try {
    console.log('[GetOrCreateCustomer] Processing for workspace:', workspaceId)

    // Check if workspace already has a customer ID
    const workspaceRef = adminDb.collection('workspaces').doc(workspaceId)
    const workspaceSnap = await workspaceRef.get()
    const workspaceData = workspaceSnap.data()

    if (workspaceData?.stripe?.customerId) {
      console.log('[GetOrCreateCustomer] Found existing customer:', workspaceData.stripe.customerId)
      return workspaceData.stripe.customerId
    }

    // Create new Stripe customer
    console.log('[GetOrCreateCustomer] Creating new Stripe customer')
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        workspaceId
      }
    })
    console.log('[GetOrCreateCustomer] Created customer:', customer.id)

    // Save customer ID to workspace using set with merge
    console.log('[GetOrCreateCustomer] Saving customer ID to workspace')
    await workspaceRef.set({
      stripe: {
        customerId: customer.id
      },
      updatedAt: new Date().toISOString()
    }, { merge: true })

    console.log('[GetOrCreateCustomer] ✅ Successfully saved customer ID')
    return customer.id
  } catch (error) {
    console.error('[GetOrCreateCustomer] ❌ Error:', error)
    throw error
  }
}

/**
 * Get workspace member count
 */
export async function getWorkspaceSeatCount(workspaceId: string): Promise<number> {
  try {
    const membersSnapshot = await adminDb
      .collection(`workspaces/${workspaceId}/members`)
      .get()

    return membersSnapshot.size
  } catch (error) {
    console.error('Error getting workspace seat count:', error)
    throw error
  }
}

/**
 * Update workspace plan and billing information
 */
export async function updateWorkspacePlan(
  workspaceId: string,
  plan: 'trial' | 'plus' | 'free',
  stripeData?: {
    customerId?: string
    subscriptionId?: string
    priceId?: string
    status?: string
    currentPeriodEnd?: string | null
  } | null
): Promise<void> {
  try {
    console.log('[UpdatePlan] Starting update for workspace:', workspaceId)
    console.log('[UpdatePlan] Setting plan to:', plan)
    console.log('[UpdatePlan] With stripe data:', stripeData)

    const workspaceRef = adminDb.collection('workspaces').doc(workspaceId)

    // Check if workspace exists first
    const workspaceSnap = await workspaceRef.get()
    if (!workspaceSnap.exists) {
      console.error('[UpdatePlan] WARNING: Workspace does not exist:', workspaceId)
      console.log('[UpdatePlan] Creating workspace document with billing data')
    }

    const updateData: any = {
      plan,
      updatedAt: new Date().toISOString()
    }

    // Handle stripe data
    if (stripeData === null) {
      // Explicitly delete the stripe field when downgrading to free
      updateData.stripe = FieldValue.delete()
      console.log('[UpdatePlan] Deleting stripe field from workspace')
    } else if (stripeData) {
      // Set stripe data for paid plans
      updateData.stripe = stripeData
    }
    // If stripeData is undefined, don't modify the stripe field at all

    // Use set with merge to handle both existing and non-existent documents
    await workspaceRef.set(updateData, { merge: true })

    console.log('[UpdatePlan] ✅ Successfully updated workspace plan')
    console.log('[UpdatePlan] Workspace:', workspaceId)
    console.log('[UpdatePlan] New plan:', plan)
    console.log('[UpdatePlan] Stripe data action:', stripeData === null ? 'Deleted' : stripeData ? 'Set' : 'No change')
  } catch (error) {
    console.error('[UpdatePlan] ❌ Error updating workspace plan:', error)
    throw error
  }
}

/**
 * Downgrade workspace to free plan (remove stripe data)
 */
export async function downgradeToFree(workspaceId: string): Promise<void> {
  try {
    console.log('[DowngradeToFree] Starting downgrade for workspace:', workspaceId)

    // Pass null to explicitly delete the stripe field from Firestore
    await updateWorkspacePlan(workspaceId, 'free', null)

    console.log('[DowngradeToFree] ✅ Successfully downgraded workspace to free')
  } catch (error) {
    console.error('[DowngradeToFree] ❌ Error downgrading workspace to free:', error)
    throw error
  }
}

/**
 * Check if workspace exceeds free plan limits
 */
export async function exceedsFreePlanLimits(workspaceId: string): Promise<{
  exceeds: boolean
  projectCount: number
  memberCount: number
}> {
  try {
    // Get project count
    const projectsSnapshot = await adminDb
      .collection(`workspaces/${workspaceId}/projects`)
      .get()
    const projectCount = projectsSnapshot.size

    // Get member count
    const memberCount = await getWorkspaceSeatCount(workspaceId)

    const exceeds = projectCount > 1 || memberCount > 1

    return {
      exceeds,
      projectCount,
      memberCount
    }
  } catch (error) {
    console.error('Error checking free plan limits:', error)
    throw error
  }
}

/**
 * Get workspace by ID
 */
export async function getWorkspace(workspaceId: string): Promise<any> {
  try {
    const workspaceSnap = await adminDb
      .collection('workspaces')
      .doc(workspaceId)
      .get()

    if (!workspaceSnap.exists) {
      throw new Error('Workspace not found')
    }

    return {
      id: workspaceSnap.id,
      ...workspaceSnap.data()
    }
  } catch (error) {
    console.error('Error getting workspace:', error)
    throw error
  }
}

/**
 * Sync Stripe subscription quantity with workspace member count
 */
export async function syncSubscriptionQuantity(workspaceId: string): Promise<{
  success: boolean
  quantity?: number
  subscriptionId?: string
  customerId?: string
  error?: string
}> {
  try {
    console.log('[SyncQuantity] Starting sync for workspace:', workspaceId)

    // Get workspace data
    const workspaceSnap = await adminDb
      .collection('workspaces')
      .doc(workspaceId)
      .get()

    if (!workspaceSnap.exists) {
      throw new Error('Workspace not found')
    }

    const workspaceData = workspaceSnap.data()

    // Check if workspace has a subscription
    if (workspaceData?.plan !== 'plus' || !workspaceData?.stripe?.subscriptionId) {
      console.log('[SyncQuantity] Workspace not on Plus plan or no subscription')
      return {
        success: false,
        error: 'Workspace not on Plus plan or no active subscription'
      }
    }

    const subscriptionId = workspaceData.stripe.subscriptionId
    const customerId = workspaceData.stripe.customerId

    // Get current member count
    const memberCount = await getWorkspaceSeatCount(workspaceId)
    console.log('[SyncQuantity] Current member count:', memberCount)

    // Ensure at least 1 seat (never set to 0)
    const newQuantity = Math.max(1, memberCount)

    // Get the subscription from Stripe to find the subscription item
    const subscription = await stripe.subscriptions.retrieve(subscriptionId)

    if (!subscription.items.data || subscription.items.data.length === 0) {
      throw new Error('No subscription items found')
    }

    const subscriptionItemId = subscription.items.data[0].id
    const currentQuantity = subscription.items.data[0].quantity || 1

    console.log('[SyncQuantity] Current Stripe quantity:', currentQuantity)
    console.log('[SyncQuantity] New quantity:', newQuantity)

    // Only update if quantity changed
    if (currentQuantity === newQuantity) {
      console.log('[SyncQuantity] Quantity unchanged, skipping update')
      return {
        success: true,
        quantity: newQuantity,
        subscriptionId,
        customerId
      }
    }

    // Update the subscription item quantity
    await stripe.subscriptionItems.update(subscriptionItemId, {
      quantity: newQuantity
    })

    console.log('[SyncQuantity] ✅ Successfully updated subscription quantity to:', newQuantity)

    return {
      success: true,
      quantity: newQuantity,
      subscriptionId,
      customerId
    }
  } catch (error: any) {
    console.error('[SyncQuantity] ❌ Error syncing subscription quantity:', error)
    return {
      success: false,
      error: error?.message || 'Failed to sync subscription quantity'
    }
  }
}

/**
 * Get workspace details including member count for billing page
 */
export async function getWorkspaceDetails(workspaceId: string): Promise<any> {
  try {
    console.log('[GetWorkspaceDetails] Fetching workspace:', workspaceId)

    // Get workspace data
    const workspaceSnap = await adminDb
      .collection('workspaces')
      .doc(workspaceId)
      .get()

    if (!workspaceSnap.exists) {
      throw new Error('Workspace not found')
    }

    let workspaceData = workspaceSnap.data()
    let plan = workspaceData?.plan || 'free'
    let trialEndsAt = workspaceData?.trialEndsAt || null

    // Check if trial has expired and needs automatic downgrade
    if (plan === 'trial' && trialEndsAt) {
      const now = new Date()
      const trialEndDate = new Date(trialEndsAt)

      if (now > trialEndDate) {
        console.log('[GetWorkspaceDetails] Trial expired, auto-downgrading to free plan')
        console.log('[GetWorkspaceDetails] Trial ended:', trialEndsAt)
        console.log('[GetWorkspaceDetails] Current time:', now.toISOString())

        // Automatically downgrade to free plan
        await updateWorkspacePlan(workspaceId, 'free', null)

        // Update local data to reflect the change
        plan = 'free'
        trialEndsAt = null

        console.log('[GetWorkspaceDetails] ✅ Successfully auto-downgraded expired trial to free')
      }
    }

    // Get member count
    const memberCount = await getWorkspaceSeatCount(workspaceId)

    console.log('[GetWorkspaceDetails] Found workspace with member count:', {
      id: workspaceSnap.id,
      name: workspaceData?.name,
      plan,
      memberCount
    })

    return {
      id: workspaceSnap.id,
      name: workspaceData?.name || 'Unnamed Workspace',
      plan,
      trialEndsAt,
      stripe: workspaceData?.stripe || null,
      memberCount
    }
  } catch (error) {
    console.error('[GetWorkspaceDetails] Error:', error)
    throw error
  }
}
