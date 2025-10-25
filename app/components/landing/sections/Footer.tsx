import Link from 'next/link';
import { Logo } from '../shared/Logo';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo size={24} />
            <span className="text-sm text-slate-600">© 2025 PolarTask. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <Link
              href="/privacy"
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1"
            >
              Privacy Policy
            </Link>
            <Link
              href="/changelog"
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1"
            >
              Changelog
            </Link>
            <a
              href="https://cal.com/sodiq-ayilara-vlppxg/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1"
            >
              Book a meeting
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
