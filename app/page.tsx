export default function Home() {
  return (
    <div className="h-screen w-full overflow-hidden bg-slate-50 flex items-center justify-center relative">
      {/* Subtle gradient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-indigo-100/40 via-indigo-50/20 to-transparent blur-3xl"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-slate-900 tracking-tight mb-3">
            PolarTask
          </h1>
          <p className="text-lg text-slate-600">
            Task management for Gmail teams
          </p>
        </div>

        {/* Description */}
        <p className="text-slate-600 mb-10 max-w-md mx-auto leading-relaxed">
          Manage your tasks directly in Gmail. Organize work with kanban boards,
          smart filters, and real-time team collaboration.
        </p>

        {/* CTA Button */}
        <div className="mb-8">
          <a
            href="https://chrome.google.com/webstore"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-medium rounded-2xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all duration-180 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white"
            >
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Get PolarTask for Chrome
          </a>
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-center gap-6 text-sm">
          <a
            href="/privacy"
            className="text-slate-500 hover:text-indigo-600 transition-colors underline underline-offset-2"
          >
            Privacy Policy
          </a>
          <span className="text-slate-300">•</span>
          <a
            href="mailto:sodiq@polartask.cc"
            className="text-slate-500 hover:text-indigo-600 transition-colors underline underline-offset-2"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Bottom signature */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-xs text-slate-400">
          Built with precision for Gmail workflows
        </p>
      </div>
    </div>
  );
}
