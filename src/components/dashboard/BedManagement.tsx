"use client";

import React from "react";
import { bedBreakdown, kpiStats } from "@/data/mockHospitalData";
import { BedDouble, AlertTriangle, CheckCircle } from "lucide-react";

export default function BedManagement() {
  const totalBeds = bedBreakdown.reduce((s, b) => s + b.total, 0);
  const totalOccupied = bedBreakdown.reduce((s, b) => s + b.occupied, 0);
  const overallPct = Math.round((totalOccupied / totalBeds) * 100);

  return (
    <div className="glass-panel p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-aura-green" />
            Bed Capacity Management
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            Real-time bed utilization across all units
          </p>
        </div>
        <div className="text-right">
          <p className="text-lg font-black text-aura-text-bright">{totalOccupied}/{totalBeds}</p>
          <p className="text-[10px] text-aura-text-dim">beds in use ({overallPct}%)</p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="mb-5">
        <div className="w-full h-3 rounded-full bg-white/[0.06] overflow-hidden flex">
          {bedBreakdown.map((unit) => (
            <div
              key={unit.unit}
              className="h-full transition-all duration-700 first:rounded-l-full last:rounded-r-full"
              style={{
                width: `${(unit.occupied / totalBeds) * 100}%`,
                backgroundColor: unit.color,
                opacity: 0.75,
              }}
              title={`${unit.unit}: ${unit.occupied} beds`}
            />
          ))}
        </div>
        <div className="flex items-center gap-4 mt-2 flex-wrap">
          {bedBreakdown.map((unit) => (
            <div key={unit.unit} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: unit.color }} />
              <span className="text-[9px] text-aura-text-muted">{unit.unit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Unit Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {bedBreakdown.map((unit) => {
          const pct = Math.round((unit.occupied / unit.total) * 100);
          const isCritical = pct >= 90;
          const isWarning = pct >= 75 && pct < 90;
          const available = unit.total - unit.occupied;

          return (
            <div
              key={unit.unit}
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
                isCritical
                  ? "bg-aura-red/5 border-aura-red/20"
                  : isWarning
                  ? "bg-aura-amber/5 border-aura-amber/15"
                  : "bg-white/[0.02] border-white/[0.06]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-aura-text-bright">{unit.unit}</span>
                {isCritical ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-aura-red animate-pulse-glow" />
                ) : (
                  <CheckCircle className="w-3.5 h-3.5 text-aura-green" />
                )}
              </div>

              {/* Visual Bed Grid */}
              <div className="flex flex-wrap gap-0.5 mb-2">
                {Array.from({ length: unit.total }, (_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-sm transition-all duration-300 ${
                      i < unit.occupied
                        ? isCritical
                          ? "bg-aura-red/70"
                          : isWarning
                          ? "bg-aura-amber/60"
                          : "opacity-70"
                        : "bg-white/[0.08]"
                    }`}
                    style={i < unit.occupied ? { backgroundColor: unit.color, opacity: isCritical ? 0.85 : 0.65 } : undefined}
                  />
                ))}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-[9px] text-aura-text-muted">Occupied</span>
                  <span className="text-[9px] text-aura-text-bright font-semibold">{unit.occupied}/{unit.total}</span>
                </div>
                <div className="w-full h-1 rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, backgroundColor: unit.color }}
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-[9px] text-aura-text-muted">Available</span>
                  <span className={`text-[9px] font-semibold ${available <= 3 ? "text-aura-red" : "text-aura-green"}`}>
                    {available} beds
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alert Banner */}
      {bedBreakdown.some(u => (u.occupied / u.total) >= 0.9) && (
        <div className="mt-4 p-3 rounded-xl bg-aura-red/5 border border-aura-red/15 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-aura-red shrink-0 mt-0.5 animate-pulse-glow" />
          <div>
            <p className="text-[11px] text-aura-red font-semibold">Capacity Alert</p>
            <p className="text-[10px] text-aura-text-dim mt-0.5">
              {bedBreakdown.filter(u => (u.occupied / u.total) >= 0.9).map(u => u.unit).join(", ")} at ≥90% capacity.
              Consider activating overflow protocols and expediting pending discharges.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
