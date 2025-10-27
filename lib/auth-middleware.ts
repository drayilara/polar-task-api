// lib/auth-middleware.ts
import { NextRequest } from 'next/server'
import { auth } from './firebase-admin'

export type AuthResult = {
  authenticated: true
  uid: string
  email: string | null
  emailVerified: boolean
} | {
  authenticated: false
  error: string
}

/**
 * Verify Firebase ID token from Authorization header
 *
 * Usage in route handlers:
 * ```typescript
 * const authResult = await verifyAuthToken(request)
 * if (!authResult.authenticated) {
 *   return NextResponse.json({ error: authResult.error }, { status: 401 })
 * }
 * // Use authResult.uid and authResult.email
 * ```
 */
export async function verifyAuthToken(request: NextRequest): Promise<AuthResult> {
  try {
    // Extract Authorization header
    const authHeader = request.headers.get('authorization')

    if (!authHeader) {
      return {
        authenticated: false,
        error: 'Missing Authorization header'
      }
    }

    // Check Bearer format
    if (!authHeader.startsWith('Bearer ')) {
      return {
        authenticated: false,
        error: 'Invalid Authorization format. Expected: Bearer <token>'
      }
    }

    // Extract token
    const idToken = authHeader.substring(7) // Remove 'Bearer ' prefix

    if (!idToken || idToken.trim() === '') {
      return {
        authenticated: false,
        error: 'Empty token provided'
      }
    }

    // Verify token with Firebase Admin SDK
    const decodedToken = await auth.verifyIdToken(idToken)

    console.log('[Auth] Token verified successfully:', {
      uid: decodedToken.uid,
      email: decodedToken.email
    })

    return {
      authenticated: true,
      uid: decodedToken.uid,
      email: decodedToken.email || null,
      emailVerified: decodedToken.email_verified || false
    }
  } catch (error: any) {
    console.error('[Auth] Token verification failed:', error?.message || error)

    // Provide specific error messages
    if (error.code === 'auth/id-token-expired') {
      return {
        authenticated: false,
        error: 'Token expired. Please sign in again.'
      }
    }

    if (error.code === 'auth/argument-error') {
      return {
        authenticated: false,
        error: 'Invalid token format'
      }
    }

    return {
      authenticated: false,
      error: 'Invalid or expired token'
    }
  }
}
