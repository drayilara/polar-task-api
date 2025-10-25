import Image from 'next/image';
import { Reveal } from '../shared/Reveal';
import { PrimaryCTA } from '../shared/PrimaryCTA';
import { CornerDecoration } from '../shared/CornerDecoration';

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
                    Hello, It's Sodiq.
                  </h2>
                </div>

                <div className="text-slate-600 text-lg leading-[1.8] space-y-4">
                  <p>
                    Last year, I was <strong className="text-slate-900">juggling three different tools</strong> just to stay organized — Notion for docs, Asana for tasks, and Gmail for everything else.
                  </p>
                  <p>
                    Switching tabs, losing context, and missing updates became a daily routine.
                  </p>
                  <p>
                    The worst part? Most "team" tools were <strong className="text-slate-900">overcomplicated and overpriced</strong> — endless dashboards, too many integrations, and <strong className="text-slate-900">$25 per seat</strong> just to assign a task.
                  </p>
                  <p>
                    I needed something simpler — something that <strong className="text-slate-900">lived where my team actually works: inside Gmail.</strong>
                  </p>
                  <p>
                    So I built PolarTask.
                  </p>
                  <p>
                    It started as a <strong className="text-slate-900">lightweight way for my small team to manage projects without leaving our inbox.</strong> Now it keeps us aligned, fast, and focused — <strong className="text-slate-900">no extra tabs, no mental overhead.</strong>
                  </p>
                  <p>
                    I'm sharing it because I know other teams are fighting the same battle every day.
                  </p>
                </div>

                {/* Highlighted closing CTA */}
                <div className="mt-6 pt-5 border-t border-slate-200">
                  <p className="text-xl font-semibold text-indigo-600 leading-[1.6]">
                    If that sounds familiar, PolarTask was built for you.
                  </p>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-start gap-4">
                  <PrimaryCTA
                    href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                    label="Add to Chrome"
                    size="md"
                    useConversionFlow={true}
                  />
                  <a
                    href="https://cal.com/sodiq-ayilara-vlppxg/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-500 transition-colors duration-d1 py-2"
                  >
                    <span>Book a meeting</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Founder Image with ring */}
              <div className="flex-shrink-0 order-1 md:order-2">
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
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
