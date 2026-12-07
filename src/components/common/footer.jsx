import React from 'react';
import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950/50 py-10 mt-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-600/20 text-violet-400">
            <Zap className="h-3.5 w-3.5 fill-current" />
          </div>
          <span>&copy; {new Date().getFullYear()} ViralHook. Built for creators.</span>
        </div>
        <p className="font-medium text-slate-500">
          Made for TikTok, YouTube Shorts &amp; Reels.
        </p>
      </div>
    </footer>
  );
}
