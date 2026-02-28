"use client";

import React from "react";
import { Key, TrendingUp, Sparkles, Zap, CheckCircle2 } from "lucide-react";

export default function CompetitiveEdge() {
  const advantages = [
    {
      icon: Zap,
      title: "Minimal Cognitive Load",
      description: "Admins don't build reports, they receive answers",
      color: "#22d3ee",
      stats: "5-second status comprehension",
    },
    {
      icon: TrendingUp,
      title: "Predictive, Not Reactive",
      description: "Fixing tomorrow's overflow, today",
      color: "#a855f7",
      stats: "72-hour forecast accuracy",
    },
    {
      icon: Sparkles,
      title: "Consumer-Grade UX",
      description: "Medical software shouldn't look like it was built in 1999",
      color: "#34d399",
      stats: "Modern glassmorphism design",
    },
  ];

  return (
    <div className="glass-panel p-6 glow-violet relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-aura-violet/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-aura-violet/10 border border-aura-violet/20">
            <Key className="w-5 h-5 text-aura-violet" />
          </div>
          <h2 className="text-xl font-black text-aura-text-bright">
            Our Competitive Edge
          </h2>
        </div>
        <p className="text-sm text-aura-text-dim">
          Bridging the gap between static reports and predictive action in a single glance
        </p>
      </div>

      {/* Advantages Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {advantages.map((advantage, index) => {
          const Icon = advantage.icon;
          return (
            <div
              key={index}
              className="glass-panel p-4 hover:scale-[1.02] transition-all duration-300 cursor-default animate-slide-up"
              style={{
                animationDelay: `${index * 100}ms`,
                borderColor: `${advantage.color}15`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${advantage.color}15` }}
              >
                <Icon className="w-5 h-5" style={{ color: advantage.color }} />
              </div>
              <h3 className="text-sm font-bold text-aura-text-bright mb-1.5">
                {advantage.title}
              </h3>
              <p className="text-xs text-aura-text-dim leading-relaxed mb-2">
                {advantage.description}
              </p>
              <div
                className="text-[10px] font-semibold px-2 py-1 rounded-lg inline-block"
                style={{
                  background: `${advantage.color}10`,
                  color: advantage.color,
                  border: `1px solid ${advantage.color}25`,
                }}
              >
                {advantage.stats}
              </div>
            </div>
          );
        })}
      </div>

      {/* Key Differentiators */}
      <div className="relative z-10 glass-panel p-4 bg-white/[0.02]">
        <h3 className="text-xs font-semibold text-aura-text-bright mb-3 uppercase tracking-wider">
          Why AURA Wins
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            "Real-time data streaming vs hour-old spreadsheets",
            "Predictive forecasting vs reactive firefighting",
            "Single unified cockpit vs siloed department reports",
            "Natural language AI assistant vs manual data mining",
            "Consumer-grade UX vs legacy EHR interfaces",
            "Scenario simulation vs guesswork planning",
          ].map((point, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-aura-green shrink-0 mt-0.5" />
              <span className="text-xs text-aura-text">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
