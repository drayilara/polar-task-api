'use client';

import { getCalApi } from '@calcom/embed-react';
import { useEffect } from 'react';

// Cal.com Modal Integration Component
// Provides a reusable way to trigger Cal.com booking modal throughout the app
// Usage: Import and use the data-cal-* attributes on any clickable element

export function CalModal() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi();

      // Configure the Cal.com modal with brand styling
      cal('ui', {
        theme: 'light',
        styles: {
          branding: {
            brandColor: '#4F46E5', // indigo-600 from design system
          },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
    })();
  }, []);

  return null; // This component only initializes Cal.com API, no UI
}
