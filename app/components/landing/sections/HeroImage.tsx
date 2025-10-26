import Image from 'next/image';
import { Reveal } from '../shared/Reveal';

export function HeroImage() {
  return (
    <section className="relative bg-slate-50 py-12 md:py-20 overflow-hidden">
      {/* Gradient background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-200/40 to-purple-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-violet-200/40 to-indigo-200/40 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <Reveal>
          {/* Layered shadow container */}
          <div className="relative">
            {/* Shadow layers - hidden on mobile, visible on md+ screens */}
            <div className="hidden md:block absolute -inset-4 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 blur-xl opacity-50 transform translate-y-2" />
            <div className="hidden md:block absolute -inset-6 rounded-2xl bg-gradient-to-br from-indigo-200 to-violet-200 blur-2xl opacity-30 transform translate-y-4" />
            <div className="hidden md:block absolute -inset-8 rounded-2xl bg-gradient-to-br from-purple-200 to-indigo-300 blur-3xl opacity-20 transform translate-y-6" />

            {/* Main image container - lighter shadow on mobile, enhanced on desktop */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/60 md:border-white/60 shadow-lg md:shadow-[0_8px_30px_rgb(0,0,0,0.12),0_20px_50px_rgb(79,70,229,0.15)] bg-white">
              <Image
                src="/images/hero-image.png"
                alt="PolarTask in action"
                width={1920}
                height={1080}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
