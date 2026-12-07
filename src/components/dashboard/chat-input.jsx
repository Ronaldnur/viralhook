import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Video, Sparkles } from 'lucide-react';
import { isYouTubeUrl } from '../../utils/url-detector';

export default function ChatInput({ onSendMessage, loading, creditBalance }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);
  const isYt = isYouTubeUrl(text);
  const cost = isYt ? 3 : 1;
  const canSend = text.trim().length > 0 && !loading;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 140)}px`;
    }
  }, [text]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (canSend) {
        handleSubmit();
      }
    }
  };

  const handleSubmit = () => {
    if (!canSend) return;
    onSendMessage(text.trim());
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 md:left-72 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent pt-6 pb-4 px-4 md:px-8 pointer-events-none transition-all">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        {/* Floating Input Box */}
        <div
          className={`relative rounded-2xl border ${
            isYt ? 'border-rose-500/40 shadow-rose-950/30' : 'border-slate-800/90 shadow-violet-950/40'
          } bg-slate-900/85 p-2.5 shadow-2xl backdrop-blur-xl transition-all duration-300 focus-within:border-violet-500/60 focus-within:shadow-violet-500/20`}
        >
          <div className="flex items-end gap-2 pl-2">
            <textarea
              ref={textareaRef}
              rows={1}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a content idea or paste a YouTube link..."
              disabled={loading}
              className="w-full resize-none bg-transparent py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none max-h-36 scrollbar-thin scrollbar-thumb-slate-800 disabled:opacity-60"
            />

            <button
              onClick={handleSubmit}
              disabled={!canSend}
              className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/25 transition-all duration-200 hover:scale-105 hover:shadow-violet-500/40 disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-none"
              title="Send message"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Bottom Bar inside Box */}
          <div className="mt-2 flex items-center justify-between border-t border-slate-800/60 pt-2 px-2 text-[11px] font-mono text-slate-400">
            <div className="flex items-center gap-2">
              {isYt ? (
                <span className="flex items-center gap-1 text-rose-400 font-semibold bg-rose-500/10 px-2 py-0.5 rounded">
                  <Video className="h-3 w-3 fill-current" /> YouTube Extractor Mode
                </span>
              ) : (
                <span className="flex items-center gap-1 text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded">
                  <Sparkles className="h-3 w-3" /> Standard FYP Mode
                </span>
              )}
              <span className="text-slate-500">&bull; Cost: {cost} {cost === 1 ? 'Credit' : 'Credits'}</span>
            </div>

            <span className={`font-semibold ${creditBalance < cost ? 'text-rose-400 animate-pulse' : 'text-slate-400'}`}>
              Bal: {creditBalance}
            </span>
          </div>
        </div>

        <p className="mt-2 text-center text-[11px] text-slate-500 font-sans">
          ViralHook AI reverse-engineers viral algorithms. Verify facts before publishing.
        </p>
      </div>
    </div>
  );
}
