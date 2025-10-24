import { Metadata } from 'next';
import { Navbar } from '../components/landing/sections/Navbar';
import { Footer } from '../components/landing/sections/Footer';
import { firaCode } from '../layout';
import fs from 'fs';
import path from 'path';

export const metadata: Metadata = {
  title: 'Changelog | PolarTask',
  description: 'See what\'s new in PolarTask. Track updates, improvements, and new features.',
};

interface ChangelogEntry {
  version?: string;  // For completed entries
  date: string;
  changes: string[];
  isUpcoming?: boolean;  // Flag to identify upcoming entries
}

interface ParsedChangelog {
  completed: ChangelogEntry[];
  upcoming: ChangelogEntry[];
}

function parseChangelog(content: string): ParsedChangelog {
  const lines = content.trim().split('\n');
  const completed: ChangelogEntry[] = [];
  const upcoming: ChangelogEntry[] = [];

  let currentSection: 'completed' | 'upcoming' | null = null;
  let currentEntry: ChangelogEntry | null = null;

  for (const line of lines) {
    const trimmedLine = line.trim();

    // Check for section headers
    if (trimmedLine === '# Completed') {
      currentSection = 'completed';
      continue;
    } else if (trimmedLine === '# Upcoming') {
      currentSection = 'upcoming';
      continue;
    }

    // Skip empty lines and headers
    if (!trimmedLine || trimmedLine.startsWith('#')) {
      continue;
    }

    // Match version lines (e.g., "v1.0.0 - October 21 2025")
    const versionMatch = trimmedLine.match(/^(v[\d.]+)\s*-\s*(.+)$/);
    // Match expected lines (e.g., "Expected: November 2025")
    const expectedMatch = trimmedLine.match(/^Expected:\s*(.+)$/);

    if (versionMatch && currentSection === 'completed') {
      // Save previous entry if exists
      if (currentEntry) {
        if (currentEntry.isUpcoming) {
          upcoming.push(currentEntry);
        } else {
          completed.push(currentEntry);
        }
      }

      // Start new completed entry
      currentEntry = {
        version: versionMatch[1],
        date: versionMatch[2],
        changes: [],
        isUpcoming: false,
      };
    } else if (expectedMatch && currentSection === 'upcoming') {
      // Save previous entry if exists
      if (currentEntry) {
        if (currentEntry.isUpcoming) {
          upcoming.push(currentEntry);
        } else {
          completed.push(currentEntry);
        }
      }

      // Start new upcoming entry
      currentEntry = {
        date: expectedMatch[1],
        changes: [],
        isUpcoming: true,
      };
    } else if (trimmedLine.startsWith('-') && currentEntry) {
      // Add change to current entry
      currentEntry.changes.push(trimmedLine.substring(1).trim());
    }
  }

  // Push last entry
  if (currentEntry) {
    if (currentEntry.isUpcoming) {
      upcoming.push(currentEntry);
    } else {
      completed.push(currentEntry);
    }
  }

  return { completed, upcoming };
}

export default function ChangelogPage() {
  // Read and parse changelog
  const changelogPath = path.join(process.cwd(), 'changelog.md');
  const changelogContent = fs.readFileSync(changelogPath, 'utf-8');
  const { completed, upcoming } = parseChangelog(changelogContent);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar isLandingPage={false} />

      {/* Hero Section */}
      <div className={`bg-gradient-to-b from-white to-slate-50 relative ${firaCode.className}`}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Changelog</h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Track every update, improvement, and new feature we ship to make PolarTask better for you.
          </p>
        </div>
        {/* Gradient border */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
      </div>

      {/* Changelog Content */}
      <main className={`mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 ${firaCode.className}`}>
        {/* Upcoming Section */}
        {upcoming.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Upcoming</h2>
              <span className="text-2xl">🚀</span>
            </div>
            <div className="space-y-8">
              {upcoming.map((entry, index) => (
                <article
                  key={index}
                  className="rounded-2xl border-2 border-dashed border-violet-300 bg-gradient-to-br from-violet-50/50 to-white p-6 sm:p-8"
                >
                  {/* Expected Date Header */}
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b border-violet-200">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 bg-violet-100 px-3 py-1 rounded-full">
                      ⏳ Expected: {entry.date}
                    </span>
                  </div>

                  {/* Changes List */}
                  <ul className="space-y-3">
                    {entry.changes.map((change, changeIndex) => (
                      <li key={changeIndex} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-violet-600 mt-2"></span>
                        <span className="text-slate-700 leading-relaxed">{change}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Completed Section */}
        {completed.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Completed</h2>
            <div className="space-y-8">
              {completed.map((entry, index) => (
                <article
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
                >
                  {/* Version Header */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4 pb-4 border-b border-slate-200">
                    <h3 className="text-2xl font-bold text-indigo-600">
                      {entry.version}
                    </h3>
                    <time className="text-sm text-slate-500">
                      {entry.date}
                    </time>
                  </div>

                  {/* Changes List */}
                  <ul className="space-y-3">
                    {entry.changes.map((change, changeIndex) => (
                      <li key={changeIndex} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2"></span>
                        <span className="text-slate-700 leading-relaxed">{change}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {completed.length === 0 && upcoming.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No changelog entries yet.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
