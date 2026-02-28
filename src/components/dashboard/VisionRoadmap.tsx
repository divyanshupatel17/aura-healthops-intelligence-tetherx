"use client";

import React from "react";
import { Rocket, Database, Cpu, Smartphone, CheckCircle2, Clock } from "lucide-react";

export default function VisionRoadmap() {
  const phases = [
    {
      phase: 1,
      title: "Integration",
      status: "In Progress",
      icon: Database,
      color: "#22d3ee",
      description: "Direct integration with live HL7 / FHIR standard hospital APIs for real EHR data",
      timeline: "Q2 2026",
      deliverables: [
        "HL7 FHIR API integration",
        "Real-time data streaming",
        "Multi-hospital support",
        "Data validation layer",
      ],
    },
    {
      phase: 2,
      title: "True ML",
      status: "Planned",
      icon: Cpu,
      color: "#a855f7",
      description: "Replacing heuristic forecasts with a fully trained Random Forest model on historical admissions",
      timeline: "Q3 2026",
      deliverables: [
        "Random Forest forecasting",
        "Historical data training",
        "Model accuracy >90%",
        "Automated retraining",
      ],
    },
    {
      phase: 3,
      title: "Mobile",
      status: "Future",
      icon: Smartphone,
      color: "#34d399",
      description: "A dedicated iOS/Android alert app notifying Ward Managers of anomalies in real-time",
      timeline: "Q4 2026",
      deliverables: [
        "Native iOS/Android apps",
        "Push notifications",
        "Offline mode support",
        "Wearable integration",
      ],
    },
  ];

  return (
    <div className="glass-panel p-6 glow-cyan">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-gradient-to-br from-aura-cyan to-aura-violet">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-aura-text-bright">
              Beyond TetherX: <span className="text-aura-cyan">The Vision</span>
            </h2>
            <p className="text-xs text-aura-text-dim">
              From hackathon prototype to production-ready healthcare platform
            </p>
          </div>
        </div>
      </div>

      {/* Roadmap Timeline */}
      <div className="relative">
        {/* Connection Line */}
        <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-aura-cyan via-aura-violet to-aura-green opacity-20" />

        {/* Phases */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            const statusConfig = {
              "In Progress": { color: "#22d3ee", icon: Clock },
              Planned: { color: "#a855f7", icon: Clock },
              Future: { color: "#34d399", icon: Clock },
            };
            const StatusIcon = statusConfig[phase.status as keyof typeof statusConfig].icon;

            return (
              <div
                key={index}
                className="relative animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Phase Number Badge */}
                <div className="flex justify-center mb-4">
                  <div
                    className="relative w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${phase.color}20, ${phase.color}05)`,
                      border: `2px solid ${phase.color}40`,
                      boxShadow: `0 8px 24px ${phase.color}30`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: phase.color }} />
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border-2"
                      style={{
                        background: phase.color,
                        borderColor: "#06071a",
                        color: "#06071a",
                      }}
                    >
                      {phase.phase}
                    </div>
                  </div>
                </div>

                {/* Card */}
                <div className="glass-panel p-5 h-full">
                  {/* Header */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-aura-text-bright">
                        Phase {phase.phase}: {phase.title}
                      </h3>
                      <div
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider"
                        style={{
                          background: `${statusConfig[phase.status as keyof typeof statusConfig].color}15`,
                          color: statusConfig[phase.status as keyof typeof statusConfig].color,
                          border: `1px solid ${statusConfig[phase.status as keyof typeof statusConfig].color}30`,
                        }}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {phase.status}
                      </div>
                    </div>
                    <p className="text-xs text-aura-text-dim leading-relaxed">
                      {phase.description}
                    </p>
                  </div>

                  {/* Timeline */}
                  <div className="mb-3 pb-3 border-b border-aura-border">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-aura-text-muted" />
                      <span className="text-[11px] text-aura-text-dim">
                        Target: <span className="font-semibold text-aura-text">{phase.timeline}</span>
                      </span>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <p className="text-[10px] text-aura-text-muted uppercase tracking-wider mb-2 font-semibold">
                      Key Deliverables
                    </p>
                    <div className="space-y-1.5">
                      {phase.deliverables.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3 h-3 shrink-0 mt-0.5"
                            style={{ color: phase.color }}
                          />
                          <span className="text-[11px] text-aura-text">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 text-center glass-panel p-4 bg-gradient-to-r from-aura-cyan/5 via-aura-violet/5 to-aura-green/5">
        <p className="text-sm text-aura-text-bright font-semibold mb-1">
          🚀 From Prototype to Production in 2026
        </p>
        <p className="text-xs text-aura-text-dim">
          Built for TetherX, designed for the future of hospital operations
        </p>
      </div>
    </div>
  );
}
