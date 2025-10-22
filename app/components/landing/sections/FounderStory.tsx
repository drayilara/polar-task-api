import Image from 'next/image';
import { Reveal } from '../shared/Reveal';
import { PrimaryCTA } from '../shared/PrimaryCTA';

export function FounderStory() {
  return (
    <section id="founder-story" className="bg-slate-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
              {/* Founder Image with ring */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full opacity-75"></div>
                  <Image
                    src="/images/founder-image.jpg"
                    alt="Sodiq - Founder of PolarTask"
                    width={200}
                    height={200}
                    className="relative w-32 h-32 md:w-48 md:h-48 rounded-full object-cover shadow-elev-3"
                  />
                </div>
              </div>

              {/* Story Content */}
              <div className="flex-1 text-center md:text-left">
                <div className="border-t-4 border-indigo-600 pt-6 mb-6 inline-block">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                    Hello, It's Sodiq.
                  </h2>
                </div>

                <div className="text-slate-600 text-lg leading-[1.8] space-y-5">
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
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <p className="text-xl font-semibold text-indigo-600 leading-[1.6]">
                    If that sounds familiar, PolarTask was built for you.
                  </p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                  <PrimaryCTA
                    href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                    label="Add to Chrome"
                    size="md"
                  />
                  <a
                    href="mailto:sodiq@polartask.cc"
                    className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-500 transition-colors duration-d1 py-2"
                  >
                    <span>Get in touch</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
