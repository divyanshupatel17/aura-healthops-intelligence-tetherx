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
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { patientFlowData } from "@/data/mockHospitalData";
import { Users, TrendingUp, TrendingDown, ArrowRightLeft } from "lucide-react";

interface FlowTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function FlowTooltip({ active, payload, label }: FlowTooltipProps) {
  if (!active || !payload) return null;
  return (
    <div className="glass-panel p-3 glow-cyan !rounded-xl text-xs">
      <p className="text-aura-text-bright font-semibold mb-1">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 mb-0.5">
          <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-aura-text-dim capitalize">{entry.name}:</span>
          <span className="text-aura-text-bright font-medium">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function PatientFlowChart() {
  // Calculate summary stats
  const totalAdmissions = patientFlowData.reduce((sum, d) => sum + d.admissions, 0);
  const totalDischarges = patientFlowData.reduce((sum, d) => sum + d.discharges, 0);
  const totalTransfers = patientFlowData.reduce((sum, d) => sum + d.transfers, 0);
  const netFlow = totalAdmissions - totalDischarges;
  const avgAdmRate = (totalAdmissions / patientFlowData.length).toFixed(1);

  return (
    <div className="glass-panel p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-2">
            <Users className="w-4 h-4 text-aura-violet" />
            Patient Flow Analytics
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            12-hour admission, discharge &amp; transfer trends
          </p>
        </div>
        <div className={`neon-badge ${netFlow > 0 ? "neon-badge-amber" : "neon-badge-green"} flex items-center gap-1`}>
          {netFlow > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          Net {netFlow > 0 ? "+" : ""}{netFlow} beds
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="p-3 rounded-xl bg-aura-green/5 border border-aura-green/15">
          <p className="text-[9px] text-aura-text-muted uppercase tracking-wider">Admissions</p>
          <p className="text-xl font-black text-aura-green">{totalAdmissions}</p>
          <p className="text-[10px] text-aura-text-dim">{avgAdmRate}/hr avg</p>
        </div>
        <div className="p-3 rounded-xl bg-aura-cyan/5 border border-aura-cyan/15">
          <p className="text-[9px] text-aura-text-muted uppercase tracking-wider">Discharges</p>
          <p className="text-xl font-black text-aura-cyan">{totalDischarges}</p>
          <p className="text-[10px] text-aura-text-dim">{(totalDischarges / patientFlowData.length).toFixed(1)}/hr avg</p>
        </div>
        <div className="p-3 rounded-xl bg-aura-violet/5 border border-aura-violet/15">
          <p className="text-[9px] text-aura-text-muted uppercase tracking-wider">Transfers</p>
          <p className="text-xl font-black text-aura-violet">{totalTransfers}</p>
          <p className="text-[10px] text-aura-text-dim">inter-department</p>
        </div>
        <div className={`p-3 rounded-xl ${netFlow > 0 ? "bg-aura-amber/5 border border-aura-amber/15" : "bg-aura-green/5 border border-aura-green/15"}`}>
          <p className="text-[9px] text-aura-text-muted uppercase tracking-wider">Net Flow</p>
          <p className={`text-xl font-black ${netFlow > 0 ? "text-aura-amber" : "text-aura-green"}`}>
            {netFlow > 0 ? "+" : ""}{netFlow}
          </p>
          <p className="text-[10px] text-aura-text-dim">{netFlow > 0 ? "filling" : "clearing"}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Area Chart - Flow Over Time */}
        <div>
          <p className="text-[10px] text-aura-text-muted uppercase tracking-wider mb-2 font-semibold">
            Flow Timeline
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={patientFlowData}>
              <defs>
                <linearGradient id="flowAdm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4ebb8e" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#4ebb8e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="flowDis" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5eadb8" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#5eadb8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<FlowTooltip />} />
              <Area type="monotone" dataKey="admissions" name="Admissions" stroke="#4ebb8e" fill="url(#flowAdm)" strokeWidth={2} />
              <Area type="monotone" dataKey="discharges" name="Discharges" stroke="#5eadb8" fill="url(#flowDis)" strokeWidth={2} />
              <Area type="monotone" dataKey="transfers" name="Transfers" stroke="#9678d3" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart - Hourly Comparison */}
        <div>
          <p className="text-[10px] text-aura-text-muted uppercase tracking-wider mb-2 font-semibold">
            Hourly Net Change
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={patientFlowData.map(d => ({ ...d, net: d.admissions - d.discharges }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<FlowTooltip />} />
              <Bar dataKey="net" name="Net Change" radius={[4, 4, 0, 0]}>
                {patientFlowData.map((d, i) => (
                  <Cell
                    key={i}
                    fill={d.admissions - d.discharges > 0 ? "#d4a535" : "#4ebb8e"}
                    fillOpacity={0.7}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insight Banner */}
      <div className="mt-4 p-3 rounded-xl bg-aura-amber/5 border border-aura-amber/15 flex items-start gap-2">
        <ArrowRightLeft className="w-4 h-4 text-aura-amber shrink-0 mt-0.5" />
        <div>
          <p className="text-[11px] text-aura-amber font-semibold">Flow Insight</p>
          <p className="text-[10px] text-aura-text-dim mt-0.5">
            Admissions are outpacing discharges by {avgAdmRate} vs {(totalDischarges / patientFlowData.length).toFixed(1)} per hour.
            At current rate, net bed consumption will add ~{Math.round(netFlow * 1.5)} beds needed in next 18 hours.
          </p>
        </div>
      </div>
    </div>
  );
}
