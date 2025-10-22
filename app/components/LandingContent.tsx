'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { GmailIcon } from './icons/gmail';
import { CalendarIcon } from './icons/calendar';
import { DriveIcon } from './icons/drive';

// PolarTask Landing Page - Following DESIGN.md system
// Features: Sticky nav, hero with mock, video section, social proof, features, integrations, footer
// Design tokens: slate neutrals, indigo brand, 8pt grid, rounded-2xl cards, elevation system
// Motion: d1-d4 timing tokens, standard easing, scroll reveal animations

export function LandingContent() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Skip Navigation for Accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />
      <main id="main">
        <Hero />
        <VideoSection />
        <SocialProof />
        <FeaturesGrid />
        <Integrations />
        <FounderStory />
      </main>
      <Footer />
      <Styles />
    </div>
  );
}

/* ---------------- NAVBAR ---------------- */
function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center">
        <a href="#top" className="inline-flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded-lg">
          <Logo size={32} />
          <span className="font-semibold text-lg">PolarTask</span>
        </a>
        <div className="ml-auto">
          <PrimaryCTA
            href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
            label="Add to Chrome"
          />
        </div>
      </div>
    </header>
  );
}

function PrimaryCTA({ href = '#', label = 'Get Started', size = 'md' }: { href?: string; label?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white ${sizeClasses[size]} font-semibold shadow-lg hover:bg-indigo-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400`}
    >
      <span>{label}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </a>
  );
}

function SecondaryCTA({ href = '#', label = 'Learn more' }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:shadow-md active:scale-[0.98] transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
    >
      <span>{label}</span>
    </a>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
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
                    src="/images/founder-image.jpg"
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
              />
              <SecondaryCTA href="#video" label="Watch demo" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- VIDEO SECTION ---------------- */
function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section id="video" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
            See it in action
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-8">
            Watch how PolarTask transforms your Gmail into a powerful task management system
          </p>
          <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-elev-2 overflow-hidden">
            <div className="aspect-video bg-slate-100 relative group">
              {/* Video element */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover cursor-pointer"
                onClick={handleVideoClick}
                onEnded={() => setIsPlaying(false)}
                controls={isPlaying}
              >
                <source src="/demo-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Play button overlay - shows when video is not playing */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 transition-opacity">
                  <button
                    type="button"
                    onClick={handlePlayClick}
                    aria-label="Play demo video"
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400 shadow-xl"
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M8 5v14l11-7L8 5z" fill="white"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- SOCIAL PROOF ---------------- */
function SocialProof() {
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

/* ---------------- FEATURES GRID ---------------- */
function FeaturesGrid() {
  const features = [
    {
      title: 'Capture tasks instantly',
      desc: 'Turn emails into tasks with one click. Keep sender, subject, and thread context attached automatically.',
      icon: <CaptureIcon />,
    },
    {
      title: 'Stay organized in Gmail',
      desc: 'Kanban boards or list view, quick filters for Today and Overdue, keyboard-first and blazingly fast.',
      icon: <OrganizeIcon />,
    },
    {
      title: 'Team collaboration',
      desc: 'Assign owners, add comments and links, and keep everyone on the same page without leaving the inbox.',
      icon: <CollabIcon />,
    },
    {
      title: 'Workspaces & Projects',
      desc: 'Group work by team or client. Projects roll up into workspaces so focus scales with your company.',
      icon: <WorkspaceIcon />,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-4">
            Everything you need to stay on top of work
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12">
            Powerful features designed for modern teams who live in their inbox
          </p>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 60}>
                <div className="rounded-2xl border border-slate-200 bg-white shadow-elev-1 p-8 hover:shadow-elev-2 transition-shadow duration-[180ms]">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- INTEGRATIONS ---------------- */
function Integrations() {
  return (
    <section id="integrations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-4">
            Works with your tools
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12">
            Seamlessly integrates with the Google Workspace tools you already use
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <IntegrationCard
              icon={<GmailIcon />}
              title="Gmail"
              desc="Create and manage tasks directly from your Gmail inbox with full email context."
            />
            <IntegrationCard
              icon={<CalendarIcon />}
              title="Google Calendar"
              desc="Sync task deadlines with your calendar for better time management."
            />
            <IntegrationCard
              icon={<DriveIcon />}
              title="Google Drive"
              desc="Attach Drive files to tasks and keep all related documents in one place."
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- FOUNDER STORY ---------------- */
function FounderStory() {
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

function IntegrationCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-elev-1 p-6 text-center hover:shadow-elev-2 transition-shadow duration-[180ms]">
      <div className="flex items-center justify-center h-16 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo size={24} />
            <span className="text-sm text-slate-600">© 2025 PolarTask. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a
              href="/privacy"
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1"
            >
              Privacy Policy
            </a>
            <a
              href="mailto:sodiq@polartask.cc"
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- ICONS ---------------- */
function Logo({ size = 20 }: { size?: number }) {
  return (
    <Image
      src="/images/logo.png"
      alt="PolarTask Logo"
      width={size}
      height={size}
      className="object-contain"
    />
  );
}

function CaptureIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="captureIconTitle">
      <title id="captureIconTitle">Capture tasks icon</title>
      <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function OrganizeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="organizeIconTitle">
      <title id="organizeIconTitle">Organization icon</title>
      <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
      <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
      <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
      <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}

function CollabIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="collabIconTitle">
      <title id="collabIconTitle">Collaboration icon</title>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function WorkspaceIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="workspaceIconTitle">
      <title id="workspaceIconTitle">Workspace icon</title>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}


/* ---------------- SCROLL REVEAL ANIMATION ---------------- */
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal"
    >
      {children}
    </div>
  );
}

/* ---------------- GLOBAL STYLES ---------------- */
function Styles() {
  return (
    <style jsx global>{`
      /* Scroll reveal animation */
      .reveal {
        opacity: 0;
        transform: translateY(16px);
        transition:
          opacity 320ms cubic-bezier(0.2, 0.8, 0.2, 1),
          transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      .reveal.is-visible {
        opacity: 1;
        transform: translateY(0);
      }

      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .reveal {
          opacity: 1;
          transform: none;
          transition: none;
        }
      }
    `}</style>
  );
}
