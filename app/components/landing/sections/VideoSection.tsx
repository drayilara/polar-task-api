'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Reveal } from '../shared/Reveal';

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="video" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
            See it in action
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-8">
            Watch how PolarTask transforms your Gmail into a powerful task management system
          </p>
          <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-elev-2 overflow-hidden">
            <div className="aspect-video bg-slate-100">
              {isPlaying ? (
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/3Scb6BAUXdE?autoplay=1"
                  title="PolarTask Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="relative w-full h-full bg-gradient-to-br from-indigo-50 to-indigo-100 flex flex-col items-center justify-center gap-4 group cursor-pointer overflow-hidden"
                  aria-label="Play video"
                >
                  {/* Logo watermark */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <Image
                      src="/images/logo.png"
                      alt=""
                      width={200}
                      height={200}
                      className="opacity-[0.06] select-none"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Text */}
                  <p className="relative text-xl sm:text-2xl font-semibold text-slate-700 text-center px-4 drop-shadow-sm">
                    Run your emails, projects and team in Gmail
                  </p>

                  {/* Play button with pulse */}
                  <div className="relative">
                    {/* Pulse ring */}
                    <div className="absolute inset-0 w-20 h-20 bg-indigo-600 rounded-full animate-ping opacity-20" />
                    {/* Main button */}
                    <div className="relative w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110 group-hover:shadow-xl">
                      <svg
                        className="w-8 h-8 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Watch Demo label */}
                  <p className="relative text-sm font-medium text-slate-500">
                    Watch Demo · 2 min
                  </p>
                </button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
