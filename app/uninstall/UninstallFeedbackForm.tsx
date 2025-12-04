'use client'

import { useState } from 'react'

type UserData = {
  uid: string | null
  email: string | null
  name: string | null
  workspaceId: string | null
  workspaceName: string | null
  role: string | null
}

export default function UninstallFeedbackForm({ userData }: { userData: UserData }) {
  const [feedback, setFeedback] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!feedback.trim()) return

    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/uninstall-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feedback: feedback.trim(),
          userData,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit feedback')
      }

      setIsSubmitted(true)
    } catch (err) {
      setError('Failed to submit feedback. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-emerald-100 flex items-center justify-center">
          <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-slate-700 font-medium mb-1">Thank you for your feedback!</p>
        <p className="text-slate-500 text-sm">We appreciate you taking the time to help us improve.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="text-left">
      <label htmlFor="feedback" className="block text-sm font-medium text-slate-700 mb-2">
        What made you uninstall? (optional)
      </label>
      <textarea
        id="feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Missing features, bugs, didn't meet expectations..."
        rows={3}
        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none mb-3"
      />

      {error && (
        <p className="text-rose-600 text-sm mb-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || !feedback.trim()}
        className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all"
      >
        {isSubmitting ? 'Sending...' : 'Share Feedback'}
      </button>
    </form>
  )
}
