"use client";

import React from "react";
import { shiftSchedule, kpiStats } from "@/data/mockHospitalData";
import { Clock, Users, ArrowLeftRight, Shield, CheckCircle, AlertTriangle } from "lucide-react";

const shiftTimeline = [
  { name: "Morning", time: "06:00 – 14:00", staff: 64, status: "completed" as const },
  { name: "Afternoon", time: "14:00 – 22:00", staff: 58, status: "active" as const },
  { name: "Night", time: "22:00 – 06:00", staff: 42, status: "upcoming" as const },
];

const staffByRole = [
  { role: "Doctors", count: kpiStats.staffOnDuty.doctors, icon: "🩺", color: "#5eadb8" },
  { role: "Nurses", count: kpiStats.staffOnDuty.nurses, icon: "👩‍⚕️", color: "#9678d3" },
  { role: "Support", count: kpiStats.staffOnDuty.support, icon: "🛠️", color: "#4ebb8e" },
];

const upcomingChanges = [
  { action: "Shift handover", time: shiftSchedule.changeIn, details: `${shiftSchedule.outgoing} outgoing → ${shiftSchedule.incoming} incoming`, priority: "high" as const },
  { action: "On-call activation", time: "4h 30m", details: "Dr. Martinez, Dr. Patel (ICU standby)", priority: "medium" as const },
  { action: "Staff meeting", time: "5h 15m", details: "Radiology department brief — backlog review", priority: "low" as const },
  { action: "Break rotation", time: "1h 45m", details: "ER nursing team B-shift break cycle", priority: "low" as const },
];

export default function StaffScheduling() {
  return (
    <div className="glass-panel p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-2">
            <Users className="w-4 h-4 text-aura-violet" />
            Staff Scheduling &amp; Coverage
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            Current shift status, coverage metrics &amp; upcoming transitions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`neon-badge ${shiftSchedule.coverage >= 90 ? "neon-badge-green" : "neon-badge-amber"}`}>
            {shiftSchedule.coverage}% Coverage
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Shift Timeline */}
        <div className="xl:col-span-2">
          <p className="text-[10px] text-aura-text-muted uppercase tracking-wider mb-3 font-semibold">
            Shift Timeline
          </p>
          <div className="space-y-2">
            {shiftTimeline.map((shift) => (
              <div
                key={shift.name}
                className={`p-3 rounded-xl border transition-all ${
                  shift.status === "active"
                    ? "bg-aura-violet/5 border-aura-violet/20 glow-violet"
                    : shift.status === "completed"
                    ? "bg-white/[0.02] border-white/[0.05] opacity-60"
                    : "bg-white/[0.02] border-white/[0.05]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      shift.status === "active"
                        ? "bg-aura-violet/15"
                        : shift.status === "completed"
                        ? "bg-aura-green/10"
                        : "bg-white/[0.04]"
                    }`}>
                      {shift.status === "active" ? (
                        <Clock className="w-4 h-4 text-aura-violet" />
                      ) : shift.status === "completed" ? (
                        <CheckCircle className="w-4 h-4 text-aura-green" />
                      ) : (
                        <Clock className="w-4 h-4 text-aura-text-muted" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-aura-text-bright flex items-center gap-2">
                        {shift.name} Shift
                        {shift.status === "active" && (
                          <span className="neon-badge neon-badge-violet text-[7px] py-0">ACTIVE</span>
                        )}
                      </p>
                      <p className="text-[10px] text-aura-text-dim">{shift.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-aura-text-bright">{shift.staff}</p>
                    <p className="text-[9px] text-aura-text-muted">staff</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Handover Alert */}
          <div className="mt-3 p-3 rounded-xl bg-aura-amber/5 border border-aura-amber/15 flex items-center gap-3">
            <ArrowLeftRight className="w-4 h-4 text-aura-amber shrink-0" />
            <div className="flex-1">
              <p className="text-[11px] text-aura-amber font-semibold">Shift Handover in {shiftSchedule.changeIn}</p>
              <p className="text-[10px] text-aura-text-dim">
                {shiftSchedule.outgoing} staff leaving · {shiftSchedule.incoming} incoming · Coverage gap: {shiftSchedule.outgoing - shiftSchedule.incoming} positions
              </p>
            </div>
          </div>
        </div>

        {/* Staff Breakdown + Upcoming */}
        <div className="space-y-4">
          {/* Role Breakdown */}
          <div>
            <p className="text-[10px] text-aura-text-muted uppercase tracking-wider mb-3 font-semibold">
              On Duty by Role
            </p>
            <div className="space-y-2">
              {staffByRole.map((role) => (
                <div key={role.role} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{role.icon}</span>
                      <span className="text-xs text-aura-text">{role.role}</span>
                    </div>
                    <span className="text-sm font-bold" style={{ color: role.color }}>{role.count}</span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-white/[0.06] mt-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(role.count / kpiStats.staffOnDuty.total) * 100}%`,
                        backgroundColor: role.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <p className="text-[10px] text-aura-text-muted uppercase tracking-wider mb-3 font-semibold">
              Upcoming Events
            </p>
            <div className="space-y-1.5">
              {upcomingChanges.map((change, i) => (
                <div key={i} className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-[10px] font-semibold text-aura-text-bright">{change.action}</span>
                    <span className="text-[9px] text-aura-text-muted">in {change.time}</span>
                  </div>
                  <p className="text-[9px] text-aura-text-dim">{change.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
