import Image from 'next/image';
import { Reveal } from '../shared/Reveal';

export function HeroImage() {
  return (
    <section className="relative bg-slate-50 py-12 md:py-24 lg:py-32">
      {/* Gradient background orbs - hidden on mobile for cleaner look */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-200/40 to-purple-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-violet-200/40 to-indigo-200/40 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <Reveal>
          {/* Shadow container with breathing room */}
          <div className="relative flex items-center justify-center py-6 md:py-12">
            {/* Gradient Glow Background - behind everything, reduced on mobile */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[90%] h-[90%] bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-indigo-600/20 rounded-2xl blur-3xl opacity-40 md:opacity-60" />
            </div>

            {/* Main image container */}
            <div className="relative w-full max-w-4xl md:max-w-5xl lg:max-w-6xl group">
              <div className="relative rounded-xl md:rounded-2xl border border-slate-200 bg-white shadow-[0_15px_30px_rgba(0,0,0,0.12)] md:shadow-[0_30px_60px_rgba(0,0,0,0.15)] lg:shadow-[0_40px_80px_rgba(0,0,0,0.18)] overflow-hidden p-3 sm:p-4 md:p-6 group-hover:shadow-[0_50px_100px_rgba(79,70,229,0.25)] group-hover:-translate-y-2 transition-all duration-[220ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]">
                <Image
                  src="/images/hero-image.png"
                  alt="PolarTask in action"
                  width={1920}
                  height={1080}
                  className="w-full h-auto rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
