'use client';

import { Navbar } from './landing/sections/Navbar';
import { Hero } from './landing/sections/Hero';
import { HeroImage } from './landing/sections/HeroImage';
import { VideoSection } from './landing/sections/VideoSection';
import { FeaturesShowcase } from './landing/sections/FeaturesShowcase';
import { FeaturesGrid } from './landing/sections/FeaturesGrid';
import { Integrations } from './landing/sections/Integrations';
import { Pricing } from './landing/sections/Pricing';
import { FounderStory } from './landing/sections/FounderStory';
import { Footer } from './landing/sections/Footer';
import { GlobalStyles } from './landing/shared/GlobalStyles';

// PolarTask Landing Page - Following DESIGN.md system
// Features: Sticky nav, hero with mock, video section, features, integrations, pricing, founder story, footer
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
        <HeroImage />
        <VideoSection />
        <FeaturesShowcase />
        <FeaturesGrid />
        <Integrations />
        <Pricing />
        <FounderStory />
      </main>
      <Footer />
      <GlobalStyles />
    </div>
  );
}
