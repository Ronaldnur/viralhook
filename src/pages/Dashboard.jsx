import React, { useState, useRef, useEffect, useCallback } from "react";
import { Menu, Zap, Sparkles } from "lucide-react";
import Sidebar from "../components/dashboard/sidebar";
import ChatEmptyState from "../components/dashboard/chat-empty-state";
import ChatMessage from "../components/dashboard/chat-message";
import ChatInput from "../components/dashboard/chat-input";
import TopUpModal from "../components/dashboard/top-up-modal";
import { isYouTubeUrl } from "../utils/url-detector";
import { chatbotApi } from "../services/api";

function formatBotReply(botReply) {
  if (!botReply) return "";
  if (typeof botReply === "string") return botReply;

  if (typeof botReply === "object") {
    if (Array.isArray(botReply.results)) {
      return botReply.results
        .map((r, i) => {
          let text = `🔥 PART ${r.part || i + 1}: ${r.topic_summary || "Viral TikTok Script"}\n\n`;
          if (r.hook_script)
            text += `[HOOK - 0:00 to 0:03]\n"${r.hook_script}"\n\n`;
          if (r.visual_cues) text += `[VISUAL CUES]\n${r.visual_cues}\n\n`;
          if (r.body_script) text += `[BODY SCRIPT]\n${r.body_script}\n\n`;
          if (r.caption) text += `[CAPTION]\n${r.caption}\n\n`;
          if (Array.isArray(r.hashtags)) text += `${r.hashtags.join(" ")}`;
          return text.trim();
        })
        .join("\n\n---\n\n");
    }
    return JSON.stringify(botReply, null, 2);
  }

  return String(botReply);
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [creditBalance, setCreditBalance] = useState(10);
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState("new");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const loadChatHistory = useCallback(async () => {
    try {
      const response = await chatbotApi.getChats();
      if (response && Array.isArray(response.data)) {
        setChatHistory(response.data);
      }
    } catch (err) {
      console.warn("Could not fetch chat history from server:", err.message);
    }
  }, []);

  useEffect(() => {
    loadChatHistory();
  }, [loadChatHistory]);

  const handleNewChat = () => {
    setMessages([]);
    setActiveChatId("new-" + Date.now());
  };

  const handleSelectChat = async (chat) => {
    setActiveChatId(chat.id);
    const now = new Date(chat.createdAt || Date.now()).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    try {
      const res = await chatbotApi.getChatById(chat.id);
      const detail = res?.data || chat;

      if (Array.isArray(detail.messages) && detail.messages.length > 0) {
        const mode =
          detail.promptType === "youtube_repurpose" ? "youtube" : "standard";
        const mapped = detail.messages.map((msg, idx) => {
          const timeStr = new Date(
            msg.createdAt || Date.now()
          ).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });
          const isAi = msg.sender === "ai";
          return {
            id: msg.id || `${msg.sender}-${idx}`,
            sender: isAi ? "ai" : "user",
            content: isAi ? formatBotReply(msg.content) : msg.content,
            timestamp: timeStr,
            mode,
          };
        });
        setMessages(mapped);
      } else {
        setMessages([
          {
            id: "msg-usr-" + detail.id,
            sender: "user",
            content: detail.userInput || detail.title,
            timestamp: now,
            mode:
              detail.promptType === "youtube_repurpose"
                ? "youtube"
                : "standard",
          },
          {
            id: "msg-ai-" + detail.id,
            sender: "ai",
            content: formatBotReply(detail.botReply),
            timestamp: now,
            mode:
              detail.promptType === "youtube_repurpose"
                ? "youtube"
                : "standard",
          },
        ]);
      }
    } catch (err) {
      setMessages([
        {
          id: "msg-usr-" + chat.id,
          sender: "user",
          content: chat.userInput || chat.title || "Selected Chat",
          timestamp: now,
          mode:
            chat.promptType === "youtube_repurpose" ? "youtube" : "standard",
        },
        {
          id: "msg-ai-" + chat.id,
          sender: "ai",
          content:
            formatBotReply(chat.botReply) || "Conversation history loaded.",
          timestamp: now,
          mode:
            chat.promptType === "youtube_repurpose" ? "youtube" : "standard",
        },
      ]);
    }
  };

  const handleDeleteChat = async (chatId) => {
    try {
      await chatbotApi.deleteChat(chatId);
      setChatHistory((prev) => prev.filter((c) => c.id !== chatId));
      if (activeChatId === chatId) {
        handleNewChat();
      }
    } catch (err) {
      console.error("Failed to delete chat:", err);
    }
  };

  const handleSendMessage = async (text) => {
    const isYt = isYouTubeUrl(text);
    const cost = isYt ? 3 : 1;

    if (creditBalance < cost) {
      setTopUpOpen(true);
      return;
    }

    const mode = isYt ? "youtube" : "standard";
    const promptType = isYt ? "youtube_repurpose" : "sosmed_mastermind";
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg = {
      id: "usr-" + Date.now(),
      sender: "user",
      content: text,
      timestamp: now,
      mode,
    };

    setMessages((prev) => [...prev, userMsg]);
    setCreditBalance((prev) => prev - cost);
    setLoading(true);

    try {
      const isExistingChat = !String(activeChatId).startsWith("new");
      const response = await chatbotApi.sendMessage({
        userInput: text,
        promptType,
        conversationId: isExistingChat ? activeChatId : undefined,
      });

      const replyData = response?.data?.botReply;
      const formattedText =
        formatBotReply(replyData) ||
        "Berhasil memproses ide konten viral Anda!";

      const aiMsg = {
        id: response?.data?.aiMessage?.id || "ai-" + Date.now(),
        sender: "ai",
        content: formattedText,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        mode,
      };

      setMessages((prev) => [...prev, aiMsg]);

      // Kunci ID percakapan jika ini chat baru
      if (!isExistingChat && response?.data?.conversationId) {
        setActiveChatId(response.data.conversationId);
      }

      // Refresh chat list sidebar
      loadChatHistory();
    } catch (err) {
      const errorMsg = {
        id: "err-" + Date.now(),
        sender: "ai",
        content: `Error generating script: ${err.message || "Network error"}. Pastikan server backend localhost:3000 aktif dan Anda sudah login.`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        mode,
      };
      setMessages((prev) => [...prev, errorMsg]);
      // Restore credits if failed
      setCreditBalance((prev) => prev + cost);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-100 selection:bg-violet-500 selection:text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        chatHistory={chatHistory}
        creditBalance={creditBalance}
        onOpenTopUp={() => setTopUpOpen(true)}
      />

      {/* Main Container */}
      <div className="flex flex-1 flex-col justify-between relative min-w-0">
        {/* Mobile Navbar */}
        <header className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/90 px-4 py-3.5 backdrop-blur-md md:hidden z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:text-white"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white">
              <Zap className="h-4 w-4 fill-white" />
            </div>
            <span className="font-bold text-white">ViralHook</span>
          </div>

          <button
            onClick={() => setTopUpOpen(true)}
            className="flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-950/40 px-2.5 py-1 text-xs font-mono font-bold text-violet-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>{creditBalance}</span>
          </button>
        </header>

        {/* Chat Messages / Empty State Area */}
        <main
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 md:px-8 pt-6 pb-44 scrollbar-thin scrollbar-thumb-slate-800"
        >
          <div className="max-w-4xl mx-auto min-h-full flex flex-col">
            {messages.length === 0 ? (
              <ChatEmptyState
                onSelectSuggestion={(text) => handleSendMessage(text)}
              />
            ) : (
              <div className="space-y-4 my-auto">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
                {loading && (
                  <div className="flex items-center gap-3 py-4 text-sm text-violet-400 animate-pulse">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600/20 border border-violet-500/30">
                      <Sparkles className="h-4 w-4 animate-spin" />
                    </div>
                    <span className="font-mono">
                      Analyzing algorithms &amp; crafting script...
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        {/* Sticky Floating Chat Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          loading={loading}
          creditBalance={creditBalance}
        />
      </div>

      {/* Paywall Top-Up Modal */}
      <TopUpModal
        isOpen={topUpOpen}
        onClose={() => setTopUpOpen(false)}
        onAddCredits={(amount) => setCreditBalance((prev) => prev + amount)}
      />
    </div>
  );
}
