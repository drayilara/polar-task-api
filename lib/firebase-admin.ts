// lib/firebase-admin.ts
import * as admin from 'firebase-admin'

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  console.log('[Firebase Admin] Initializing...')

  // Check for required environment variables
  if (!process.env.FIREBASE_PROJECT_ID) {
    throw new Error('[Firebase Admin] Missing FIREBASE_PROJECT_ID environment variable')
  }
  if (!process.env.FIREBASE_CLIENT_EMAIL) {
    throw new Error('[Firebase Admin] Missing FIREBASE_CLIENT_EMAIL environment variable')
  }
  if (!process.env.FIREBASE_PRIVATE_KEY) {
    throw new Error('[Firebase Admin] Missing FIREBASE_PRIVATE_KEY environment variable')
  }

  try {
    const app = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        // Replace \n with actual newlines in private key
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      }),
    })
    console.log('[Firebase Admin] ✅ Initialized successfully with project:', process.env.FIREBASE_PROJECT_ID)
  } catch (error) {
    console.error('[Firebase Admin] ❌ Initialization error:', error)
    throw error
  }
} else {
  console.log('[Firebase Admin] Already initialized with project:', admin.apps[0]?.options?.projectId)
}

export { admin }
export const auth = admin.auth()
export const db = admin.firestore()
export const FieldValue = admin.firestore.FieldValue
