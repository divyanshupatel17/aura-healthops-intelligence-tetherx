"use client";

import React from "react";
import { departmentHealth } from "@/data/mockHospitalData";
import { useDashboard } from "@/context/DashboardContext";
import { Shield, AlertTriangle, CheckCircle, XCircle, Users, Clock, Activity } from "lucide-react";

const statusConfig = {
  healthy: { color: "aura-green", icon: CheckCircle, label: "HEALTHY" },
  warning: { color: "aura-amber", icon: AlertTriangle, label: "WARNING" },
  critical: { color: "aura-red", icon: XCircle, label: "CRITICAL" },
};

export default function DepartmentHealth() {
  const { highlightedDept, setHighlightedDept } = useDashboard();

  return (
    <div className="glass-panel p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-2">
            <Shield className="w-4 h-4 text-aura-cyan" />
            Department Health Scores
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            AI-computed health index per department · Updated every 5 min
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(["healthy", "warning", "critical"] as const).map((s) => {
            const cfg = statusConfig[s];
            return (
              <div key={s} className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full bg-${cfg.color}`} />
                <span className="text-[9px] text-aura-text-muted uppercase">{cfg.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {departmentHealth.map((dept) => {
          const cfg = statusConfig[dept.status];
          const StatusIcon = cfg.icon;
          const isHighlighted = highlightedDept === dept.name;

          return (
            <button
              key={dept.name}
              onClick={() => setHighlightedDept(isHighlighted ? null : dept.name)}
              className={`text-left p-4 rounded-xl border transition-all duration-300 cursor-pointer group ${
                isHighlighted
                  ? `bg-${cfg.color}/5 border-${cfg.color}/30 glow-${cfg.color === "aura-amber" ? "cyan" : cfg.color === "aura-green" ? "green" : "red"}`
                  : "bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04]"
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <StatusIcon className={`w-4 h-4 text-${cfg.color}`} />
                  <span className="text-xs font-semibold text-aura-text-bright">{dept.name}</span>
                </div>
                <span className={`neon-badge neon-badge-${cfg.color === "aura-green" ? "green" : cfg.color === "aura-amber" ? "amber" : "red"} text-[8px]`}>
                  {cfg.label}
                </span>
              </div>

              {/* Health Score Bar */}
              <div className="mb-3">
                <div className="flex items-end justify-between mb-1">
                  <span className="text-[10px] text-aura-text-dim">Health Score</span>
                  <span className={`text-lg font-black text-${cfg.color}`}>{dept.healthScore}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-${cfg.color} transition-all duration-700`}
                    style={{ width: `${dept.healthScore}%` }}
                  />
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-aura-text-muted" />
                  <div>
                    <p className="text-[9px] text-aura-text-muted">Occupancy</p>
                    <p className="text-[11px] font-semibold text-aura-text-bright">{dept.metrics.occupancy}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-aura-text-muted" />
                  <div>
                    <p className="text-[9px] text-aura-text-muted">Avg Wait</p>
                    <p className="text-[11px] font-semibold text-aura-text-bright">{dept.metrics.avgWait}m</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-aura-text-muted" />
                  <div>
                    <p className="text-[9px] text-aura-text-muted">Staff Ratio</p>
                    <p className="text-[11px] font-semibold text-aura-text-bright">{dept.metrics.staffRatio}x</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3 text-aura-text-muted" />
                  <div>
                    <p className="text-[9px] text-aura-text-muted">Pending</p>
                    <p className="text-[11px] font-semibold text-aura-text-bright">{dept.metrics.pendingRequests}</p>
                  </div>
                </div>
              </div>

              {/* Issues */}
              {dept.issues.length > 0 && (
                <div className="mt-3 pt-2 border-t border-white/[0.04]">
                  {dept.issues.map((issue, i) => (
                    <p key={i} className={`text-[10px] text-${cfg.color} flex items-center gap-1 mt-0.5`}>
                      <span>•</span> {issue}
                    </p>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
