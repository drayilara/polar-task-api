import Image from 'next/image';
import { Reveal } from '../shared/Reveal';
import { PrimaryCTA } from '../shared/PrimaryCTA';

const features = [
  {
    title: 'Visualize your workflow',
    description: 'Organize tasks in kanban boards with drag-and-drop simplicity. Get a bird\'s-eye view of your work without leaving Gmail.',
    image: '/images/kanban.png',
    imageAlt: 'PolarTask kanban board interface inside Gmail',
    primaryCta: { text: 'Try it now', href: process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore' },
    hasRealImage: true,
  },
  {
    title: 'Turn emails into tasks instantly',
    description: 'One click to capture any email as a task. Keep sender, subject, and full thread context attached automatically.',
    image: '/images/quick-capture.png',
    imageAlt: 'Quick capture: turning Gmail emails into PolarTask tasks',
    primaryCta: { text: 'Get started', href: process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore' },
    hasRealImage: true,
  },
  {
    title: 'Work together seamlessly',
    description: 'Invite team members, assign tasks to owners, and keep everyone on the same page. Team collaboration without leaving your inbox.',
    image: '/images/collab.png',
    imageAlt: 'Team collaboration: invite members and assign tasks in PolarTask',
    primaryCta: { text: 'Start collaborating', href: process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore' },
    hasRealImage: true,
  },
];

export function FeaturesShowcase() {
  return (
    <section className="py-12 md:py-16 lg:py-24">
      <Reveal>
        <div className="text-center mb-12 md:mb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Powerful features, right in your inbox
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
            Everything you need to manage tasks and collaborate with your team, without ever leaving Gmail
          </p>
        </div>
      </Reveal>

      <div className="space-y-16 md:space-y-24 lg:space-y-32">
        {features.map((feature, idx) => {
          // Alternate left/right, but force collaboration (idx 2) to right
          let contentPosition = idx % 2 === 0 ? 'left' : 'right';
          if (idx === 2) contentPosition = 'right'; // Collaboration on right

          return (
            <Reveal key={feature.title} delay={idx * 100}>
              <div className="relative lg:min-h-[600px] flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 lg:px-8">
                {feature.hasRealImage && feature.image ? (
                  <>
                    {/* Gradient Glow Background - hidden on mobile for cleaner look */}
                    <div className="absolute inset-0 hidden lg:flex items-center justify-center">
                      <div className="w-[75%] h-[80%] bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-indigo-600/20 rounded-2xl blur-3xl opacity-60" />
                    </div>

                    {/* Main Image Container - centered, large */}
                    <div className="relative w-full max-w-5xl lg:max-w-6xl group">
                      <div className="relative rounded-xl md:rounded-2xl border border-slate-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.1)] md:shadow-[0_20px_40px_rgba(0,0,0,0.12)] overflow-hidden p-3 sm:p-4 md:p-6 group-hover:shadow-[0_24px_48px_rgba(79,70,229,0.2)] group-hover:-translate-y-1 transition-all duration-[220ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]">
                        <Image
                          src={feature.image}
                          alt={feature.imageAlt}
                          width={1400}
                          height={900}
                          className="w-full h-auto rounded-lg"
                          priority={idx === 0}
                        />
                      </div>

                      {/* Floating Content Card - Desktop only */}
                      <div
                        className={`absolute top-8 ${
                          contentPosition === 'left' ? 'left-8' : 'right-8'
                        } max-w-sm hidden lg:block`}
                      >
                        <div className="backdrop-blur-xl bg-white/90 rounded-2xl border border-slate-200/50 shadow-[0_8px_24px_rgba(0,0,0,0.12)] p-6">
                          <h3 className="text-2xl font-bold tracking-tight mb-3">
                            {feature.title}
                          </h3>
                          <p className="text-slate-600 text-sm leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Content - natural flow below image */}
                    <div className="lg:hidden w-full mt-6 px-4">
                      <div className="backdrop-blur-xl bg-white/95 rounded-2xl border border-slate-200/50 shadow-[0_8px_24px_rgba(0,0,0,0.12)] p-6 max-w-lg mx-auto">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3">
                          {feature.title}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  // Placeholder for features without images yet
                  <div className="relative w-full max-w-5xl lg:max-w-6xl">
                    <div className="relative rounded-xl md:rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-[0_20px_40px_rgba(0,0,0,0.12)] aspect-[16/10] flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-white/80 text-xl font-medium mb-2">
                          Presentation Coming Soon
                        </div>
                        <div className="text-white/60 text-sm">
                          {feature.title}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* CTA Button - natural flow on mobile, positioned on desktop */}
                <div className="relative lg:absolute lg:bottom-[-80px] left-0 right-0 flex justify-center px-4 mt-6 lg:mt-0">
                  <PrimaryCTA
                    href={feature.primaryCta.href}
                    label={feature.primaryCta.text}
                    size="lg"
                    useConversionFlow={true}
                  />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
