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
                    Last year, I was juggling three tools just to stay organized — Notion for docs, Asana for tasks, and Gmail for everything else.
                  </p>
                  <p>
                    Switching tabs, losing context, and missing updates became part of the job.
                  </p>
                  <p>
                    Most "team" tools only made it worse — endless dashboards, bloated integrations, and <strong className="text-slate-900">$25 per seat</strong> just to assign a task.
                  </p>
                  <p>
                    I wanted something simpler. Something that <strong className="text-slate-900">lived where my team already worked: inside Gmail.</strong>
                  </p>
                  <p>
                    So I built PolarTask — a <strong className="text-slate-900">lightweight way for small teams to manage projects without leaving their inbox.</strong> It keeps us aligned, fast, and focused — no extra tabs, no mental clutter.
                  </p>
                  <p>
                    If that sounds familiar, I'd love for you to try it.
                  </p>
                </div>

                {/* CTA buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-start gap-4">
                  <PrimaryCTA
                    href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                    label="Add to Chrome"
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
