import { NextRequest } from 'next/server'

export interface AdminAuthResult {
  authorized: boolean
  error?: string
}

/**
 * Verifies admin service key from request headers
 * Expects "x-service-key" header with valid admin key
 */
export async function verifyAdminServiceKey(
  request: NextRequest
): Promise<AdminAuthResult> {
  try {
    const serviceKey = request.headers.get('x-service-key')

    if (!serviceKey) {
      return {
        authorized: false,
        error: 'Missing service key',
      }
    }

    const expectedKey = process.env.ADMIN_SERVICE_KEY

    if (!expectedKey) {
      console.error('[admin-middleware] ADMIN_SERVICE_KEY not configured')
      return {
        authorized: false,
        error: 'Service key not configured',
      }
    }

    if (serviceKey !== expectedKey) {
      return {
        authorized: false,
        error: 'Invalid service key',
      }
    }

    return { authorized: true }
  } catch (error: any) {
    console.error('[admin-middleware] Error verifying service key:', error)
    return {
      authorized: false,
      error: error.message || 'Authentication failed',
    }
  }
}
