import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap,
  Plus,
  MessageSquare,
  Sparkles,
  Settings,
  LogOut,
  X,
  Trash2,
} from 'lucide-react';

export default function Sidebar({
  isOpen,
  onClose,
  onNewChat,
  activeChatId,
  onSelectChat,
  onDeleteChat,
  chatHistory = [],
  creditBalance = 10,
  onOpenTopUp,
}) {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({
    name: 'Creator',
    email: 'creator@viralhook.ai',
  });

  useEffect(() => {
    const stored = localStorage.getItem('viralhook_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUserInfo({
          name: parsed.name || 'Creator',
          email: parsed.email || 'creator@viralhook.ai',
        });
      } catch (e) {
        // Fallback to default user
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('viralhook_user');
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between border-r border-slate-800/80 bg-slate-950/95 backdrop-blur-xl px-4 py-5 transition-transform duration-300 ease-out md:static md:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-2xl shadow-violet-950/50' : '-translate-x-full'
        }`}
      >
        {/* Top Section: Logo & New Chat */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between px-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-md shadow-violet-500/20 group-hover:scale-105 transition-all">
                <Zap className="h-4 w-4 text-white fill-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Viral<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Hook</span>
              </span>
            </Link>
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-900 hover:text-white md:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <button
            onClick={() => {
              onNewChat();
              if (isOpen) onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:-translate-y-0.5"
          >
            <Plus className="h-4 w-4" />
            <span>New Chat</span>
          </button>

          {/* Chat History List */}
          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-18rem)] pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            <div>
              <h3 className="px-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase font-mono mb-2">
                Chat History
              </h3>
              <div className="space-y-1">
                {chatHistory.length === 0 ? (
                  <p className="px-2 py-3 text-xs text-slate-500 font-mono italic">
                    No conversation history yet
                  </p>
                ) : (
                  chatHistory.map((chat) => {
                    const isActive = activeChatId === chat.id;
                    const titleText = chat.title || chat.userInput || 'Untitled Chat';
                    return (
                      <div
                        key={chat.id}
                        className={`group flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-all duration-200 ${
                          isActive
                            ? 'bg-slate-800/90 text-white font-medium border border-slate-700/60 shadow-sm'
                            : 'text-slate-400 hover:bg-slate-900/80 hover:text-slate-200'
                        }`}
                      >
                        <button
                          onClick={() => {
                            onSelectChat(chat);
                            if (isOpen) onClose();
                          }}
                          className="flex items-center gap-2.5 truncate flex-1 text-left"
                        >
                          <MessageSquare className="h-4 w-4 shrink-0 text-slate-500" />
                          <span className="truncate">{titleText}</span>
                        </button>
                        {onDeleteChat && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteChat(chat.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded-md text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all shrink-0"
                            title="Delete chat"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Credits Widget & User Profile */}
        <div className="space-y-3 pt-4 border-t border-slate-800/80">
          {/* Credit Balance Widget */}
          <div
            onClick={onOpenTopUp}
            className="group cursor-pointer rounded-xl border border-slate-800/80 bg-slate-900/90 p-3.5 shadow-md transition-all duration-300 hover:border-violet-500/40 hover:bg-slate-900 hover:shadow-lg hover:shadow-violet-500/10 flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20 group-hover:scale-105 transition-all">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold text-slate-300">Credits</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-white font-mono">{creditBalance}</span>
              <span className="text-[10px] text-violet-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">&rarr; Top up</span>
            </div>
          </div>

          {/* User Profile Bar */}
          <div className="flex items-center justify-between rounded-xl px-2 py-1.5 text-slate-300">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white shadow-sm uppercase">
                {userInfo.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-col">
                <p className="text-xs font-semibold text-white truncate">{userInfo.name}</p>
                <p className="text-[10px] text-slate-500 truncate font-mono">{userInfo.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => alert('Settings menu (Demo)')}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-900 hover:text-white transition-colors"
                title="Settings"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                onClick={handleLogout}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition-colors"
                title="Log out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
