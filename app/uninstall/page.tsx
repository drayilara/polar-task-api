import { formatUninstallMessage } from '@/lib/slack'
import UninstallFeedbackForm from './UninstallFeedbackForm'

type SearchParams = {
  uid?: string
  email?: string
  name?: string
  wsId?: string
  wsName?: string
  role?: string
}

export default async function UninstallPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams

  // Extract user data from URL params
  const userData = {
    uid: params.uid || null,
    email: params.email || null,
    name: params.name || null,
    workspaceId: params.wsId || null,
    workspaceName: params.wsName || null,
    role: params.role || null,
  }

  // Send to Slack (fire-and-forget) - uses SLACK_SUPPORT_URL
  const webhookUrl = process.env.SLACK_SUPPORT_URL
  if (webhookUrl) {
    try {
      const slackMessage = formatUninstallMessage(userData)
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(slackMessage),
      })
      console.log('[uninstall] Slack notification sent for user:', userData.email || userData.uid || 'anonymous')
    } catch (error) {
      console.error('[uninstall] Failed to send Slack notification:', error)
    }
  } else {
    console.warn('[uninstall] SLACK_SUPPORT_URL not configured')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">Sorry to see you go!</h1>
          <p className="text-slate-600">
            Thanks for trying PolarTask. We'd love to hear your feedback to help us improve.
          </p>
        </div>

        <UninstallFeedbackForm userData={userData} />

        <div className="mt-4 pt-4 border-t border-slate-100 text-center">
          <a
            href="https://polartask.cc"
            className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            Return to PolarTask
          </a>
        </div>
      </div>
    </div>
  )
}
