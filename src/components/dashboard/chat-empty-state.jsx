import React from 'react';
import { Sparkles, TrendingUp, Link2, Zap } from 'lucide-react';

const suggestions = [
  {
    icon: TrendingUp,
    text: 'Write a 30s hook about morning routines that actually work',
    badge: 'Standard Mode • 1 Credit',
  },
  {
    icon: Link2,
    text: 'Analyze https://youtu.be/dQw4w9WgXcQ and rewrite for TikTok',
    badge: 'YouTube Mode • 3 Credits',
  },
  {
    icon: Sparkles,
    text: '3 viral hooks for a fitness beginner series',
    badge: 'Standard Mode • 1 Credit',
  },
  {
    icon: Zap,
    text: 'Turn my SaaS launch into a 45s YouTube Short script',
    badge: 'Standard Mode • 1 Credit',
  },
];

export default function ChatEmptyState({ onSelectSuggestion }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center max-w-4xl mx-auto my-auto animate-fadeIn">
      {/* Floating Center Icon */}
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-2xl shadow-violet-500/30 animate-float">
        <Sparkles className="h-8 w-8 fill-white" />
      </div>

      {/* Title & Subtitle */}
      <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
        What&apos;s the next viral short?
      </h1>
      <p className="mt-2 text-sm md:text-base text-slate-400 max-w-md font-normal">
        Drop a topic or paste a YouTube link. ViralHook does the rest.
      </p>

      {/* Suggestion Cards Grid */}
      <div className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 text-left">
        {suggestions.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <button
              key={idx}
              onClick={() => onSelectSuggestion(item.text)}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 md:p-5 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-violet-500/40 hover:bg-slate-900/90 hover:shadow-lg hover:shadow-violet-500/10"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:bg-violet-500/20 group-hover:scale-105 transition-all">
                  <IconComp className="h-4 w-4" />
                </div>
                <p className="text-xs md:text-sm text-slate-300 group-hover:text-white transition-colors leading-relaxed font-medium">
                  {item.text}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-mono text-slate-500 group-hover:text-violet-400 transition-colors">
                <span>{item.badge}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">&rarr; Use prompt</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
