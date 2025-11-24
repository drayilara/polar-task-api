'use client'

import { useSearchParams } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'

type Member = {
  uid: string
  displayName: string
  photoURL: string | null
  email: string | null
}

type WorkspaceInfo = {
  workspace: {
    id: string
    name: string
  }
  members: Member[]
  memberCount: number
  totalPrice: number
}

function UpgradeContent() {
  const searchParams = useSearchParams()
  const workspaceId = searchParams.get('workspaceId')
  const userId = searchParams.get('userId')
  const email = searchParams.get('email')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [workspaceInfo, setWorkspaceInfo] = useState<WorkspaceInfo | null>(null)
  const [loadingInfo, setLoadingInfo] = useState(true)

  // Fetch workspace info
  useEffect(() => {
    if (!workspaceId) {
      setLoadingInfo(false)
      return
    }

    const fetchWorkspaceInfo = async () => {
      try {
        const response = await fetch(`/api/billing/workspace-info?workspaceId=${workspaceId}`)
        const data = await response.json()

        if (response.ok) {
          setWorkspaceInfo(data)
        } else {
          console.error('Failed to fetch workspace info:', data.error)
        }
      } catch (err) {
        console.error('Error fetching workspace info:', err)
      } finally {
        setLoadingInfo(false)
      }
    }

    fetchWorkspaceInfo()
  }, [workspaceId])

  useEffect(() => {
    if (!workspaceId) {
      setError('Missing workspace ID')
    }
    if (!userId) {
      setError('Missing user ID')
    }
    if (!email) {
      setError('Missing user email')
    }
  }, [workspaceId, userId, email])

  const handleUpgrade = async () => {
    if (!workspaceId || !userId || !email) {
      setError('Missing workspace ID, user ID, or email')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/billing/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workspaceId,
          userId,
          email
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session')
      }

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('No checkout URL returned')
      }
    } catch (err: any) {
      console.error('Upgrade error:', err)
      setError(err.message || 'Failed to start upgrade process')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-6 text-center">
          <div className="flex justify-center mb-3">
            <img
              src="/images/logo.png"
              alt="PolarTask"
              className="h-10 w-10"
            />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Upgrade to PolarTask Plus</h1>
          <p className="text-sm text-indigo-100">Unlock unlimited projects and team collaboration</p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Pricing */}
          <div className="text-center mb-6">
            {loadingInfo ? (
              <div className="flex items-center justify-center gap-3 py-3">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
                <span className="text-sm text-slate-600">Loading pricing...</span>
              </div>
            ) : workspaceInfo ? (
              <>
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-4xl font-bold text-slate-900">${workspaceInfo.totalPrice}</span>
                  <span className="text-base text-slate-600">/month</span>
                </div>

                {/* Member breakdown with avatars */}
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-sm text-slate-600">$9/mo ×</span>

                  {/* Avatar group */}
                  <div className="flex -space-x-1.5">
                    {workspaceInfo.members.map((member, index) => (
                      <div
                        key={member.uid}
                        className="relative inline-block h-6 w-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                        style={{ zIndex: workspaceInfo.members.length - index }}
                        title={member.displayName}
                      >
                        {member.photoURL ? (
                          <img
                            src={member.photoURL}
                            alt={member.displayName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center bg-indigo-100 text-indigo-600 text-[10px] font-semibold">
                            {member.displayName.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <span className="text-sm text-slate-600">
                    {workspaceInfo.memberCount} {workspaceInfo.memberCount === 1 ? 'member' : 'members'}
                  </span>
                </div>

                <p className="text-sm text-slate-500">Billed monthly • Cancel anytime</p>
              </>
            ) : (
              <>
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-4xl font-bold text-slate-900">$9</span>
                  <span className="text-base text-slate-600">per member/month</span>
                </div>
                <p className="text-sm text-slate-500">Billed monthly • Cancel anytime</p>
              </>
            )}
          </div>

          {/* Features */}
          <div className="space-y-2.5 mb-6">
            <div className="flex items-start gap-2.5">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Unlimited Projects</p>
                <p className="text-xs text-slate-600">Create as many projects as you need</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Unlimited Team Members</p>
                <p className="text-xs text-slate-600">Invite your entire team to collaborate</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Priority Support</p>
                <p className="text-xs text-slate-600">Get help when you need it</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">All Future Features</p>
                <p className="text-xs text-slate-600">Access to all upcoming updates and enhancements</p>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-xs text-red-800">{error}</p>
            </div>
          )}

          {/* CTA Button */}
          <button
            onClick={handleUpgrade}
            disabled={loading || !workspaceId || !email}
            className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium text-sm rounded-xl transition-all active:scale-[0.98] cursor-pointer"
          >
            {loading ? 'Redirecting to Stripe...' : 'Continue to Checkout'}
          </button>

          <p className="text-xs text-center text-slate-500 mt-3">
            Secure payment powered by Stripe
          </p>
        </div>
      </div>
    </div>
  )
}

export default function UpgradePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    }>
      <UpgradeContent />
    </Suspense>
  )
}
