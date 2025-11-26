'use client'

import { useSearchParams } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'

interface WorkspaceData {
  id: string
  name: string
  plan: 'trial' | 'plus' | 'expired'
  trialEndsAt: string | null
  stripe: {
    customerId: string
    subscriptionId: string
    priceId: string
    status: string
    currentPeriodEnd: string | null
  } | null
  memberCount?: number
}

function ManageBillingContent() {
  const searchParams = useSearchParams()
  const workspaceId = searchParams.get('workspaceId')
  const [loading, setLoading] = useState(false)
  const [loadingPortal, setLoadingPortal] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [workspace, setWorkspace] = useState<WorkspaceData | null>(null)

  useEffect(() => {
    if (!workspaceId) {
      setError('Missing workspace ID')
      return
    }

    // Fetch workspace data
    const fetchWorkspace = async () => {
      setLoading(true)
      try {
        const response = await fetch(`/api/billing/workspace-details?workspaceId=${workspaceId}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch workspace details')
        }

        setWorkspace(data.workspace)
      } catch (err: any) {
        setError(err.message || 'Failed to load workspace details')
      } finally {
        setLoading(false)
      }
    }

    fetchWorkspace()
  }, [workspaceId])

  const handleManageBilling = async () => {
    if (!workspaceId || !workspace?.stripe?.customerId) {
      setError('Unable to access billing portal')
      return
    }

    setLoadingPortal(true)
    setError(null)

    try {
      const response = await fetch('/api/billing/create-portal-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workspaceId })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create portal session')
      }

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('No portal URL returned')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to open billing portal')
      setLoadingPortal(false)
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getDaysRemaining = (endDate: string | null) => {
    if (!endDate) return 0
    const end = new Date(endDate)
    const now = new Date()
    const diffTime = end.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading subscription details...</p>
        </div>
      </div>
    )
  }

  if (error && !workspace) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">Error</h2>
          <p className="text-gray-600 text-center">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing & Subscription</h1>
            <p className="text-gray-600">Manage your workspace subscription and billing details</p>
          </div>

          {workspace && (
            <>
              {/* Workspace Info */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Workspace Details</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Workspace Name</span>
                    <span className="font-semibold text-gray-900">{workspace.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current Plan</span>
                    <span className={`font-semibold capitalize ${
                      workspace.plan === 'plus' ? 'text-indigo-600' :
                      workspace.plan === 'trial' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {workspace.plan === 'plus' ? 'Plus' :
                       workspace.plan === 'trial' ? 'Trial' :
                       'Expired'}
                    </span>
                  </div>
                  {workspace.memberCount !== undefined && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Team Members</span>
                      <span className="font-semibold text-gray-900">{workspace.memberCount}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Subscription Details */}
              {workspace.plan === 'trial' && (
                <div className="mb-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Trial Information</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Trial Ends</span>
                      <span className="font-semibold text-gray-900">{formatDate(workspace.trialEndsAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Days Remaining</span>
                      <span className="font-semibold text-yellow-700">
                        {getDaysRemaining(workspace.trialEndsAt)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-yellow-100 rounded">
                    <p className="text-sm text-yellow-800">
                      Your workspace will be in read-only mode when the trial expires.
                      Upgrade to Plus to keep full access with unlimited projects and team members.
                    </p>
                  </div>
                </div>
              )}

              {workspace.plan === 'plus' && workspace.stripe && (
                <div className="mb-8 p-6 bg-indigo-50 border border-indigo-200 rounded-lg">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Plus Subscription</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status</span>
                      <span className={`font-semibold capitalize ${
                        workspace.stripe.status === 'active' ? 'text-green-600' :
                        workspace.stripe.status === 'trialing' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {workspace.stripe.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Billing Amount</span>
                      <span className="font-semibold text-gray-900">
                        ${workspace.memberCount ? workspace.memberCount * 9 : 9}/month
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {workspace.plan === 'expired' && (
                <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-lg">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Trial Expired</h2>
                  <div className="space-y-3">
                    <p className="text-gray-600">
                      Your trial has expired. Your workspace is currently in read-only mode.
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      <li>You can view existing tasks and projects</li>
                      <li>Creating or editing tasks is disabled</li>
                      <li>Inviting new members is disabled</li>
                    </ul>
                    <div className="mt-4 p-4 bg-indigo-50 rounded">
                      <p className="text-sm text-indigo-800">
                        Upgrade to Plus to unlock full access at $9/member per month.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600">{error}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                {workspace.plan === 'plus' && workspace.stripe?.customerId && (
                  <button
                    onClick={handleManageBilling}
                    disabled={loadingPortal}
                    className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    {loadingPortal ? 'Opening Stripe Portal...' : 'Manage in Stripe'}
                  </button>
                )}

                {(workspace.plan === 'trial' || workspace.plan === 'expired') && (
                  <a
                    href={`/billing/upgrade?workspaceId=${workspaceId}`}
                    className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-indigo-700 cursor-pointer transition-colors text-center"
                  >
                    Upgrade to Plus
                  </a>
                )}

                <button
                  onClick={() => window.close()}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Questions about billing? Contact support at support@polartask.com</p>
        </div>
      </div>
    </div>
  )
}

export default function ManageBillingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <ManageBillingContent />
    </Suspense>
  )
}