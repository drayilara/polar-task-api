import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // PolarTask Design System - Colors
      colors: {
        // Override indigo to exact brand colors
        indigo: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5', // Primary brand
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
      },

      // PolarTask Design System - Typography
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        'display': ['24px', '32px'],
        'h1': ['18px', '24px'],
        'h2': ['14px', '20px'],
        'micro': ['11px', '16px'],
        // Web-specific sizes (from DESIGN.md web section)
        'hero': ['72px', '80px'],
        'display-lg': ['48px', '56px'],
        'display-md': ['36px', '44px'],
      },

      // PolarTask Design System - Border Radius
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },

      // PolarTask Design System - Box Shadow (Elevation)
      boxShadow: {
        'elev-0': 'none',
        'elev-1': '0 1px 2px rgba(0, 0, 0, 0.06)',
        'elev-2': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'elev-3': '0 10px 24px rgba(0, 0, 0, 0.10)',
        'elev-hero': '0 20px 40px rgba(0, 0, 0, 0.12)',
      },

      // PolarTask Design System - Transitions (Motion)
      transitionDuration: {
        'd1': '120ms',
        'd2': '180ms',
        'd3': '220ms',
        'd4': '320ms',
      },
      transitionTimingFunction: {
        'standard': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        'emphasized': 'cubic-bezier(0.2, 0.8, 0, 1)',
        'springy': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      // PolarTask Design System - Spacing
      // Note: Tailwind's default spacing already follows 8pt grid (4px base)
      // We're just documenting the commonly used values:
      // 4 (1), 8 (2), 12 (3), 16 (4), 24 (6), 32 (8), 48 (12), 64 (16), 96 (24)

      // PolarTask Design System - Container Widths
      maxWidth: {
        'content': '1280px',
        'reading': '768px',
        'email': '600px',
      },
    },
  },
  plugins: [],
};

export default config;
