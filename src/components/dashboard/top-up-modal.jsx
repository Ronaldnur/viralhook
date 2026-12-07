import React, { useState } from 'react';
import { X, Sparkles, Zap, Check, Loader2, CreditCard } from 'lucide-react';

const packages = [
  {
    id: 'ngopi',
    name: 'Paket Ngopi',
    price: 'Rp 15.000',
    credits: 50,
    popular: false,
    description: 'Perfect for testing 15+ YouTube Extractions or 50 Standard Scripts.',
  },
  {
    id: 'fyp',
    name: 'Paket FYP',
    price: 'Rp 45.000',
    credits: 200,
    popular: true,
    description: 'Best value for serious TikTok & Shorts creators scaling daily content.',
  },
];

export default function TopUpModal({ isOpen, onClose, onAddCredits }) {
  const [processingId, setProcessingId] = useState(null);

  if (!isOpen) return null;

  const handleSelect = async (pkg) => {
    setProcessingId(pkg.id);
    try {
      // Simulate payment gateway (try...catch required)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onAddCredits(pkg.credits);
      onClose();
    } catch (err) {
      alert('Payment failed: ' + err.message);
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-lg rounded-3xl border border-slate-800/80 bg-slate-900/95 p-6 md:p-8 shadow-2xl shadow-violet-950/50 backdrop-blur-2xl animate-float text-left">
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={processingId !== null}
          className="absolute top-5 right-5 rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1 text-xs font-mono font-semibold text-violet-300">
            <CreditCard className="h-3.5 w-3.5" /> Credit Top Up
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white">
            Need more fuel for viral hooks?
          </h2>
          <p className="text-sm text-slate-400">
            Select a top-up package. Credits never expire.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="space-y-4">
          {packages.map((pkg) => {
            const isProc = processingId === pkg.id;
            return (
              <div
                key={pkg.id}
                onClick={() => !processingId && handleSelect(pkg)}
                className={`group relative cursor-pointer rounded-2xl border p-5 transition-all duration-300 flex items-center justify-between gap-4 ${
                  pkg.popular
                    ? 'border-violet-500/50 bg-violet-950/20 shadow-lg shadow-violet-500/10 hover:border-violet-500 hover:bg-violet-950/30'
                    : 'border-slate-800 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 right-5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-0.5 text-[10px] font-bold tracking-widest text-white uppercase shadow-md">
                    Best Value
                  </span>
                )}

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-white">{pkg.name}</span>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs font-mono font-semibold text-violet-300">
                      +{pkg.credits} Credits
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{pkg.description}</p>
                </div>

                <button
                  disabled={processingId !== null}
                  className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all flex items-center gap-2 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md group-hover:scale-105'
                      : 'bg-slate-800 text-slate-200 group-hover:bg-slate-700 group-hover:text-white'
                  }`}
                >
                  {isProc ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <span>{pkg.price}</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
          <span>Instant activation &bull; Demo mode</span>
          <span className="text-violet-400 font-medium">Secured by Emergent</span>
        </div>
      </div>
    </div>
  );
}
