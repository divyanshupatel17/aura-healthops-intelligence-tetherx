"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { hourlyOccupancy } from "@/data/mockHospitalData";
import { useDashboard } from "@/context/DashboardContext";

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload) return null;
  return (
    <div className="glass-panel p-3 glow-cyan !rounded-xl text-xs">
      <p className="text-aura-text-bright font-semibold mb-2">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 mb-1">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: entry.color }}
          />
          <span className="text-aura-text-dim">{entry.name}:</span>
          <span className="text-aura-text-bright font-medium">
            {entry.value}%
          </span>
        </div>
      ))}
    </div>
  );
}

export default function OccupancyChart() {
  const { highlightedMetric } = useDashboard();

  return (
    <div className="glass-panel p-5 glow-cyan">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright">
            Hospital-Wide Bed Occupancy
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            Real-time occupancy across all departments (24h)
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-aura-cyan" />
            <span className="text-[11px] text-aura-text-dim">ICU</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-aura-violet" />
            <span className="text-[11px] text-aura-text-dim">ER</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-aura-green" />
            <span className="text-[11px] text-aura-text-dim">General</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={hourlyOccupancy} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
          <defs>
            <linearGradient id="gradICU" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="gradER" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#a855f7" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="gradGeneral" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#34d399" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(148, 163, 184, 0.06)"
            vertical={false}
          />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            axisLine={{ stroke: "rgba(148, 163, 184, 0.1)" }}
            tickLine={false}
            interval={3}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="icu"
            name="ICU"
            stroke="#22d3ee"
            strokeWidth={highlightedMetric === "icu" ? 3 : 2}
            fill="url(#gradICU)"
            dot={false}
            activeDot={{ r: 4, fill: "#22d3ee", stroke: "#0a0a1a", strokeWidth: 2 }}
            opacity={highlightedMetric && highlightedMetric !== "icu" ? 0.3 : 1}
          />
          <Area
            type="monotone"
            dataKey="er"
            name="ER"
            stroke="#a855f7"
            strokeWidth={highlightedMetric === "er" ? 3 : 2}
            fill="url(#gradER)"
            dot={false}
            activeDot={{ r: 4, fill: "#a855f7", stroke: "#0a0a1a", strokeWidth: 2 }}
            opacity={highlightedMetric && highlightedMetric !== "er" ? 0.3 : 1}
          />
          <Area
            type="monotone"
            dataKey="general"
            name="General"
            stroke="#34d399"
            strokeWidth={highlightedMetric === "general" ? 3 : 2}
            fill="url(#gradGeneral)"
            dot={false}
            activeDot={{ r: 4, fill: "#34d399", stroke: "#0a0a1a", strokeWidth: 2 }}
            opacity={highlightedMetric && highlightedMetric !== "general" ? 0.3 : 1}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
