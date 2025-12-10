/**
 * Firebase Cloud Functions for PolarTask
 *
 * These functions run server-side to ensure critical operations complete
 * even if client-side writes fail.
 */

import * as functions from 'firebase-functions/v1'
import * as admin from 'firebase-admin'
import { FieldValue } from 'firebase-admin/firestore'
import type { UserRecord } from 'firebase-functions/v1/auth'

// Initialize Firebase Admin
admin.initializeApp()
const db = admin.firestore()

/**
 * Cloud Function: onUserCreated
 *
 * Triggered when a new user is created in Firebase Auth.
 * Creates the COMPLETE user document in Firestore with all required fields.
 *
 * This is the AUTHORITATIVE source for user document creation.
 * The client waits for this function to complete using a real-time listener.
 */
export const onUserCreated = functions.auth.user().onCreate(async (user: UserRecord) => {
  const startTime = Date.now()
  const userRef = db.collection('users').doc(user.uid)

  console.log(`[onUserCreated] Processing new user: ${user.uid} (${user.email})`)

  try {
    // Create complete user doc with all required fields
    const userData = {
      uid: user.uid,
      email: user.email ?? null,
      displayName: user.displayName ?? null,
      photoURL: user.photoURL ?? null,
      // Default notification settings - same as what client used to set
      notifications: {
        email: {
          enabled: true,
          onAssignedToTask: true,
          onRemovedFromTask: true,
          onCreatedTaskCompleted: true,
          onAssignedTaskCompleted: false,
          onAssignedTaskUpdated: false
        }
      },
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
      // Mark as created by Cloud Function for debugging
      _createdBy: 'cloud_function'
    }

    await userRef.set(userData)

    console.log(`[onUserCreated] Successfully created user doc for ${user.uid}`)

    return {
      success: true,
      action: 'created',
      userId: user.uid,
      duration: Date.now() - startTime
    }
  } catch (error: any) {
    console.error(`[onUserCreated] Error creating user doc for ${user.uid}:`, error)

    // Don't throw - we don't want to trigger automatic retries for user creation
    // The client will handle recovery or the user will contact support
    return {
      success: false,
      action: 'error',
      error: error?.message || 'Unknown error',
      userId: user.uid,
      duration: Date.now() - startTime
    }
  }
})

/**
 * Cloud Function: onUserDeleted
 *
 * Triggered when a user is deleted from Firebase Auth.
 * Cleans up the user document and related data.
 */
export const onUserDeleted = functions.auth.user().onDelete(async (user: UserRecord) => {
  const startTime = Date.now()
  const userRef = db.collection('users').doc(user.uid)

  console.log(`[onUserDeleted] Processing deleted user: ${user.uid}`)

  try {
    // Delete user doc
    await userRef.delete()

    // Clean up flat memberships
    const membershipsQuery = db.collection('memberships').where('userId', '==', user.uid)
    const memberships = await membershipsQuery.get()

    const batch = db.batch()
    memberships.docs.forEach((doc) => {
      batch.delete(doc.ref)
    })
    await batch.commit()

    console.log(`[onUserDeleted] Successfully cleaned up user ${user.uid}`)

    return {
      success: true,
      action: 'deleted',
      userId: user.uid,
      membershipsDeleted: memberships.size,
      duration: Date.now() - startTime
    }
  } catch (error: any) {
    console.error(`[onUserDeleted] Error cleaning up user ${user.uid}:`, error)

    return {
      success: false,
      action: 'error',
      error: error?.message || 'Unknown error',
      userId: user.uid,
      duration: Date.now() - startTime
    }
  }
})
