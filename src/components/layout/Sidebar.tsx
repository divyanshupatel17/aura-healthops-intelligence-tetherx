"use client";

import React from "react";
import {
  LayoutDashboard,
  TrendingUp,
  AlertTriangle,
  Activity,
  Settings,
  Zap,
  ChevronRight,
  Info,
  BarChart3,
  BedDouble,
  Users,
} from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, description: "KPIs & live charts" },
  { id: "forecast", label: "Forecast", icon: TrendingUp, description: "72-hour projection" },
  { id: "anomalies", label: "Anomalies", icon: AlertTriangle, description: "Detected deviations", badge: "2" },
  { id: "analytics", label: "Analytics", icon: BarChart3, description: "Deep-dive analysis", badge: "NEW" },
  { id: "beds", label: "Bed Mgmt", icon: BedDouble, description: "Capacity tracking" },
  { id: "staffing", label: "Staffing", icon: Users, description: "Shift & coverage" },
];

const secondaryItems = [
  { id: "activity", label: "Activity Log", icon: Activity },
  { id: "about", label: "About AURA", icon: Info },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const { activeTab, setActiveTab } = useDashboard();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[220px] glass-panel rounded-none border-r border-t-0 border-b-0 border-l-0 border-aura-border z-40 flex flex-col">
      {/* Logo / Brand */}
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-aura-cyan to-aura-violet flex items-center justify-center shrink-0 shadow-lg shadow-aura-cyan/20">
            <Zap className="w-5 h-5 text-white drop-shadow" />
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-aura-green border-2 border-aura-bg animate-pulse-glow" />
          </div>
          <div>
            <h1 className="text-[15px] font-black text-aura-text-bright tracking-tight leading-none">
              AURA
            </h1>
            <p className="text-[9px] text-aura-text-dim tracking-[0.18em] uppercase mt-0.5 font-medium">
              HealthOps
            </p>
          </div>
        </div>

        {/* Live Status Badge */}
        <div className="mt-4 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-aura-green-dim border border-aura-green/20">
          <span className="w-1.5 h-1.5 rounded-full bg-aura-green animate-pulse-glow shrink-0" />
          <span className="text-[10px] text-aura-green font-semibold tracking-wide">LIVE · Metro General</span>
        </div>
      </div>

      {/* Divider */}
      <div className="section-divider mx-4 mb-3" />

      {/* Primary Nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        <p className="text-[9px] text-aura-text-muted uppercase tracking-[0.15em] px-2 mb-2 font-semibold">
          Dashboard
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer group relative ${
                active
                  ? "bg-aura-cyan-dim text-aura-cyan border border-aura-border"
                  : "text-aura-text-dim hover:text-aura-text hover:bg-white/[0.04]"
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 ${
                  active ? "text-aura-cyan" : "group-hover:scale-110"
                }`}
              />
              <span className="flex-1 text-left text-[13px]">{item.label}</span>
              {item.badge && !active && (
                <span className={`text-[9px] font-bold rounded-full px-1.5 py-0.5 ${
                  item.badge === "NEW"
                    ? "bg-aura-violet/15 text-aura-violet border border-aura-violet/25"
                    : "bg-aura-red/15 text-aura-red border border-aura-red/25"
                }`}>
                  {item.badge}
                </span>
              )}
              {active && (
                <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
              )}
            </button>
          );
        })}

        <div className="section-divider my-3 mx-2" />

        <p className="text-[9px] text-aura-text-muted uppercase tracking-[0.15em] px-2 mb-2 font-semibold">
          System
        </p>
        {secondaryItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 cursor-pointer group ${
                active
                  ? "bg-aura-violet-dim text-aura-violet border border-aura-border-violet"
                  : "text-aura-text-dim hover:text-aura-text hover:bg-white/[0.04]"
              }`}
            >
              <Icon className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 ${active ? "" : "group-hover:scale-110"}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom Status Panel */}
      <div className="px-3 pb-4">
        <div className="glass-panel p-3.5 rounded-xl border-aura-green/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold text-aura-text-dim uppercase tracking-wide">System</span>
            <span className="text-[9px] text-aura-green font-bold">ONLINE</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-[9px] text-aura-text-muted">Data stream</span>
              <span className="text-[9px] text-aura-cyan font-medium">Live</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[9px] text-aura-text-muted">Last sync</span>
              <span className="text-[9px] text-aura-text-dim">2s ago</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[9px] text-aura-text-muted">Alert engine</span>
              <span className="text-[9px] text-aura-green font-medium">Active</span>
            </div>
          </div>
        </div>

        {/* Version */}
        <p className="text-[9px] text-aura-text-muted text-center mt-3 tracking-wide">
          v1.0 · TetherX 2026
        </p>
      </div>
    </aside>
  );
}
