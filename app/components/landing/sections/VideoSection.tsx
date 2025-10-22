'use client';

import React, { useRef } from 'react';
import { Reveal } from '../shared/Reveal';

export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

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
            <div className="aspect-video bg-slate-100 relative group">
              {/* Video element */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover cursor-pointer"
                onClick={handleVideoClick}
                onEnded={() => setIsPlaying(false)}
                controls={isPlaying}
              >
                <source src="https://firebasestorage.googleapis.com/v0/b/polartask-extension.firebasestorage.app/o/PolarTask%20Beta%20demo-nohead-edited.mp4?alt=media&token=ce2e2362-78e8-4ed4-bdfe-a7f9a9be951f" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Play button overlay - shows when video is not playing */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 transition-opacity">
                  <button
                    type="button"
                    onClick={handlePlayClick}
                    aria-label="Play demo video"
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400 shadow-xl"
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M8 5v14l11-7L8 5z" fill="white"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
