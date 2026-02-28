"use client";

import React, { useEffect, useState } from "react";
import { Bell, MessageSquare, Search, Wifi, ChevronDown } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export default function Topbar() {
  const { chatOpen, setChatOpen } = useDashboard();
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [alertCount] = useState(3);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
      setDate(
        now.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <header className="fixed top-0 left-[220px] right-0 h-16 glass-panel rounded-none border-t-0 border-r-0 border-l-0 border-b border-aura-border z-30 flex items-center justify-between px-6">
      {/* Left — Hospital Identity */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-aura-green animate-pulse-glow" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-aura-text-bright leading-none">
              Metro General Hospital
            </h2>
            <p className="text-[10px] text-aura-text-dim mt-0.5 flex items-center gap-1">
              <Wifi className="w-3 h-3" />
              Administrative Operations Dashboard
            </p>
          </div>
        </div>
        <div className="h-8 w-px bg-aura-border" />
        <div className="neon-badge neon-badge-cyan text-[9px]">
          HACKATHON DEMO
        </div>
      </div>

      {/* Center — Search */}
      <div className="flex items-center gap-2 bg-white/[0.035] border border-aura-border rounded-xl px-3.5 py-2 w-72 transition-all duration-200 hover:border-aura-border-strong focus-within:border-aura-cyan/30 focus-within:bg-white/[0.05]">
        <Search className="w-3.5 h-3.5 text-aura-text-muted shrink-0" />
        <input
          type="text"
          placeholder="Search metrics, departments, alerts..."
          className="bg-transparent text-xs text-aura-text placeholder:text-aura-text-muted outline-none flex-1"
        />
        <kbd className="text-[9px] text-aura-text-muted bg-white/[0.05] px-1.5 py-0.5 rounded border border-white/[0.08] hidden md:block">
          ⌘K
        </kbd>
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-3">
        {/* Live Clock */}
        <div className="text-right hidden lg:block">
          <p className="text-xs text-aura-cyan font-mono tabular-nums font-semibold tracking-wide">
            {time}
          </p>
          <p className="text-[9px] text-aura-text-muted">{date}</p>
        </div>

        <div className="h-6 w-px bg-aura-border" />

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-white/[0.05] transition-colors group cursor-pointer">
          <Bell className="w-[18px] h-[18px] text-aura-text-dim group-hover:text-aura-text transition-colors" />
          {alertCount > 0 && (
            <span className="absolute top-1 right-1 min-w-[16px] h-4 rounded-full bg-aura-red flex items-center justify-center text-[8px] font-bold text-white animate-pulse-glow px-0.5">
              {alertCount}
            </span>
          )}
        </button>

        {/* Ask Ops Chat Button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
            chatOpen
              ? "bg-aura-violet-dim text-aura-violet border border-aura-border-violet glow-violet"
              : "bg-white/[0.04] text-aura-text-dim hover:text-aura-violet hover:bg-aura-violet-dim border border-aura-border hover:border-aura-border-violet"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="hidden sm:block">Ask Ops</span>
          <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${chatOpen ? "rotate-180" : ""}`} />
        </button>
      </div>
    </header>
  );
}
