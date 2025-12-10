import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase-admin'

/**
 * GET /api/invite/[inviteId]
 *
 * Public endpoint - no authentication required
 * Returns invite details for display on the claiming page
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ inviteId: string }> }
) {
  try {
    const { inviteId } = await params

    if (!inviteId) {
      return NextResponse.json(
        { ok: false, error: 'Missing invite ID' },
        { status: 400 }
      )
    }

    console.log('[invite/get] Fetching invite:', inviteId)

    // Fetch invite document
    const inviteDoc = await db.collection('invites').doc(inviteId).get()

    if (!inviteDoc.exists) {
      console.log('[invite/get] Invite not found:', inviteId)
      return NextResponse.json(
        { ok: false, code: 'INVITE_NOT_FOUND', error: 'Invite not found or has been revoked' },
        { status: 404 }
      )
    }

    const invite = inviteDoc.data()!

    // Check if already claimed
    if (invite.status !== 'pending') {
      console.log('[invite/get] Invite already claimed:', inviteId)
      return NextResponse.json(
        { ok: false, code: 'INVITE_ALREADY_CLAIMED', error: 'This invite has already been used' },
        { status: 410 }
      )
    }

    // Check if expired
    const expiresAt = invite.expiresAt?.toDate?.() || invite.expiresAt
    if (expiresAt && new Date(expiresAt) < new Date()) {
      console.log('[invite/get] Invite expired:', inviteId)
      return NextResponse.json(
        {
          ok: false,
          code: 'INVITE_EXPIRED',
          error: 'This invite has expired. Please ask for a new one.',
          inviterEmail: invite.inviterEmail || null
        },
        { status: 410 }
      )
    }

    // Mask email for privacy (show first 2 chars + domain)
    const maskedEmail = maskEmail(invite.email)

    // Return invite details
    const response: InviteDetails = {
      ok: true,
      inviteId,
      inviteType: invite.inviteType || 'workspace', // Default to workspace for backwards compat
      workspaceId: invite.workspaceId,
      workspaceName: invite.workspaceName || null,
      inviterName: invite.inviterName || null,
      inviterEmail: invite.inviterEmail || null,
      role: invite.role || 'member',
      email: invite.email, // Full email for validation on claim
      maskedEmail, // Masked for display
      // Board invite specific fields
      projectIds: invite.projectIds || (invite.projectId ? [invite.projectId] : null),
      projectNames: invite.projectNames || (invite.projectName ? [invite.projectName] : null),
    }

    console.log('[invite/get] Returning invite details:', {
      inviteId,
      inviteType: response.inviteType,
      workspaceName: response.workspaceName
    })

    return NextResponse.json(response)

  } catch (error: any) {
    console.error('[invite/get] Error:', error?.message || error)
    return NextResponse.json(
      { ok: false, error: 'Failed to fetch invite details' },
      { status: 500 }
    )
  }
}

// Helper to mask email for privacy
function maskEmail(email: string): string {
  if (!email || !email.includes('@')) return '***@***'
  const [local, domain] = email.split('@')
  if (local.length <= 2) {
    return `${local[0]}***@${domain}`
  }
  return `${local.slice(0, 2)}***@${domain}`
}

// Type definitions
interface InviteDetails {
  ok: true
  inviteId: string
  inviteType: 'workspace' | 'board'
  workspaceId: string
  workspaceName: string | null
  inviterName: string | null
  inviterEmail: string | null
  role: 'admin' | 'member'
  email: string
  maskedEmail: string
  projectIds: string[] | null
  projectNames: string[] | null
}
