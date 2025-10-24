'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Logo } from './Logo';

interface ChromeStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeUrl: string;
}

export function ChromeStoreModal({ isOpen, onClose, storeUrl }: ChromeStoreModalProps) {
  const [mounted, setMounted] = useState(false);

  // Handle mounting and ESC key
  useEffect(() => {
    setMounted(true);

    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Don't render on server or when not mounted
  if (!mounted || !isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[2147483647]">
      {/* Backdrop - darker like Streak */}
      <div
        className="fixed inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal positioning wrapper */}
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          {/* Modal panel - compact shadcn-style */}
          <div
            className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg transform transition-all"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with PolarTask logo and close button */}
            <div className="flex items-center justify-between mb-6">
              {/* Logo and brand name */}
              <div className="flex items-center gap-2">
                <Logo size={24} />
                <span className="text-lg font-semibold text-slate-900">PolarTask</span>
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-lg p-1"
              >
                <span className="sr-only">Close</span>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="text-center">
              {/* Clickable Chrome Web Store Badge - smaller */}
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mb-6 transition-all hover:scale-105 rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
              >
                <img
                  src="https://cdn.prod.website-files.com/6744e71b115ff83278f43fd3/6838a089f5ac3727255883ea_chrome.webp"
                  alt="Available in the Chrome Web Store"
                  className="w-auto h-[80px] object-contain"
                />
              </a>

              {/* Instructions with link */}
              <p className="text-base text-slate-600">
                Click the <span className="font-semibold text-slate-900">"Add to Chrome"</span> button in the{' '}
                <a
                  href={storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative text-slate-900 font-medium hover:text-indigo-600 transition-colors duration-d2 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded px-1 group inline-flex items-center gap-1"
                >
                  Chrome Web Store
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-d2 origin-left" />
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Use React Portal to render modal at document body level
  return createPortal(modalContent, document.body);
}