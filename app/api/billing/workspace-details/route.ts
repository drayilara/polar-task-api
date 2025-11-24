import { NextRequest, NextResponse } from 'next/server'
import { getWorkspaceDetails } from '@/lib/billing'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const workspaceId = searchParams.get('workspaceId')

    if (!workspaceId) {
      return NextResponse.json(
        { error: 'Missing workspace ID' },
        { status: 400 }
      )
    }

    console.log('[Workspace Details] Fetching workspace:', workspaceId)

    // Get workspace details from Firestore
    const workspace = await getWorkspaceDetails(workspaceId)

    if (!workspace) {
      return NextResponse.json(
        { error: 'Workspace not found' },
        { status: 404 }
      )
    }

    console.log('[Workspace Details] Found workspace:', {
      id: workspace.id,
      name: workspace.name,
      plan: workspace.plan,
      memberCount: workspace.memberCount
    })

    return NextResponse.json({
      workspace: {
        id: workspace.id,
        name: workspace.name,
        plan: workspace.plan,
        trialEndsAt: workspace.trialEndsAt,
        stripe: workspace.stripe,
        memberCount: workspace.memberCount
      }
    })
  } catch (error: any) {
    console.error('[Workspace Details] Error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}