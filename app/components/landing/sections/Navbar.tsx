'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Logo } from '../shared/Logo';
import { PrimaryCTA } from '../shared/PrimaryCTA';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#video' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Why', href: '#founder-story' },
  { label: 'Changelog', href: '/changelog' },
];

interface NavbarProps {
  isLandingPage?: boolean;
}

export function Navbar({ isLandingPage = true }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const logoHref = isLandingPage ? '#top' : '/';

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link
            href={logoHref}
            className="inline-flex items-center gap-3 focus:outline-none"
          >
            <Logo size={32} />
            <span className="font-semibold text-lg text-slate-900">PolarTask</span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              // For non-landing pages, prefix anchor links with '/' to go to landing page
              const href = !isLandingPage && link.href.startsWith('#')
                ? `/${link.href}`
                : link.href;

              return (
                <Link
                  key={link.href}
                  href={href}
                  className="relative text-slate-700 hover:text-indigo-600 font-medium transition-colors duration-d2 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded px-2 py-1 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-d2 origin-left" />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <PrimaryCTA
              href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
              label="Start for free"
              useConversionFlow={true}
            />
          </div>

          {/* Mobile Hamburger Menu */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-colors duration-d1"
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="fixed inset-0 bg-white">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
                <div className="inline-flex items-center gap-3">
                  <Logo size={32} />
                  <span className="font-semibold text-lg text-slate-900">PolarTask</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-colors duration-d1"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 px-4 py-6">
                <div className="space-y-1">
                  {navLinks.map((link) => {
                    // For non-landing pages, prefix anchor links with '/' to go to landing page
                    const href = !isLandingPage && link.href.startsWith('#')
                      ? `/${link.href}`
                      : link.href;

                    return (
                      <Link
                        key={link.href}
                        href={href}
                        onClick={handleNavClick}
                        className="block px-4 py-3 text-lg font-medium text-slate-900 hover:bg-slate-50 rounded-lg transition-colors duration-d1 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </nav>

              {/* CTAs */}
              <div className="px-4 pb-6 space-y-3">
                <a
                  href={process.env.NEXT_PUBLIC_CHROME_STORE_URL || 'https://chrome.google.com/webstore'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center rounded-xl bg-indigo-600 text-white px-4 py-3 font-semibold shadow-lg hover:bg-indigo-500 transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400"
                >
                  Get started
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
