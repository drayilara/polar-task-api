'use client'

import { useEffect, useState, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { signInWithGoogle, signOutUser, getIdToken, auth, User } from '@/lib/firebase-client'
import { onAuthStateChanged } from 'firebase/auth'
import { Logo } from '@/app/components/landing/shared/Logo'

type InviteState =
  | { status: 'loading' }
  | { status: 'error'; code: string; message: string; inviterEmail?: string }
  | { status: 'ready'; invite: InviteDetails }
  | { status: 'claiming' }
  | { status: 'success'; workspaceId: string; inviteType: string; email: string }
  | { status: 'email_mismatch'; expectedEmail: string; actualEmail: string }

type InviteDetails = {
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

// Main page wrapper with Suspense for useSearchParams
export default function InvitePage() {
  return (
    <Suspense fallback={<InvitePageSkeleton />}>
      <InvitePageContent />
    </Suspense>
  )
}

// Skeleton loader for Suspense fallback
function InvitePageSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600" />
            <div className="w-24 h-6 bg-slate-200 rounded animate-pulse" />
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full border-4 border-slate-200 border-t-indigo-600 animate-spin" />
          <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  )
}

// Actual page content that uses useSearchParams
function InvitePageContent() {
  const searchParams = useSearchParams()
  const inviteId = searchParams.get('inviteId')

  const [state, setState] = useState<InviteState>({ status: 'loading' })
  const [user, setUser] = useState<User | null>(null)
  const [signingIn, setSigningIn] = useState(false)

  // Listen to auth state
  useEffect(() => {
    if (!auth) return
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
    })
    return () => unsubscribe()
  }, [])

  // Fetch invite details
  useEffect(() => {
    if (!inviteId) {
      setState({
        status: 'error',
        code: 'MISSING_INVITE_ID',
        message: 'No invite ID provided in the URL.'
      })
      return
    }

    fetchInviteDetails(inviteId)
  }, [inviteId])

  const fetchInviteDetails = async (id: string) => {
    try {
      const response = await fetch(`/api/invite/${id}`)
      const data = await response.json()

      if (!data.ok) {
        setState({
          status: 'error',
          code: data.code || 'UNKNOWN',
          message: data.error || 'Failed to load invite',
          inviterEmail: data.inviterEmail
        })
        return
      }

      setState({ status: 'ready', invite: data })
    } catch (error) {
      setState({
        status: 'error',
        code: 'NETWORK_ERROR',
        message: 'Failed to load invite details. Please try again.'
      })
    }
  }

  const handleSignIn = async () => {
    setSigningIn(true)
    try {
      await signInWithGoogle()
      // Auth state listener will update user, then we can claim
    } catch (error: any) {
      console.error('Sign in error:', error)
      setSigningIn(false)
    }
  }

  const handleSignOut = async () => {
    await signOutUser()
    // Reset to ready state if we have invite details
    if (state.status === 'email_mismatch') {
      setState({ status: 'loading' })
      if (inviteId) fetchInviteDetails(inviteId)
    }
  }

  // Claim invite when user signs in
  const claimInvite = useCallback(async () => {
    if (!user || !inviteId) return
    if (state.status !== 'ready') return

    setState({ status: 'claiming' })

    try {
      const token = await getIdToken()
      if (!token) {
        setState({
          status: 'error',
          code: 'NO_TOKEN',
          message: 'Failed to get authentication token. Please try again.'
        })
        return
      }

      const response = await fetch('/api/invite/claim', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ inviteId })
      })

      const data = await response.json()

      if (!data.ok) {
        if (data.code === 'EMAIL_MISMATCH') {
          setState({
            status: 'email_mismatch',
            expectedEmail: data.expectedEmail,
            actualEmail: data.actualEmail
          })
          return
        }

        setState({
          status: 'error',
          code: data.code || 'CLAIM_FAILED',
          message: data.error || 'Failed to join. Please try again.'
        })
        return
      }

      setState({
        status: 'success',
        workspaceId: data.workspaceId,
        inviteType: data.inviteType,
        email: data.email
      })

    } catch (error) {
      setState({
        status: 'error',
        code: 'NETWORK_ERROR',
        message: 'Failed to join. Please check your connection and try again.'
      })
    }
  }, [user, inviteId, state.status])

  // Auto-claim when user signs in
  useEffect(() => {
    if (user && state.status === 'ready') {
      claimInvite()
    }
  }, [user, state.status, claimInvite])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <a href="https://polartask.cc">
            <Logo size={80} />
          </a>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {state.status === 'loading' && <LoadingState />}
          {state.status === 'error' && <ErrorState {...state} />}
          {state.status === 'ready' && (
            <ReadyState
              invite={state.invite}
              user={user}
              signingIn={signingIn}
              onSignIn={handleSignIn}
            />
          )}
          {state.status === 'claiming' && <ClaimingState />}
          {state.status === 'success' && <SuccessState inviteType={state.inviteType} email={state.email} />}
          {state.status === 'email_mismatch' && (
            <EmailMismatchState
              expectedEmail={state.expectedEmail}
              actualEmail={state.actualEmail}
              onSignOut={handleSignOut}
            />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-slate-500 mt-6">
          <a href="https://polartask.cc/privacy" className="hover:text-indigo-600 transition-colors">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}

// Loading state component
function LoadingState() {
  return (
    <div className="p-8 text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full border-4 border-slate-200 border-t-indigo-600 animate-spin" />
      <p className="text-slate-600">Loading invite details...</p>
    </div>
  )
}

// Error state component
function ErrorState({ code, message, inviterEmail }: { code: string; message: string; inviterEmail?: string }) {
  const getIcon = () => {
    if (code === 'INVITE_EXPIRED') {
      return (
        <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
    return (
      <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  }

  return (
    <div className="p-8 text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
        {getIcon()}
      </div>
      <h2 className="text-xl font-semibold text-slate-900 mb-2">
        {code === 'INVITE_EXPIRED' ? 'Invite Expired' : 'Unable to Load Invite'}
      </h2>
      <p className="text-slate-600 mb-6">{message}</p>
      {inviterEmail && (
        <a
          href={`mailto:${inviterEmail}?subject=New PolarTask invite request`}
          className="inline-block py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all"
        >
          Contact {inviterEmail}
        </a>
      )}
      <a
        href="https://polartask.cc"
        className="block mt-4 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
      >
        Go to PolarTask
      </a>
    </div>
  )
}

// Ready state - show invite details and sign in button
function ReadyState({
  invite,
  user,
  signingIn,
  onSignIn
}: {
  invite: InviteDetails
  user: User | null
  signingIn: boolean
  onSignIn: () => void
}) {
  const isWorkspace = invite.inviteType === 'workspace'
  const title = isWorkspace
    ? invite.workspaceName || 'a workspace'
    : invite.projectNames?.join(', ') || 'a board'

  return (
    <>
      {/* Header */}
      <div className="px-8 py-6 bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-center">
        <h1 className="text-xl font-semibold mb-1">You&apos;re invited!</h1>
        <p className="text-indigo-100 text-sm">
          {invite.inviterName || invite.inviterEmail || 'Someone'} invited you to join
        </p>
      </div>

      {/* Body */}
      <div className="p-8">
        {/* Invite details */}
        <div className="mb-6 p-4 bg-slate-50 rounded-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isWorkspace ? 'bg-indigo-100' : 'bg-purple-100'}`}>
              {isWorkspace ? (
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                </svg>
              )}
            </div>
            <div>
              <p className="font-semibold text-slate-900">{title}</p>
              <p className="text-sm text-slate-500">
                {isWorkspace ? 'Workspace' : `Board in ${invite.workspaceName || 'workspace'}`}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Your role</span>
            <span className={`px-2 py-1 rounded-md font-medium ${invite.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-700'}`}>
              {invite.role === 'admin' ? 'Admin' : 'Member'}
            </span>
          </div>

          {!isWorkspace && invite.projectNames && invite.projectNames.length > 1 && (
            <div className="mt-3 pt-3 border-t border-slate-200">
              <p className="text-xs text-slate-500 mb-2">Boards you&apos;ll have access to:</p>
              <div className="flex flex-wrap gap-1">
                {invite.projectNames.map((name, i) => (
                  <span key={i} className="px-2 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-700">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Invited email notice */}
        <div className="mb-6 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
          <p className="text-xs font-medium text-indigo-600 mb-1">Invited email</p>
          <p className="text-sm font-semibold text-slate-900">{invite.email}</p>
        </div>

        {/* Sign in button */}
        <button
          onClick={onSignIn}
          disabled={signingIn}
          className="w-full flex items-center justify-center gap-3 py-3 px-6 bg-white border-2 border-slate-200 hover:border-slate-300 rounded-xl font-medium text-slate-700 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {signingIn ? (
            <>
              <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </>
          )}
        </button>
      </div>
    </>
  )
}

// Claiming state
function ClaimingState() {
  return (
    <div className="p-8 text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
      <h2 className="text-xl font-semibold text-slate-900 mb-2">Joining...</h2>
      <p className="text-slate-600">Setting up your access...</p>
    </div>
  )
}

// Success state
function SuccessState({ inviteType, email }: { inviteType: string; email: string }) {
  return (
    <div className="p-8 text-center">
      {/* Success checkmark */}
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center">
        <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-slate-900 mb-2">You&apos;re in!</h2>
      <p className="text-slate-600 mb-6">
        {inviteType === 'workspace'
          ? 'You now have access to the workspace.'
          : 'You now have access to the board.'}
      </p>

      {/* Next steps */}
      <div className="text-left mb-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Next steps</h3>
        <div className="space-y-3">
          {/* Step 1: Get the extension */}
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-sm font-semibold flex items-center justify-center">1</span>
            <div className="flex-1">
              <a
                href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-3.952 6.848a12.014 12.014 0 0 0 9.926-4.48A12.029 12.029 0 0 0 24 12a11.94 11.94 0 0 0-.373-2.963z" />
                </svg>
                Get the extension
              </a>
            </div>
          </div>

          {/* Step 2: Login with invite email */}
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-sm font-semibold flex items-center justify-center">2</span>
            <div className="flex-1">
              <p className="text-sm text-slate-600">Login with your invite email:</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">{email}</p>
            </div>
          </div>

          {/* Step 3: That's it */}
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-sm font-semibold flex items-center justify-center">3</span>
            <div className="flex-1">
              <p className="text-sm text-slate-600">That&apos;s it!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Email mismatch state
function EmailMismatchState({
  expectedEmail,
  actualEmail,
  onSignOut
}: {
  expectedEmail: string
  actualEmail: string
  onSignOut: () => void
}) {
  return (
    <div className="p-8 text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center">
        <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-slate-900 mb-2">Wrong Account</h2>
      <p className="text-slate-600 mb-4">
        This invite was sent to a different email address.
      </p>

      <div className="mb-6 p-4 bg-slate-50 rounded-xl text-left">
        <div className="mb-3">
          <p className="text-xs text-slate-500 mb-1">Invited email</p>
          <p className="font-semibold text-slate-900">{expectedEmail}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">You signed in as</p>
          <p className="font-semibold text-rose-600">{actualEmail}</p>
        </div>
      </div>

      <button
        onClick={onSignOut}
        className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all"
      >
        Sign out and try again
      </button>
    </div>
  )
}
