'use client';

import { useState, useEffect } from 'react';
import { ChromeStoreModal } from './ChromeStoreModal';
import { openChromeStorePopup } from '@/lib/chrome-store-popup';

interface PrimaryCTAProps {
  href?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  useConversionFlow?: boolean;
}

export function PrimaryCTA({
  href = '#',
  label = 'Get Started',
  size = 'md',
  useConversionFlow = false,
}: PrimaryCTAProps) {
  const [showModal, setShowModal] = useState(false);
  const [cleanup, setCleanup] = useState<(() => void) | null>(null);

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-base',
  };

  // Cleanup popup polling on unmount
  useEffect(() => {
    return () => {
      if (cleanup) {
        cleanup();
      }
    };
  }, [cleanup]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (useConversionFlow) {
      e.preventDefault();

      // Open Chrome Store popup
      const cleanupFn = openChromeStorePopup(href, () => {
        // This callback is still called when popup closes (no longer used for modal)
      });

      // Show modal almost immediately (500ms delay so popup opens first)
      setTimeout(() => {
        setShowModal(true);
      }, 500);

      setCleanup(() => cleanupFn);
    }
    // If not using conversion flow, let the anchor tag handle navigation
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const buttonClasses = `inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white ${sizeClasses[size]} font-semibold shadow-lg hover:bg-indigo-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400`;

  if (useConversionFlow) {
    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          className={buttonClasses}
        >
          <span>{label}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <ChromeStoreModal
          isOpen={showModal}
          onClose={handleCloseModal}
          storeUrl={href}
        />
      </>
    );
  }

  // Default behavior: regular link
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses}
    >
      <span>{label}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </a>
  );
}
