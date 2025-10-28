import Link from 'next/link';
import { Logo } from '../shared/Logo';
import { CalModal } from '../shared/CalModal';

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
              href="mailto:sodiq@polartask.cc"
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1"
            >
              Contact
            </a>
            <a
              href="https://join.slack.com/t/polartask/shared_invite/zt-3e498gavq-mtZxqX09~nviSw5X_MBWIw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1"
            >
              Join Slack
            </a>
            <button
              data-cal-link="sodiq-ayilara-vlppxg/30min"
              data-cal-config='{"layout":"month_view"}'
              className="text-slate-600 hover:text-indigo-600 hover:underline transition-colors duration-d1 cursor-pointer"
            >
              Book a meeting
            </button>
          </div>
        </div>
      </div>

      {/* Cal.com Modal Integration */}
      <CalModal />
    </footer>
  );
}
