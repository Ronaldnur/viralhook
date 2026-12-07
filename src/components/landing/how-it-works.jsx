import React from 'react';
import { Link } from 'react-router-dom';
import { Link2, Wand2, FileText, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: 'STEP 01',
    icon: Link2,
    title: 'Drop an idea or link',
    description:
      'Paste a rough topic, a YouTube Shorts URL, or a competitor video you love. Anything works.',
  },
  {
    step: 'STEP 02',
    icon: Wand2,
    title: 'AI decodes the hook',
    description:
      'ViralHook analyzes pacing, tone, and the exact hook structure that makes short-form content stop the scroll.',
  },
  {
    step: 'STEP 03',
    icon: FileText,
    title: 'Ready-to-shoot script',
    description:
      'Get a scene-by-scene script with the opening hook, b-roll cues, timings, and a punch-in-face CTA.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 md:py-28 px-6 text-center">
      {/* Section Header */}
      <div className="mx-auto max-w-3xl space-y-3">
        <span className="text-xs font-bold tracking-widest text-violet-400 uppercase font-mono">
          How It Works
        </span>
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          From blank page to FYP-ready in three moves.
        </h2>
        <p className="text-base md:text-lg text-slate-400 max-w-xl mx-auto font-normal">
          No prompt engineering. No editing marathons. Just tell ViralHook what you want to talk about.
        </p>
      </div>

      {/* 3-Step Grid */}
      <div className="mx-auto mt-14 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-left">
        {steps.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <div
              key={idx}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6 md:p-8 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-violet-500/30 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-violet-500/10"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-800/80 border border-slate-700/60 px-3 py-1 text-xs font-mono font-semibold text-slate-300 group-hover:border-violet-500/40 group-hover:text-violet-300 transition-colors">
                    {item.step}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:scale-110 group-hover:bg-violet-500/20 transition-all duration-300">
                    <IconComponent className="h-5 w-5" />
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-violet-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800/50 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                <span>Algorithm Ready</span>
                <span className="text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">&bull; &bull; &bull;</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA Button */}
      <div className="mt-16">
        <Link
          to="/register"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 ease-out hover:shadow-violet-500/40 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500"
        >
          <span>Generate your first script</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
