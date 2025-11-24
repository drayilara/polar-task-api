'use client'

export default function BillingCancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden text-center p-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">Upgrade Cancelled</h1>
        <p className="text-slate-600 mb-6">
          No worries! You can upgrade to Plus anytime from your settings.
        </p>

        <div className="space-y-3">
          <button
            onClick={() => window.close()}
            className="w-full py-3 px-6 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-xl transition-all"
          >
            Close This Tab
          </button>

          <a
            href="https://mail.google.com/?polartask=true#polartask"
            className="block w-full py-3 px-6 border-2 border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-all"
          >
            Return to PolarTask
          </a>
        </div>
      </div>
    </div>
  )
}
