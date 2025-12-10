import { NextRequest, NextResponse } from 'next/server'
import { db, FieldValue } from '@/lib/firebase-admin'
import { verifyAuthToken } from '@/lib/auth-middleware'
import { notifyErrorToSlack } from '@/lib/slack'

/**
 * POST /api/invite/claim
 *
 * Authenticated endpoint - requires Firebase ID token
 * Claims an invite and creates membership records
 */
export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const authResult = await verifyAuthToken(request)
    if (!authResult.authenticated) {
      return NextResponse.json(
        { ok: false, code: 'UNAUTHORIZED', error: authResult.error },
        { status: 401 }
      )
    }

    const { uid, email: userEmail } = authResult

    if (!userEmail) {
      return NextResponse.json(
        { ok: false, code: 'NO_EMAIL', error: 'No email associated with this account' },
        { status: 400 }
      )
    }

    const { inviteId } = await request.json()

    if (!inviteId) {
      return NextResponse.json(
        { ok: false, error: 'Missing inviteId' },
        { status: 400 }
      )
    }

    console.log('[invite/claim] Claiming invite:', { inviteId, uid, userEmail })

    // Fetch invite
    const inviteRef = db.collection('invites').doc(inviteId)
    const inviteDoc = await inviteRef.get()

    if (!inviteDoc.exists) {
      return NextResponse.json(
        { ok: false, code: 'INVITE_NOT_FOUND', error: 'Invite not found' },
        { status: 404 }
      )
    }

    const invite = inviteDoc.data()!

    // Check status
    if (invite.status !== 'pending') {
      return NextResponse.json(
        { ok: false, code: 'INVITE_ALREADY_CLAIMED', error: 'This invite has already been used' },
        { status: 410 }
      )
    }

    // Check expiry
    const expiresAt = invite.expiresAt?.toDate?.() || invite.expiresAt
    if (expiresAt && new Date(expiresAt) < new Date()) {
      // Auto-delete expired invite
      await inviteRef.delete().catch(() => {})
      return NextResponse.json(
        { ok: false, code: 'INVITE_EXPIRED', error: 'This invite has expired' },
        { status: 410 }
      )
    }

    // Check email match
    const normalizedUserEmail = userEmail.toLowerCase().trim()
    const normalizedInviteEmail = (invite.email || '').toLowerCase().trim()

    if (normalizedUserEmail !== normalizedInviteEmail) {
      console.log('[invite/claim] Email mismatch:', { userEmail: normalizedUserEmail, inviteEmail: normalizedInviteEmail })
      return NextResponse.json(
        {
          ok: false,
          code: 'EMAIL_MISMATCH',
          error: 'Email mismatch',
          expectedEmail: invite.email,
          actualEmail: userEmail
        },
        { status: 403 }
      )
    }

    const workspaceId = invite.workspaceId
    const inviteType = invite.inviteType || 'workspace'
    const role = invite.role || 'member'

    // Check workspace exists
    const workspaceRef = db.collection('workspaces').doc(workspaceId)
    const workspaceDoc = await workspaceRef.get()

    if (!workspaceDoc.exists) {
      // Cleanup orphan invite
      await inviteRef.delete().catch(() => {})
      return NextResponse.json(
        { ok: false, code: 'WORKSPACE_NOT_FOUND', error: 'Workspace no longer exists' },
        { status: 404 }
      )
    }

    // Check if already workspace member
    const existingMemberRef = db.collection('workspaces').doc(workspaceId).collection('members').doc(uid)
    const existingMemberDoc = await existingMemberRef.get()

    if (existingMemberDoc.exists) {
      // Already a member - just clean up the invite
      await inviteRef.delete().catch(() => {})
      console.log('[invite/claim] User already workspace member:', { uid, workspaceId })
      return NextResponse.json({
        ok: true,
        code: 'ALREADY_MEMBER',
        workspaceId,
        inviteType,
        email: invite.email,
        message: 'You are already a member of this workspace'
      })
    }

    // Detect user timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'

    // Handle based on invite type
    if (inviteType === 'workspace') {
      await claimWorkspaceInvite({
        uid,
        userEmail: normalizedUserEmail,
        workspaceId,
        role,
        timezone,
        inviteRef
      })
    } else if (inviteType === 'board') {
      const result = await claimBoardInvite({
        uid,
        userEmail: normalizedUserEmail,
        workspaceId,
        projectIds: invite.projectIds || [],
        role,
        timezone,
        inviteRef,
        invitedBy: invite.inviterUserId || null
      })

      if (!result.ok) {
        return NextResponse.json(result, { status: 404 })
      }
    }

    console.log('[invite/claim] Successfully claimed invite:', {
      inviteId,
      inviteType,
      workspaceId,
      uid
    })

    return NextResponse.json({
      ok: true,
      workspaceId,
      inviteType,
      email: invite.email,
      projectIds: invite.projectIds || null,
      redirectUrl: 'https://mail.google.com/mail/u/#polartask'
    })

  } catch (error: any) {
    console.error('[invite/claim] Error:', error?.message || error)
    await notifyErrorToSlack({
      endpoint: '/api/invite/claim',
      error,
      statusCode: 500
    })
    return NextResponse.json(
      { ok: false, error: 'Failed to claim invite' },
      { status: 500 }
    )
  }
}

/**
 * Claim a workspace-level invite
 */
async function claimWorkspaceInvite({
  uid,
  userEmail,
  workspaceId,
  role,
  timezone,
  inviteRef
}: {
  uid: string
  userEmail: string
  workspaceId: string
  role: 'admin' | 'member'
  timezone: string
  inviteRef: FirebaseFirestore.DocumentReference
}) {
  const batch = db.batch()

  // 1. Create workspace member doc
  const memberRef = db.collection('workspaces').doc(workspaceId).collection('members').doc(uid)
  batch.set(memberRef, {
    userId: uid,
    role,
    joinedAt: FieldValue.serverTimestamp()
  })

  // 2. Create flat membership record
  const flatMembershipRef = db.collection('memberships').doc(`${workspaceId}_${uid}`)
  batch.set(flatMembershipRef, {
    workspaceId,
    userId: uid,
    email: userEmail,
    role,
    timezone,
    emailEnabled: true,
    joinedAt: FieldValue.serverTimestamp()
  })

  // 3. Update user document
  const userRef = db.collection('users').doc(uid)
  batch.set(userRef, {
    workspaceIds: FieldValue.arrayUnion(workspaceId),
    activeWorkspaceId: workspaceId
  }, { merge: true })

  // 4. Delete invite
  batch.delete(inviteRef)

  await batch.commit()

  console.log('[invite/claim] Workspace membership created:', { uid, workspaceId, role })
}

/**
 * Claim a board-level invite
 */
async function claimBoardInvite({
  uid,
  userEmail,
  workspaceId,
  projectIds,
  role,
  timezone,
  inviteRef,
  invitedBy
}: {
  uid: string
  userEmail: string
  workspaceId: string
  projectIds: string[]
  role: 'admin' | 'member'
  timezone: string
  inviteRef: FirebaseFirestore.DocumentReference
  invitedBy: string | null
}): Promise<{ ok: boolean; code?: string; error?: string }> {
  // Verify all projects exist
  for (const projectId of projectIds) {
    const projectRef = db.collection('workspaces').doc(workspaceId).collection('projects').doc(projectId)
    const projectDoc = await projectRef.get()
    if (!projectDoc.exists) {
      // Clean up invite since project no longer exists
      await inviteRef.delete().catch(() => {})
      return {
        ok: false,
        code: 'PROJECT_NOT_FOUND',
        error: 'One or more boards no longer exist'
      }
    }
  }

  const batch = db.batch()

  // 1. Create board member docs for each project
  for (const projectId of projectIds) {
    const boardMemberRef = db
      .collection('workspaces')
      .doc(workspaceId)
      .collection('projects')
      .doc(projectId)
      .collection('members')
      .doc(uid)

    batch.set(boardMemberRef, {
      userId: uid,
      role,
      invitedBy: invitedBy || null,
      joinedAt: FieldValue.serverTimestamp()
    })

    // Create flat board membership index
    const flatBoardMemberRef = db.collection('boardMemberships').doc(`${workspaceId}_${projectId}_${uid}`)
    batch.set(flatBoardMemberRef, {
      workspaceId,
      projectId,
      userId: uid,
      email: userEmail,
      role,
      timezone,
      joinedAt: FieldValue.serverTimestamp()
    })
  }

  // 2. Update user document with board-only access
  const userRef = db.collection('users').doc(uid)
  const boardAccessEntries = projectIds.map(projectId => ({
    workspaceId,
    projectId,
    role  // Include the role from the invite
  }))

  // We need to add each entry individually since arrayUnion doesn't work well with objects
  const userDoc = await userRef.get()
  const existingBoardAccess = userDoc.exists ? (userDoc.data()?.boardOnlyAccess || []) : []

  // Filter out any existing entries for these projects to avoid duplicates
  const filteredExisting = existingBoardAccess.filter(
    (entry: { workspaceId: string; projectId: string; role?: string }) =>
      !projectIds.includes(entry.projectId) || entry.workspaceId !== workspaceId
  )

  batch.set(userRef, {
    boardOnlyAccess: [...filteredExisting, ...boardAccessEntries],
    activeWorkspaceId: workspaceId,
    activeProjectId: projectIds[0]  // Use first project as active
  }, { merge: true })

  // 3. Delete invite
  batch.delete(inviteRef)

  await batch.commit()

  console.log('[invite/claim] Board membership created:', {
    uid,
    workspaceId,
    projectIds,
    role
  })

  return { ok: true }
}
