import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-violet-500 selection:text-white font-sans relative overflow-hidden">
      {/* Background ambient neon glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-violet-600/15 via-fuchsia-600/15 to-pink-600/10 blur-[130px] -z-10 pointer-events-none rounded-full animate-pulse-glow" />

      {/* Top Header Logo */}
      <header className="w-full px-6 py-6 max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/20 transition-all duration-300 ease-out group-hover:scale-105 group-hover:shadow-violet-500/40">
            <Zap className="h-5 w-5 text-white fill-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Viral<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Hook</span>
          </span>
        </Link>
      </header>

      {/* Main Glassmorphism Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md rounded-3xl border border-slate-800/80 bg-slate-900/80 p-8 md:p-10 shadow-2xl shadow-violet-950/50 backdrop-blur-xl animate-float">
          <div className="space-y-2 text-left mb-8">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-slate-400 font-normal">
                {subtitle}
              </p>
            )}
          </div>

          {children}
        </div>
      </main>

      {/* Bottom Legal Footer */}
      <footer className="w-full py-6 text-center text-xs text-slate-600">
        <p>By continuing you agree to our Terms &amp; Privacy Policy.</p>
      </footer>
    </div>
  );
}
