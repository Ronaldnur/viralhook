import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Play, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-16 pb-12 md:pt-24 md:pb-20 text-center px-6 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-violet-600/20 to-fuchsia-600/20 blur-[120px] -z-10 pointer-events-none rounded-full animate-pulse-glow" />

      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-950/40 px-4 py-1.5 text-xs md:text-sm font-medium text-violet-300 shadow-sm shadow-violet-500/10 mb-8 backdrop-blur-md animate-float">
        <Sparkles className="h-4 w-4 text-violet-400" />
        <span>AI-powered scripts for TikTok &amp; YouTube Shorts</span>
      </div>

      {/* Main Heading */}
      <h1 className="mx-auto max-w-5xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl leading-tight md:leading-none">
        Turn Ideas &amp; YouTube Links into{' '}
        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 drop-shadow-[0_0_25px_rgba(168,85,247,0.4)]">
          Viral FYP Scripts
        </span>{' '}
        in Seconds
      </h1>

      {/* Subtitle */}
      <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed font-normal">
        Drop a topic or a YouTube link — ViralHook reverse-engineers what makes it pop and writes a ready-to-shoot short-form script hooked for the algorithm.
      </p>

      {/* Action Buttons */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/register"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 ease-out hover:shadow-violet-500/40 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500"
        >
          <span>Start for Free</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
        <a
          href="#how-it-works"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900/80 border border-slate-700/80 px-8 py-4 text-base font-medium text-slate-300 shadow-sm backdrop-blur-md transition-all duration-300 ease-out hover:border-slate-600 hover:text-white hover:bg-slate-800/80 hover:-translate-y-0.5"
        >
          <Play className="h-4 w-4 fill-current text-slate-400" />
          <span>See how it works</span>
        </a>
      </div>

      {/* Trust Badges */}
      <div className="mt-14 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-xs md:text-sm text-slate-500 font-medium">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-violet-400" />
          <span>12k+ scripts generated</span>
        </div>
        <div className="hidden sm:block text-slate-800">&bull;</div>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-fuchsia-400" />
          <span>Trained on 50M viral hooks</span>
        </div>
        <div className="hidden sm:block text-slate-800">&bull;</div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>No credit card required</span>
        </div>
      </div>
    </section>
  );
}
