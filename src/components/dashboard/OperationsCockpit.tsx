"use client";

import React from "react";
import { Eye, TrendingUp, MessageSquare, Activity, Zap, Brain } from "lucide-react";

export default function OperationsCockpit() {
  const pillars = [
    {
      icon: Eye,
      title: "Real-Time Visibility",
      description: "Live monitoring of hospital-wide bed capacity and resource bottlenecks",
      color: "#22d3ee",
      gradient: "from-aura-cyan to-aura-blue",
      features: ["Instant status updates", "Cross-department view", "Resource tracking"],
    },
    {
      icon: TrendingUp,
      title: "Predictive Forecasting",
      description: "Heuristic forecasting returning 24-72 hours to prevent capacity breaches before they happen",
      color: "#a855f7",
      gradient: "from-aura-violet to-purple-600",
      features: ["72-hour projection", "Risk band analysis", "Scenario simulation"],
    },
    {
      icon: MessageSquare,
      title: "Active AI Interrogation",
      description: "Natural language ops assistant using natural language LLMs",
      color: "#34d399",
      gradient: "from-aura-green to-emerald-600",
      features: ["Natural language queries", "Context-aware insights", "Dashboard integration"],
    },
  ];

  return (
    <div className="glass-panel p-6 glow-cyan">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="p-2 rounded-xl bg-aura-cyan/10 border border-aura-cyan/20">
            <Brain className="w-6 h-6 text-aura-cyan" />
          </div>
          <h2 className="text-2xl font-black text-aura-text-bright">
            The Intelligent Operations Cockpit
          </h2>
        </div>
        <p className="text-sm text-aura-text-dim max-w-2xl mx-auto">
          A unified command center designed for zero cognitive load — admins see exact status in 5 seconds
        </p>
      </div>

      {/* Three Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <div
              key={index}
              className="relative group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Connection Lines (Desktop) */}
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-aura-border to-transparent z-0" />
              )}

              {/* Card */}
              <div className="relative glass-panel p-5 h-full transition-all duration-300 hover:scale-[1.02] cursor-default animate-slide-up">
                {/* Ambient Glow */}
                <div
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-[0.08] transition-opacity duration-500 group-hover:opacity-[0.15] pointer-events-none"
                  style={{ background: pillar.color }}
                />

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  style={{ boxShadow: `0 8px 24px ${pillar.color}40` }}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-aura-text-bright mb-2">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-aura-text-dim leading-relaxed mb-4">
                  {pillar.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {pillar.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Zap className="w-3 h-3 shrink-0" style={{ color: pillar.color }} />
                      <span className="text-[11px] text-aura-text">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(to right, transparent, ${pillar.color}55, transparent)`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-aura-border">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Activity className="w-4 h-4 text-aura-cyan" />
            <p className="text-2xl font-black text-aura-cyan">5s</p>
          </div>
          <p className="text-[10px] text-aura-text-dim uppercase tracking-wider">
            Status Comprehension
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-4 h-4 text-aura-violet" />
            <p className="text-2xl font-black text-aura-violet">72h</p>
          </div>
          <p className="text-[10px] text-aura-text-dim uppercase tracking-wider">
            Forecast Window
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Zap className="w-4 h-4 text-aura-green" />
            <p className="text-2xl font-black text-aura-green">4</p>
          </div>
          <p className="text-[10px] text-aura-text-dim uppercase tracking-wider">
            Data Sources
          </p>
        </div>
      </div>
    </div>
  );
}
