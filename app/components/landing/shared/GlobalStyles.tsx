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
