import React, { useState } from 'react';
import { Sparkles, Copy, Check, Video, MessageCircle } from 'lucide-react';
import RichAiRenderer from './rich-ai-renderer';

export default function ChatMessage({ message }) {
  const [copied, setCopied] = useState(false);
  const isAi = message.sender === 'ai';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isAi) {
    return (
      <div className="flex justify-end w-full py-2 animate-fadeIn">
        <div className="max-w-xl rounded-2xl rounded-tr-sm border border-slate-700/60 bg-slate-800/90 px-5 py-3.5 text-sm text-white shadow-md backdrop-blur-md">
          <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
          <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px] text-slate-400 font-mono">
            {message.mode === 'youtube' && (
              <span className="flex items-center gap-1 text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded">
                <Video className="h-2.5 w-2.5 fill-current" /> 3 Credits
              </span>
            )}
            <span>{message.timestamp}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3.5 w-full py-4 animate-fadeIn">
      {/* AI Avatar */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25 mt-0.5">
        <Sparkles className="h-4 w-4 fill-white" />
      </div>

      {/* AI Message Content */}
      <div className="flex-1 space-y-3 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-violet-400 uppercase font-mono flex items-center gap-1.5">
            ViralHook AI &bull; {message.mode === 'youtube' ? 'YouTube Extractor' : 'FYP Script'}
          </span>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-violet-500/40 hover:text-white transition-all shadow-sm"
            title="Copy script"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                <span>Copy Script</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-2xl border border-violet-500/15 bg-slate-900/70 p-5 text-sm text-slate-200 leading-relaxed shadow-lg shadow-violet-950/20 backdrop-blur-md space-y-4 font-sans">
          <RichAiRenderer content={message.content} />
        </div>
      </div>
    </div>
  );
}
