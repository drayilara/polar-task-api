export function GlobalStyles() {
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

      /* Animated gradient mesh */
      @keyframes gradient-shift-1 {
        0%, 100% {
          transform: translate(0, 0) scale(1);
          opacity: 0.3;
        }
        33% {
          transform: translate(50px, -30px) scale(1.1);
          opacity: 0.4;
        }
        66% {
          transform: translate(-30px, 40px) scale(0.9);
          opacity: 0.25;
        }
      }

      @keyframes gradient-shift-2 {
        0%, 100% {
          transform: translate(0, 0) scale(1);
          opacity: 0.3;
        }
        33% {
          transform: translate(-40px, 50px) scale(0.95);
          opacity: 0.35;
        }
        66% {
          transform: translate(30px, -20px) scale(1.05);
          opacity: 0.25;
        }
      }

      @keyframes gradient-shift-3 {
        0%, 100% {
          transform: translate(0, 0) scale(1);
          opacity: 0.3;
        }
        33% {
          transform: translate(40px, 30px) scale(1.08);
          opacity: 0.35;
        }
        66% {
          transform: translate(-50px, -40px) scale(0.92);
          opacity: 0.28;
        }
      }

      .animate-gradient-shift-1 {
        animation: gradient-shift-1 18s ease-in-out infinite;
      }

      .animate-gradient-shift-2 {
        animation: gradient-shift-2 22s ease-in-out infinite;
      }

      .animate-gradient-shift-3 {
        animation: gradient-shift-3 20s ease-in-out infinite;
      }

      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .reveal {
          opacity: 1;
          transform: none;
          transition: none;
        }

        .animate-gradient-shift-1,
        .animate-gradient-shift-2,
        .animate-gradient-shift-3 {
          animation: none;
        }
      }
    `}</style>
  );
}
