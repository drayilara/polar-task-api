import { Reveal } from '../shared/Reveal';

export function SocialProof() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Reveal>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-6 shadow-sm">
          <p className="text-indigo-900 font-semibold text-lg">
            Trusted by teams managing thousands of tasks
          </p>
          <a
            href="mailto:sodiq@polartask.cc"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white px-5 py-2.5 font-medium shadow-md hover:bg-indigo-500 active:scale-[0.98] transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span>Get in touch</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
