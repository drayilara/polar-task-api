// lib/firebase-admin.ts
import * as admin from 'firebase-admin'

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        // Replace \n with actual newlines in private key
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    })
    console.log('[Firebase Admin] Initialized successfully')
  } catch (error) {
    console.error('[Firebase Admin] Initialization error:', error)
  }
} else {
  console.log('[Firebase Admin] Already initialized')
}

export { admin }
export const auth = admin.auth()
export const db = admin.firestore()
