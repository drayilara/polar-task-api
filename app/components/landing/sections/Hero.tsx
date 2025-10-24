import Image from 'next/image';
import { Reveal } from '../shared/Reveal';
import { PrimaryCTA } from '../shared/PrimaryCTA';
import { SecondaryCTA } from '../shared/SecondaryCTA';
import { GmailIcon } from '../../icons/gmail';
import { CalendarIcon } from '../../icons/calendar';
import { DriveIcon } from '../../icons/drive';

export function Hero() {
  return (
    <section id="top" className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Integration icons above headline */}
          <Reveal delay={0}>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-12 flex items-center justify-center">
                <div className="scale-[0.65] origin-center">
                  <GmailIcon />
                </div>
              </div>
              <div className="w-12 h-12 flex items-center justify-center">
                <div className="scale-[0.65] origin-center">
                  <CalendarIcon />
                </div>
              </div>
              <div className="w-12 h-12 flex items-center justify-center">
                <div className="scale-[0.65] origin-center">
                  <DriveIcon />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-balance">
              Turn Gmail into your team's{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                workspace
              </span>
              .
            </h1>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-6 text-slate-600 text-lg sm:text-xl leading-relaxed mx-auto max-w-2xl">
              Manage tasks, projects, and follow-ups directly from your inbox — no more tab switching, no more chaos. With personalized support from the founder, Sodiq{' '}
              <a
                href="#founder-story"
                className="inline-block align-middle mx-1 focus-visible:outline-none transition-all duration-d1"
              >
                <span className="relative inline-block">
                  <span className="absolute -inset-0.5 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full opacity-75"></span>
                  <Image
                    src="/images/founder-image-no-color.png"
                    alt="Sodiq - Founder"
                    width={28}
                    height={28}
                    className="relative w-7 h-7 rounded-full object-cover"
                  />
                </span>
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={600}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <PrimaryCTA
                href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                label="Add to Chrome"
                size="lg"
                useConversionFlow={true}
              />
              <SecondaryCTA href="#video" label="Watch demo" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
