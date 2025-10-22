import { Logo } from '../shared/Logo';
import { PrimaryCTA } from '../shared/PrimaryCTA';

export function Navbar() {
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
