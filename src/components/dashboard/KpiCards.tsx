"use client";

import React from "react";
import { Bed, Clock, UserPlus, Users, TrendingUp, TrendingDown } from "lucide-react";
import { kpiStats } from "@/data/mockHospitalData";

// Lightweight inline SVG sparkline
function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 100;
  const h = 32;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  });
  const polyline = pts.join(" ");
  const areaPath = `M${pts[0]} ${pts.slice(1).map((p) => `L${p}`).join(" ")} L${w},${h} L0,${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#sg-${color.replace("#", "")})`} />
      <polyline
        points={polyline}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle: string;
  trend: string;
  trendUp: boolean;
  trendIsGood: boolean;
  icon: React.ReactNode;
  accentColor: string;
  progress?: number;
  sparkData?: number[];
}

function KpiCard({
  title,
  value,
  unit,
  subtitle,
  trend,
  trendUp,
  trendIsGood,
  icon,
  accentColor,
  progress,
  sparkData,
}: KpiCardProps) {
  const trendGood = trendUp === trendIsGood;

  return (
    <div
      className="glass-panel p-5 animate-slide-up relative overflow-hidden group transition-all duration-300 hover:scale-[1.015] cursor-default"
      style={{ boxShadow: `0 0 0 1px ${accentColor}08, 0 4px 24px ${accentColor}0b` }}
    >
      {/* Ambient glow */}
      <div
        className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.12] pointer-events-none"
        style={{ background: accentColor }}
      />
      {/* Bottom shimmer on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(to right, transparent, ${accentColor}55, transparent)` }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="p-2.5 rounded-xl shrink-0 transition-transform duration-200 group-hover:scale-110"
          style={{ background: `${accentColor}12` }}
        >
          {icon}
        </div>
        <div className={`flex items-center gap-1 neon-badge ${trendGood ? "neon-badge-green" : "neon-badge-amber"}`}>
          {trendUp ? (
            <TrendingUp className="w-2.5 h-2.5" />
          ) : (
            <TrendingDown className="w-2.5 h-2.5" />
          )}
          {trend}
        </div>
      </div>

      {/* Label */}
      <p className="text-[10px] text-aura-text-dim uppercase tracking-[0.12em] font-semibold mb-1.5">
        {title}
      </p>

      {/* Value */}
      <div className="flex items-baseline gap-1.5 mb-1">
        <p className="text-3xl font-black text-aura-text-bright tabular-nums leading-none">
          {value}
        </p>
        {unit && (
          <span className="text-sm font-semibold text-aura-text-dim">{unit}</span>
        )}
      </div>
      <p className="text-[11px] text-aura-text-dim leading-relaxed">{subtitle}</p>

      {/* Mini Sparkline */}
      {sparkData && (
        <div className="mt-3 h-8 opacity-60 group-hover:opacity-90 transition-opacity">
          <Sparkline data={sparkData} color={accentColor} />
        </div>
      )}

      {/* Progress bar */}
      {progress !== undefined && (
        <div className="mt-2 h-[3px] bg-white/[0.05] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: `linear-gradient(to right, ${accentColor}99, ${accentColor})`,
              boxShadow: `0 0 6px ${accentColor}40`,
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function KpiCards() {
  const { bedCapacity, erWaitTime, dailyAdmissions, staffOnDuty } = kpiStats;

  // 7-day mock sparkline trends
  const bedSparkData = [68, 70, 65, 72, 69, 71, bedCapacity.percentage];
  const erSparkData = [28, 31, 26, 22, 27, 25, erWaitTime.current];
  const admissionsSparkData = [38, 42, 45, 40, 44, 42, dailyAdmissions.today];
  const staffSparkData = [178, 182, 180, 185, 183, 184, staffOnDuty.total];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <KpiCard
        title="Bed Capacity"
        value={`${bedCapacity.occupied}/${bedCapacity.total}`}
        subtitle={`${bedCapacity.percentage}% occupancy rate`}
        trend={bedCapacity.trend}
        trendUp={bedCapacity.trendUp}
        trendIsGood={false}
        icon={<Bed className="w-5 h-5" style={{ color: "#22d3ee" }} />}
        accentColor="#22d3ee"
        progress={bedCapacity.percentage}
        sparkData={bedSparkData}
      />
      <KpiCard
        title="ER Wait Time"
        value={erWaitTime.current}
        unit="min"
        subtitle={`Target: ${erWaitTime.target} min avg`}
        trend={erWaitTime.trend}
        trendUp={erWaitTime.trendUp}
        trendIsGood={!erWaitTime.trendUp}
        icon={<Clock className="w-5 h-5" style={{ color: "#34d399" }} />}
        accentColor="#34d399"
        progress={(erWaitTime.current / erWaitTime.target) * 100}
        sparkData={erSparkData}
      />
      <KpiCard
        title="Daily Admissions"
        value={dailyAdmissions.today}
        subtitle={`Yesterday: ${dailyAdmissions.yesterday} patients`}
        trend={dailyAdmissions.trend}
        trendUp={dailyAdmissions.trendUp}
        trendIsGood={true}
        icon={<UserPlus className="w-5 h-5" style={{ color: "#a855f7" }} />}
        accentColor="#a855f7"
        sparkData={admissionsSparkData}
      />
      <KpiCard
        title="Staff On Duty"
        value={staffOnDuty.total}
        subtitle={`${staffOnDuty.doctors} MD · ${staffOnDuty.nurses} RN · ${staffOnDuty.support} supp`}
        trend="Full"
        trendUp={true}
        trendIsGood={true}
        icon={<Users className="w-5 h-5" style={{ color: "#fbbf24" }} />}
        accentColor="#fbbf24"
        sparkData={staffSparkData}
      />
    </div>
  );
}
