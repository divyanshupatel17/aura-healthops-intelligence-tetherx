"use client";

import React from "react";
import { AlertTriangle, AlertCircle, Info, ChevronRight } from "lucide-react";
import { anomalyAlerts } from "@/data/mockHospitalData";
import { useDashboard } from "@/context/DashboardContext";

const severityConfig = {
  critical: {
    icon: AlertTriangle,
    borderClass: "border-aura-red/30",
    bgClass: "bg-aura-red/[0.06]",
    iconColor: "text-aura-red",
    badgeClass: "neon-badge-red",
    glowClass: "glow-red",
    pulseClass: "animate-pulse-glow",
  },
  warning: {
    icon: AlertCircle,
    borderClass: "border-aura-amber/25",
    bgClass: "bg-aura-amber/[0.04]",
    iconColor: "text-aura-amber",
    badgeClass: "neon-badge-amber",
    glowClass: "",
    pulseClass: "",
  },
  info: {
    icon: Info,
    borderClass: "border-aura-cyan/15",
    bgClass: "bg-aura-cyan/[0.03]",
    iconColor: "text-aura-cyan",
    badgeClass: "neon-badge-cyan",
    glowClass: "",
    pulseClass: "",
  },
};

export default function AnomalySpotlight() {
  const { setHighlightedMetric, setActiveTab } = useDashboard();

  const handleAlertClick = (metric: string) => {
    setHighlightedMetric(metric);
    setActiveTab("overview");
    // Clear highlight after 5 seconds
    setTimeout(() => setHighlightedMetric(null), 5000);
  };

  return (
    <div className="glass-panel-red p-5 glow-red">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-aura-red/10">
            <AlertTriangle className="w-4 h-4 text-aura-red" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-aura-text-bright">
              Anomaly Spotlight
            </h3>
            <p className="text-[10px] text-aura-text-dim">
              Auto-detected deviations from baselines
            </p>
          </div>
        </div>
        <span className="neon-badge neon-badge-red">
          {anomalyAlerts.filter((a) => a.severity === "critical").length} Critical
        </span>
      </div>

      <div className="space-y-3">
        {anomalyAlerts.map((alert, i) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          return (
            <button
              key={alert.id}
              onClick={() => handleAlertClick(alert.metric)}
              className={`w-full text-left p-3 rounded-xl border transition-all duration-200 hover:scale-[1.01] cursor-pointer ${config.borderClass} ${config.bgClass} ${config.glowClass} ${config.pulseClass}`}
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${config.iconColor}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-aura-text-bright">
                      {alert.title}
                    </span>
                    <span className={`neon-badge ${config.badgeClass}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-aura-text-dim leading-relaxed">
                    {alert.message}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] text-aura-text-dim">
                      {alert.department} · {alert.timestamp}
                    </span>
                    <ChevronRight className="w-3 h-3 text-aura-text-dim" />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
