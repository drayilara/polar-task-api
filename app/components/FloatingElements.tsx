import React from 'react';

// Floating UI elements that appear around the hero screenshot
// Using glassmorphism design with backdrop blur and semi-transparent backgrounds

export function FloatingMetricCard() {
  return (
    <div className="floating-element absolute -top-8 -left-12 hidden lg:block">
      <div className="backdrop-blur-xl bg-white/80 border border-slate-200/50 rounded-2xl px-4 py-3 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 11l3 3L22 4" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Tasks completed</div>
            <div className="text-lg font-bold text-slate-900">12 today</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FloatingNotification() {
  return (
    <div className="floating-element absolute -top-6 -right-8 hidden lg:block animation-delay-500">
      <div className="backdrop-blur-xl bg-white/80 border border-indigo-200/50 rounded-2xl px-4 py-3 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">SM</span>
          </div>
          <div className="pr-2">
            <div className="text-xs font-semibold text-slate-900">New task assigned</div>
            <div className="text-xs text-slate-500">from Sarah Miller</div>
          </div>
          <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
        </div>
      </div>
    </div>
  );
}

export function FloatingStatusChip() {
  return (
    <div className="floating-element absolute -bottom-4 -left-8 hidden md:block animation-delay-1000">
      <div className="backdrop-blur-xl bg-white/80 border border-amber-200/50 rounded-full px-4 py-2 shadow-xl">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
          <span className="text-sm font-semibold text-slate-900">In Progress</span>
          <span className="text-xs text-slate-500">• 3 tasks</span>
        </div>
      </div>
    </div>
  );
}

export function FloatingAvatarGroup() {
  return (
    <div className="floating-element absolute -bottom-8 -right-12 hidden lg:block animation-delay-1500">
      <div className="backdrop-blur-xl bg-white/80 border border-slate-200/50 rounded-2xl px-3 py-2 shadow-xl">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 border-2 border-white"></div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 border-2 border-white"></div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 border-2 border-white"></div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 border-2 border-white flex items-center justify-center">
              <span className="text-white text-xs font-bold">+5</span>
            </div>
          </div>
          <span className="text-xs font-medium text-slate-600 pl-1">Team active</span>
        </div>
      </div>
    </div>
  );
}

export function FloatingQuickAction() {
  return (
    <div className="floating-element absolute top-1/2 -left-16 -translate-y-1/2 hidden xl:block animation-delay-2000">
      <div className="backdrop-blur-xl bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-3 shadow-xl cursor-pointer hover:scale-105 transition-transform duration-d1">
        <div className="flex flex-col items-center gap-1 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <span className="text-xs font-semibold">Add task</span>
        </div>
      </div>
    </div>
  );
}
