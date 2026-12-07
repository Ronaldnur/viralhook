import React from 'react';
import { Video, Sparkles, Wand2 } from 'lucide-react';

export default function MockupPreview() {
  return (
    <section className="relative px-6 py-6 md:py-10">
      {/* Background ambient glow behind card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-gradient-to-r from-violet-600/15 via-fuchsia-600/15 to-pink-600/15 blur-[100px] -z-10 pointer-events-none rounded-3xl" />

      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-800/80 bg-slate-900/80 shadow-2xl shadow-violet-950/50 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-violet-500/30 hover:shadow-violet-500/10 animate-float">
        {/* Window Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/60 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-slate-700 hover:bg-rose-500 transition-colors" />
            <span className="h-3 w-3 rounded-full bg-slate-700 hover:bg-amber-500 transition-colors" />
            <span className="h-3 w-3 rounded-full bg-slate-700 hover:bg-emerald-500 transition-colors" />
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>viralhook.ai - new script</span>
          </div>
          <div className="w-12" /> {/* Spacer for centering */}
        </div>

        {/* Card Body / Panels */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8 text-left">
          {/* Left Panel: INPUT */}
          <div className="md:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800/60 bg-slate-950/40 p-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Input</span>
                <span className="text-[10px] font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                  <Video className="h-3 w-3 fill-current" /> YouTube Shorts
                </span>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3.5 text-sm text-slate-300 font-mono select-none flex items-center justify-between overflow-hidden">
                <span className="truncate text-slate-300">https://youtu.be/dQw4w9WgXcQ</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs font-semibold text-slate-500">Target Algorithm Params</span>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-violet-950/50 border border-violet-500/30 px-2.5 py-1 text-xs font-medium text-violet-300">
                  Hook
                </span>
                <span className="rounded-md bg-slate-800/80 border border-slate-700/60 px-2.5 py-1 text-xs font-medium text-slate-400">
                  45s
                </span>
                <span className="rounded-md bg-slate-800/80 border border-slate-700/60 px-2.5 py-1 text-xs font-medium text-slate-400">
                  TikTok
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: SCRIPT */}
          <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-950/30 to-slate-950/40 p-5 space-y-4 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl group-hover:bg-violet-500/20 transition-all" />
            
            <div className="flex items-center justify-between relative z-10">
              <span className="text-xs font-bold tracking-widest text-violet-400 uppercase flex items-center gap-1.5">
                <Wand2 className="h-3.5 w-3.5" /> Generated Script
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                Algorithm Optimized
              </span>
            </div>

            <div className="rounded-lg border border-violet-500/10 bg-slate-950/60 p-4 text-sm text-slate-200 leading-relaxed font-sans relative z-10">
              <p className="italic text-violet-300/90 font-medium">
                &ldquo;You&apos;ve been scrolling for 3 hours...&rdquo;
              </p>
              <p className="mt-2 text-slate-300">
                Stop. Here&apos;s the one hook every viral creator secretly uses — and why it works even when the content isn&apos;t that good.
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 relative z-10 pt-1">
              <span>Estimated watch time: 100%+</span>
              <span className="text-violet-400 font-medium cursor-pointer hover:underline">Copy to clipboard &rarr;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
