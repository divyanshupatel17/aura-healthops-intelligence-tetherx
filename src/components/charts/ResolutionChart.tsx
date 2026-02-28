"use client";

import React from "react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { resolutionTimes } from "@/data/mockHospitalData";
import { useDashboard } from "@/context/DashboardContext";

export default function ResolutionChart() {
  const { highlightedDept } = useDashboard();

  const chartData = resolutionTimes.map((d, i) => ({
    name: d.department,
    value: d.avgTime,
    fill: d.color,
    target: d.target,
    opacity: highlightedDept && highlightedDept !== d.department ? 0.3 : 1,
  }));

  const overallAvg = (
    resolutionTimes.reduce((s, d) => s + d.avgTime, 0) / resolutionTimes.length
  ).toFixed(1);

  return (
    <div className="glass-panel p-5 glow-violet">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-aura-text-bright">
          Avg. Resolution Times
        </h3>
        <p className="text-[11px] text-aura-text-dim mt-0.5">
          By department (hours)
        </p>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={220}>
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="30%"
            outerRadius="90%"
            data={chartData}
            startAngle={180}
            endAngle={-180}
            barSize={12}
          >
            <RadialBar
              dataKey="value"
              cornerRadius={6}
              background={{ fill: "rgba(255,255,255,0.03)" }}
            />
            <Tooltip
              content={({ payload }) => {
                if (!payload || payload.length === 0) return null;
                const d = payload[0].payload;
                return (
                  <div className="glass-panel p-2 !rounded-lg text-xs">
                    <p className="text-aura-text-bright font-semibold">
                      {d.name}
                    </p>
                    <p className="text-aura-text-dim">
                      Avg: {d.value} hrs · Target: {d.target} hrs
                    </p>
                  </div>
                );
              }}
            />
          </RadialBarChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-2xl font-bold text-aura-text-bright">
              {overallAvg}
            </p>
            <p className="text-[10px] text-aura-text-dim uppercase tracking-wider">
              hrs avg
            </p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-3">
        {resolutionTimes.map((d) => (
          <div
            key={d.department}
            className={`flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all duration-200 ${
              highlightedDept === d.department
                ? "bg-white/[0.06]"
                : "hover:bg-white/[0.03]"
            }`}
          >
            <div
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: d.color }}
            />
            <div className="min-w-0">
              <p className="text-[10px] text-aura-text-dim truncate">
                {d.department}
              </p>
              <p className="text-xs font-semibold text-aura-text-bright">
                {d.avgTime} hrs
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
