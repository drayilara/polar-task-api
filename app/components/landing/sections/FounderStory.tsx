import Image from 'next/image';
import { Reveal } from '../shared/Reveal';
import { PrimaryCTA } from '../shared/PrimaryCTA';
import { CornerDecoration } from '../shared/CornerDecoration';
import { CalModal } from '../shared/CalModal';

export function FounderStory() {
  return (
    <section id="founder-story" className="relative bg-slate-50 py-12 md:py-20">
      {/* Horizontal separation lines that extend full width */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{
        background: 'linear-gradient(to right, transparent 0%, rgba(100, 116, 139, 0.25) 5%, rgba(100, 116, 139, 0.25) 95%, transparent 100%)'
      }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{
        background: 'linear-gradient(to right, transparent 0%, rgba(100, 116, 139, 0.25) 5%, rgba(100, 116, 139, 0.25) 95%, transparent 100%)'
      }} />

      {/* Vertical lines extending full height with fade at both ends */}
      <div className="absolute top-0 bottom-0 left-8 md:left-16 lg:left-24 w-px" style={{
        background: 'linear-gradient(to bottom, transparent 0%, rgba(100, 116, 139, 0.25) 5%, rgba(100, 116, 139, 0.25) 95%, transparent 100%)'
      }} />
      <div className="absolute top-0 bottom-0 right-8 md:right-16 lg:right-24 w-px" style={{
        background: 'linear-gradient(to bottom, transparent 0%, rgba(100, 116, 139, 0.25) 5%, rgba(100, 116, 139, 0.25) 95%, transparent 100%)'
      }} />

      {/* Corner decorations at intersection points */}
      <CornerDecoration position="top-left" />
      <CornerDecoration position="bottom-right" />

      <div className="max-w-7xl mx-auto px-12 md:px-20 lg:px-32">
        <Reveal>
          {/* Content container that stays within the vertical lines */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Story Content */}
              <div className="flex-1 text-left order-2 md:order-1">
                <div className="border-t-4 border-indigo-600 pt-4 mb-5 inline-block">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                    The Story Behind PolarTask
                  </h2>
                </div>

                <div className="text-slate-600 text-lg leading-[1.8] space-y-4">
                  <p>
                    Last year, I was running a small service team and watching the same mess unfold every day:
                    <strong className="text-slate-900"> client emails everywhere, follow-ups slipping through the cracks, tasks trapped inside long threads,</strong> and our "project tools" sitting untouched because nobody had the time to maintain them.
                  </p>
                  <p>
                    We tried the usual stack — fancy dashboards, separate task apps, endless integrations — but it all slowed us down. Context switching killed our focus, and every new tool became one more thing to babysit.
                  </p>
                  <p>
                    Meanwhile, <strong className="text-slate-900">the real work was happening where every client conversation started: Gmail.</strong>
                  </p>
                  <p>
                    So I built PolarTask — a lightweight way for creative and service teams to turn client emails into organised work, without ever leaving the inbox.
                  </p>
                  <p>
                    <strong className="text-slate-900">No extra tabs. No bloated workflows. No $25 per seat.</strong>
                  </p>
                  <p>
                    Just clarity, follow-ups, and shared project structure inside the place you already live.
                  </p>
                  <p>
                    If your team spends half its life inside Gmail trying to make sense of client work, this will feel like a breath of fresh air.
                  </p>
                </div>

                {/* CTA buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-start gap-4">
                  <PrimaryCTA
                    href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                    label="Start for free"
                    size="md"
                    useConversionFlow={true}
                  />
                  <button
                    data-cal-link="sodiq-ayilara-vlppxg/30min"
                    data-cal-config='{"layout":"month_view"}'
                    className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-500 transition-colors duration-d1 py-2 cursor-pointer"
                  >
                    <span>Book a quick chat with me</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Founder Image with ring and name */}
              <div className="flex-shrink-0 order-1 md:order-2">
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full opacity-75"></div>
                    <Image
                      src="/images/founder-image-no-color.png"
                      alt="Sodiq - Founder of PolarTask"
                      width={200}
                      height={200}
                      className="relative w-32 h-32 md:w-48 md:h-48 rounded-full object-cover shadow-elev-3"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-slate-900 font-semibold text-lg">Sodiq</p>
                    <p className="text-slate-600 text-sm">Founder</p>
                    <a
                      href="https://www.linkedin.com/in/sodiq-ayilara-76b25b156"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 text-indigo-600 hover:text-indigo-500 text-sm font-medium transition-colors duration-d1"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Cal.com Modal Integration */}
      <CalModal />
    </section>
  );
}
