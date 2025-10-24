'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Reveal } from '../shared/Reveal';
import { PrimaryCTA } from '../shared/PrimaryCTA';
import { ComingSoonBadge } from '../shared/ComingSoonBadge';
import { ChromeStoreModal } from '../shared/ChromeStoreModal';
import { openChromeStorePopup } from '@/lib/chrome-store-popup';

interface PricingFeature {
  text: string;
  available: boolean;
}

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: PricingFeature[];
  highlighted?: boolean;
  badge?: string;
}

function PricingCard({ name, price, period, description, features, highlighted = false, badge }: PricingCardProps) {
  const [showModal, setShowModal] = useState(false);

  const handleGetStarted = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const storeUrl = process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore';

    // Open Chrome Store popup
    openChromeStorePopup(storeUrl, () => {
      // This callback is still called when popup closes (no longer used for modal)
    });

    // Show modal almost immediately (500ms delay so popup opens first)
    setTimeout(() => {
      setShowModal(true);
    }, 500);
  };

  return (
    <>
      <div
        className={`relative rounded-2xl bg-white p-8 ${
          highlighted
            ? 'border-2 border-indigo-500 shadow-elev-3'
            : 'border border-slate-200 shadow-elev-1'
        } hover:shadow-elev-2 transition-shadow duration-d2`}
      >
        {/* Badge for highlighted card */}
        {badge && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center px-4 py-1 rounded-full bg-indigo-600 text-white text-sm font-semibold shadow-md">
              {badge}
            </span>
          </div>
        )}

        {/* Card Header */}
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-2">{name}</h3>
          <div className="flex items-baseline justify-center gap-1 mb-3">
            <span className="text-5xl font-bold text-slate-900">{price}</span>
            {period && <span className="text-slate-600 text-lg">{period}</span>}
          </div>
          <p className="text-slate-600 text-sm">{description}</p>
        </div>

        {/* CTA Button */}
        <div className="mb-6">
          <button
            type="button"
            onClick={handleGetStarted}
            className={`block w-full text-center rounded-xl px-4 py-3 font-semibold transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              highlighted
                ? 'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:ring-indigo-400 shadow-md'
                : 'bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-400'
            }`}
          >
            Get started
          </button>
        </div>

      {/* Features List */}
      <div className="space-y-3">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <div className="flex items-center gap-2 flex-1">
              <span className="text-slate-700 text-sm leading-relaxed">{feature.text}</span>
              {!feature.available && <ComingSoonBadge />}
            </div>
          </div>
        ))}
      </div>
    </div>

    <ChromeStoreModal
      isOpen={showModal}
      onClose={() => setShowModal(false)}
      storeUrl={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
    />
  </>
  );
}

export function Pricing() {
  const freePlanFeatures: PricingFeature[] = [
    { text: 'Personal workspace', available: true },
    { text: 'Up to 2 projects', available: true },
    { text: 'Gmail task capture', available: true },
    { text: 'Basic Drive & Calendar integration', available: true },
    { text: 'AI assistant (limited use)', available: false },
    { text: 'Manual task import', available: false },
  ];

  const teamPlanFeatures: PricingFeature[] = [
    { text: 'Unlimited projects & workspaces', available: true },
    { text: 'Team collaboration (mentions & comments)', available: false },
    { text: 'Advanced Drive & Calendar integration', available: false },
    { text: 'AI automation & smart task suggestions', available: false },
    { text: 'File uploads & expanded storage', available: false },
    { text: 'Priority support', available: true },
  ];

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              PolarTask is free for individuals. Teams unlock advanced features for just{' '}
              <span className="font-semibold text-indigo-600">$5 per user/month</span>.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            <Reveal delay={100}>
              <PricingCard
                name="Free"
                price="$0"
                description="Perfect for individual users"
                features={freePlanFeatures}
              />
            </Reveal>

            <Reveal delay={200}>
              <PricingCard
                name="Team"
                price="$5"
                period="/user/month"
                description="For teams who need collaboration"
                features={teamPlanFeatures}
                highlighted={true}
                badge="Most popular"
              />
            </Reveal>
          </div>

          {/* Changelog Teaser */}
          <Reveal delay={250}>
            <div className="text-center mb-8">
              <p className="text-slate-600 text-base">
                🚀 Curious about upcoming features?{' '}
                <Link
                  href="/changelog"
                  className="text-indigo-600 hover:text-indigo-700 font-medium underline decoration-2 underline-offset-4 hover:decoration-indigo-700 transition-colors duration-d1"
                >
                  Track our development progress
                </Link>
              </p>
            </div>
          </Reveal>

          {/* Bottom CTA */}
          <Reveal delay={300}>
            <div className="text-center">
              <PrimaryCTA
                href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                label="Try PolarTask free today"
                size="lg"
                useConversionFlow={true}
              />
            </div>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
