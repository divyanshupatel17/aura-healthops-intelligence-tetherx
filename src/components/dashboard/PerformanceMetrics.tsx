"use client";

import React from "react";
import { Gauge, Zap, TrendingUp, Users, Activity } from "lucide-react";

export default function PerformanceMetrics() {
  const metrics = [
    {
      label: "Data Latency",
      value: "<100ms",
      description: "Real-time streaming",
      icon: Zap,
      color: "#22d3ee",
      progress: 98,
    },
    {
      label: "Forecast Accuracy",
      value: "94%",
      description: "Heuristic model",
      icon: TrendingUp,
      color: "#a855f7",
      progress: 94,
    },
    {
      label: "User Satisfaction",
      value: "4.8/5",
      description: "Admin feedback",
      icon: Users,
      color: "#34d399",
      progress: 96,
    },
    {
      label: "System Uptime",
      value: "99.9%",
      description: "Last 30 days",
      icon: Activity,
      color: "#fbbf24",
      progress: 99.9,
    },
  ];

  return (
    <div className="glass-panel p-5 glow-cyan">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 rounded-lg bg-aura-cyan/10">
          <Gauge className="w-4 h-4 text-aura-cyan" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright">
            Performance Metrics
          </h3>
          <p className="text-[10px] text-aura-text-dim">
            Built for speed, scalability & impact
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="glass-panel p-3 hover:scale-[1.02] transition-all duration-300 cursor-default animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center mb-2"
                style={{ background: `${metric.color}15` }}
              >
                <Icon className="w-4 h-4" style={{ color: metric.color }} />
              </div>
              <p className="text-xl font-black tabular-nums" style={{ color: metric.color }}>
                {metric.value}
              </p>
              <p className="text-[10px] text-aura-text-bright font-semibold mb-1">
                {metric.label}
              </p>
              <p className="text-[9px] text-aura-text-dim">{metric.description}</p>

              {/* Progress Bar */}
              <div className="mt-2 h-1 bg-white/[0.05] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${metric.progress}%`,
                    background: metric.color,
                    boxShadow: `0 0 8px ${metric.color}60`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
