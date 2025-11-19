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
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-indigo-400/30 via-purple-400/20 to-transparent rounded-full blur-3xl animate-gradient-shift-1" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-violet-400/30 via-indigo-400/20 to-transparent rounded-full blur-3xl animate-gradient-shift-2" />
        <div className="absolute bottom-0 left-1/3 w-[550px] h-[550px] bg-gradient-to-tr from-purple-400/30 via-violet-400/20 to-transparent rounded-full blur-3xl animate-gradient-shift-3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full relative z-10">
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
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                You dont need a huge CRM.
              </span>{' '}
              Run your emails, projects and team inside Gmail.
            </h1>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-6 text-slate-600 text-lg sm:text-xl leading-relaxed mx-auto max-w-2xl">
              PolarTask is a <strong className="font-semibold">lightweight email and project management tool</strong> built right into Gmail.{' '}
              <span className="italic bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                For small creative and service teams
              </span>
              . Personalised support by the founder, Sodiq{' '}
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
