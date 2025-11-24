import { NextRequest, NextResponse } from 'next/server'
import { db as adminDb } from '@/lib/firebase-admin'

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

    // Get workspace data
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

    // Get members
    const membersSnapshot = await adminDb
      .collection(`workspaces/${workspaceId}/members`)
      .get()

    const members = await Promise.all(
      membersSnapshot.docs.map(async (memberDoc) => {
        const memberData = memberDoc.data()
        // Fetch user data for display name and photo
        const userSnap = await adminDb
          .collection('users')
          .doc(memberDoc.id)
          .get()

        const userData = userSnap.data()

        return {
          uid: memberDoc.id,
          displayName: userData?.displayName || userData?.email || 'Unknown',
          photoURL: userData?.customPhotoURL || userData?.photoURL || null,
          email: userData?.email || null
        }
      })
    )

    const workspaceData = workspaceSnap.data()

    return NextResponse.json({
      workspace: {
        id: workspaceSnap.id,
        name: workspaceData?.name || 'Untitled Workspace'
      },
      members,
      memberCount: members.length,
      totalPrice: members.length * 9
    })
  } catch (error: any) {
    console.error('[WorkspaceInfo] Error:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to fetch workspace info' },
      { status: 500 }
    )
  }
}
