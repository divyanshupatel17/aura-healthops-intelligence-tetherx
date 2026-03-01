"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, X, Bot, User, Sparkles, Zap, Cpu } from "lucide-react";
import { getAIResponse, hasApiKey } from "@/lib/ai";
import { useDashboard } from "@/context/DashboardContext";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export default function AskOpsChat() {
  const { chatOpen, setChatOpen, setHighlightedDept, setActiveTab } = useDashboard();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "👋 Hi! I'm **AURA Ops Assistant**, powered by AI. Ask me about hospital operations — ICU status, ER trends, radiology resolution times, capacity forecasts, or any operational question. I'll analyze the data and update the dashboard in real-time.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [aiMode, setAiMode] = useState(false);

  useEffect(() => {
    setAiMode(hasApiKey());
  }, [chatOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: input.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    const query = input.trim();
    setInput("");
    setIsTyping(true);

    try {
      // Build conversation history for AI context
      const history = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role as "user" | "assistant", content: m.text }));

      const response = await getAIResponse(history, query);

      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: response.text,
      };
      setMessages((prev) => [...prev, assistantMsg]);

      // Trigger dashboard actions
      if (response.highlightDept) {
        setHighlightedDept(response.highlightDept);
        setTimeout(() => setHighlightedDept(null), 6000);
      }
      if (response.chartAction === "showForecast") {
        setActiveTab("forecast");
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: "⚠️ Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickPrompt = async (prompt: string) => {
    if (isTyping) return;
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: prompt,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const history = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role as "user" | "assistant", content: m.text }));

      const response = await getAIResponse(history, prompt);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", text: response.text },
      ]);
      if (response.highlightDept) {
        setHighlightedDept(response.highlightDept);
        setTimeout(() => setHighlightedDept(null), 6000);
      }
      if (response.chartAction === "showForecast") setActiveTab("forecast");
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", text: "⚠️ Something went wrong." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!chatOpen) return null;

  return (
    <div className="fixed right-4 top-20 bottom-4 w-[380px] z-50 flex flex-col animate-slide-up overflow-hidden bg-[#0a0a0a] border border-white/[0.08] rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-[#111111] rounded-t-2xl">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-aura-violet/10">
            <Sparkles className="w-4 h-4 text-aura-violet" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-1.5">
              Ask Ops
              {aiMode ? (
                <span className="neon-badge neon-badge-green text-[8px] py-0 px-1.5 flex items-center gap-0.5">
                  <Zap className="w-2.5 h-2.5" /> AI
                </span>
              ) : (
                <span className="neon-badge neon-badge-cyan text-[8px] py-0 px-1.5 flex items-center gap-0.5">
                  <Cpu className="w-2.5 h-2.5" /> SMART
                </span>
              )}
            </h3>
            <p className="text-[10px] text-aura-text-dim">
              {aiMode ? "Powered by Groq LLM" : "AI Operations Assistant"}
            </p>
          </div>
        </div>
        <button
          onClick={() => setChatOpen(false)}
          className="p-1.5 rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 text-aura-text-dim" />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 animate-fade-in ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.role === "assistant" && (
              <div className="shrink-0 w-6 h-6 rounded-lg bg-aura-violet/10 flex items-center justify-center mt-1">
                <Bot className="w-3.5 h-3.5 text-aura-violet" />
              </div>
            )}
            <div
              className={`max-w-[85%] px-3 py-2.5 rounded-2xl text-xs leading-relaxed ${
                msg.role === "user"
                  ? "bg-aura-cyan/10 text-aura-text-bright border border-aura-cyan/15 rounded-br-md"
                  : "bg-white/[0.04] text-aura-text border border-white/[0.06] rounded-bl-md"
              }`}
            >
              {msg.text.split("\n").map((line, i) => (
                <React.Fragment key={i}>
                  {line.startsWith("•") ? (
                    <p className="ml-2 mt-0.5">{line}</p>
                  ) : line.startsWith("⚠") || line.startsWith("🔴") ? (
                    <p className="text-aura-amber font-medium mt-1">{line}</p>
                  ) : line.includes("**") ? (
                    <p className="mt-0.5">
                      {line.split(/\*\*(.*?)\*\*/).map((part, j) =>
                        j % 2 === 1 ? (
                          <strong key={j} className="text-aura-text-bright font-semibold">
                            {part}
                          </strong>
                        ) : (
                          <span key={j}>{part}</span>
                        )
                      )}
                    </p>
                  ) : (
                    <p className={i > 0 ? "mt-1" : ""}>{line}</p>
                  )}
                </React.Fragment>
              ))}
            </div>
            {msg.role === "user" && (
              <div className="shrink-0 w-6 h-6 rounded-lg bg-aura-cyan/10 flex items-center justify-center mt-1">
                <User className="w-3.5 h-3.5 text-aura-cyan" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2 items-start animate-fade-in">
            <div className="shrink-0 w-6 h-6 rounded-lg bg-aura-violet/10 flex items-center justify-center">
              <Bot className="w-3.5 h-3.5 text-aura-violet" />
            </div>
            <div className="bg-white/[0.04] border border-white/[0.06] px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-aura-violet animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-1.5 h-1.5 rounded-full bg-aura-violet animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-1.5 h-1.5 rounded-full bg-aura-violet animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick prompts */}
      <div className="px-4 pb-2">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {["ICU status", "ER occupancy", "Radiology trends", "Capacity forecast", "Staff workload", "Bed availability"].map(
            (prompt) => (
              <button
                key={prompt}
                onClick={() => handleQuickPrompt(prompt)}
                disabled={isTyping}
                className="shrink-0 text-[10px] px-2.5 py-1.5 rounded-lg bg-[#111111] border border-white/[0.08] text-aura-text-dim hover:text-aura-violet hover:border-aura-violet/15 transition-all cursor-pointer disabled:opacity-40"
              >
                {prompt}
              </button>
            )
          )}
        </div>
      </div>

      {/* Input */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 bg-[#111111] border border-white/[0.08] rounded-xl px-3 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about hospital operations..."
            className="flex-1 bg-transparent text-xs text-aura-text placeholder:text-aura-text-dim outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-1.5 rounded-lg bg-aura-violet/10 text-aura-violet hover:bg-aura-violet/20 transition-colors disabled:opacity-30 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
