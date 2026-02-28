"use client";

import React from "react";
import { workloadDistribution } from "@/data/mockHospitalData";
import { BarChart3, TrendingUp, TrendingDown, Users } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export default function WorkloadDistribution() {
  const { highlightedDept, setHighlightedDept } = useDashboard();
  const maxRequests = Math.max(...workloadDistribution.map(d => d.activeRequests));

  return (
    <div className="glass-panel p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-aura-cyan" />
            Workload Distribution
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            Active requests, staff allocation &amp; utilization by department
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-6 rounded-sm bg-aura-cyan/30" />
            <span className="text-[9px] text-aura-text-muted">Requests</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-aura-violet" />
            <span className="text-[9px] text-aura-text-muted">Staff</span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {workloadDistribution.map((dept) => {
          const isHighlighted = highlightedDept === dept.department;
          const isOverloaded = dept.utilizationPct > 80;
          const trendUp = dept.trend.startsWith("+");

          return (
            <button
              key={dept.department}
              onClick={() => setHighlightedDept(isHighlighted ? null : dept.department)}
              className={`w-full text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer group ${
                isHighlighted
                  ? "bg-white/[0.06] border-aura-border-strong"
                  : "bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dept.color }} />
                  <span className="text-xs font-semibold text-aura-text-bright">{dept.department}</span>
                  {isOverloaded && (
                    <span className="neon-badge neon-badge-red text-[7px] py-0 px-1">HIGH</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-aura-text-muted" />
                    <span className="text-[10px] text-aura-text-dim">{dept.staffAssigned}</span>
                  </div>
                  <div className={`flex items-center gap-0.5 text-[10px] font-medium ${trendUp ? "text-aura-amber" : "text-aura-green"}`}>
                    {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {dept.trend}
                  </div>
                </div>
              </div>

              {/* Utilization Bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${dept.utilizationPct}%`,
                        backgroundColor: dept.color,
                        opacity: dept.utilizationPct > 80 ? 0.9 : 0.65,
                      }}
                    />
                  </div>
                </div>
                <span className={`text-xs font-bold min-w-[36px] text-right ${
                  dept.utilizationPct > 85 ? "text-aura-red" : dept.utilizationPct > 70 ? "text-aura-amber" : "text-aura-green"
                }`}>
                  {dept.utilizationPct}%
                </span>
              </div>

              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[9px] text-aura-text-muted">{dept.activeRequests} active requests</span>
                <span className="text-[9px] text-aura-text-muted">
                  {dept.staffAssigned} staff · {(dept.activeRequests / dept.staffAssigned).toFixed(1)} req/staff
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
