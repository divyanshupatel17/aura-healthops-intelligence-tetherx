"use client";

import React, { useMemo } from "react";
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  ReferenceArea,
} from "recharts";
import { forecastData } from "@/data/mockHospitalData";
import { useDashboard } from "@/context/DashboardContext";
import { AlertTriangle, TrendingUp } from "lucide-react";

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string; dataKey: string; payload?: { isHistorical?: boolean } }>;
  label?: string;
}

function ForecastTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null;
  const point = payload[0]?.payload;
  return (
    <div className="glass-panel p-3 glow-cyan !rounded-xl text-xs">
      <p className="text-aura-text-bright font-semibold mb-1">
        {label} {point?.isHistorical ? "(Historical)" : "(Projected)"}
      </p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 mb-0.5">
          <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-aura-text-dim">{entry.name}:</span>
          <span className="text-aura-text-bright font-medium">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

export default function ForecastChart() {
  const { scenarioSpike, setScenarioSpike } = useDashboard();

  // Apply scenario spike to forecast data
  const adjustedData = useMemo(() => {
    return forecastData.map((d) => {
      if (d.isHistorical) {
        return {
          ...d,
          icuAdj: d.icu,
          erAdj: d.er,
          generalAdj: d.general,
        };
      }
      const spikeMultiplier = scenarioSpike / 100;
      return {
        ...d,
        icuAdj: Math.round(
          Math.min(d.icu * (1 + spikeMultiplier * (d.icuSpikeMultiplier - 1) * 2.5), 100)
        ),
        erAdj: Math.round(
          Math.min(d.er * (1 + spikeMultiplier * (d.erSpikeMultiplier - 1) * 2), 100)
        ),
        generalAdj: Math.round(
          Math.min(d.general * (1 + spikeMultiplier * (d.generalSpikeMultiplier - 1) * 2), 100)
        ),
      };
    });
  }, [scenarioSpike]);

  // Detect breach
  const breachDetected = adjustedData.some(
    (d) => !d.isHistorical && (d.icuAdj > 90 || d.erAdj > 95)
  );
  const breachPoint = adjustedData.find(
    (d) => !d.isHistorical && d.icuAdj > 90
  );

  return (
    <div className="glass-panel p-5 glow-cyan">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-aura-cyan" />
            Predictive Capacity Forecast
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            72-hour timeline · Historical + Projected occupancy
          </p>
        </div>
        {breachDetected && (
          <div className="neon-badge neon-badge-red animate-pulse-glow flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            BREACH PROJECTED
          </div>
        )}
      </div>

      {/* Scenario Slider */}
      <div className="glass-panel p-4 mb-4 !rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs font-semibold text-aura-text-bright">
              Scenario Simulator
            </p>
            <p className="text-[10px] text-aura-text-dim">
              Simulate an admission spike to see projected impact
            </p>
          </div>
          <div className="text-right">
            <span className={`text-lg font-bold ${
              scenarioSpike > 30 ? "text-aura-red" : scenarioSpike > 15 ? "text-aura-amber" : "text-aura-green"
            }`}>
              +{scenarioSpike}%
            </span>
            <p className="text-[10px] text-aura-text-dim">admission spike</p>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={50}
          step={1}
          value={scenarioSpike}
          onChange={(e) => setScenarioSpike(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-aura-text-dim">Baseline (0%)</span>
          <span className="text-[9px] text-aura-text-dim">Crisis (+50%)</span>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={adjustedData} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
          <defs>
            <linearGradient id="forecastICU" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="forecastER" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#a855f7" stopOpacity={0.0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" vertical={false} />

          {/* Risk Bands */}
          <ReferenceArea y1={0} y2={75} fill="#34d399" fillOpacity={0.03} />
          <ReferenceArea y1={75} y2={90} fill="#fbbf24" fillOpacity={0.04} />
          <ReferenceArea y1={90} y2={100} fill="#f87171" fillOpacity={0.06} />

          {/* Risk band labels are via reference lines */}
          <ReferenceLine y={75} stroke="#34d399" strokeDasharray="4 4" strokeOpacity={0.3}>
          </ReferenceLine>
          <ReferenceLine y={90} stroke="#f87171" strokeDasharray="4 4" strokeOpacity={0.4}>
          </ReferenceLine>

          {/* NOW line */}
          <ReferenceLine
            x="NOW"
            stroke="#22d3ee"
            strokeWidth={2}
            strokeDasharray="3 3"
            label={{
              value: "NOW",
              position: "top",
              fill: "#22d3ee",
              fontSize: 10,
              fontWeight: 600,
            }}
          />

          <XAxis
            dataKey="time"
            tick={{ fontSize: 9, fill: "#94a3b8" }}
            axisLine={{ stroke: "rgba(148,163,184,0.1)" }}
            tickLine={false}
            interval={8}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip content={<ForecastTooltip />} />

          <Area
            type="monotone"
            dataKey="icuAdj"
            name="ICU"
            stroke="#22d3ee"
            strokeWidth={2}
            fill="url(#forecastICU)"
            dot={false}
            activeDot={{ r: 4, fill: "#22d3ee", stroke: "#0a0a1a", strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="erAdj"
            name="ER"
            stroke="#a855f7"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#a855f7", stroke: "#0a0a1a", strokeWidth: 2 }}
            strokeDasharray="0"
          />
          <Line
            type="monotone"
            dataKey="generalAdj"
            name="General"
            stroke="#34d399"
            strokeWidth={1.5}
            dot={false}
            activeDot={{ r: 3, fill: "#34d399", stroke: "#0a0a1a", strokeWidth: 2 }}
            strokeDasharray="4 4"
          />
        </ComposedChart>
      </ResponsiveContainer>

      {/* Risk Band Legend */}
      <div className="flex items-center gap-6 mt-3 px-2">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-aura-green/20 border border-aura-green/30" />
          <span className="text-[10px] text-aura-text-dim">Safe (&lt;75%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-aura-amber/20 border border-aura-amber/30" />
          <span className="text-[10px] text-aura-text-dim">Warning (75-90%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-aura-red/20 border border-aura-red/30" />
          <span className="text-[10px] text-aura-text-dim">Breach (&gt;90%)</span>
        </div>
        {breachPoint && (
          <span className="text-[10px] text-aura-red font-semibold ml-auto">
            ⚠ ICU breach at {breachPoint.time}
          </span>
        )}
      </div>
    </div>
  );
}
