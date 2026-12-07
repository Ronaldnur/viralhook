import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/20 transition-all duration-300 ease-out group-hover:scale-105 group-hover:shadow-violet-500/40">
            <Zap className="h-5 w-5 text-white fill-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Viral<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Hook</span>
          </span>
        </Link>

        <nav className="flex items-center gap-4 md:gap-6">
          <Link
            to="/login"
            className="text-sm font-medium text-slate-300 hover:text-white transition-all duration-200"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-slate-800/90 border border-slate-700/80 px-5 py-2 text-sm font-medium text-white shadow-sm hover:border-violet-500/50 hover:bg-slate-800 hover:shadow-violet-500/10 transition-all duration-300 ease-out hover:-translate-y-0.5"
          >
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
