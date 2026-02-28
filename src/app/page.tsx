"use client";

import React from "react";
import { DashboardProvider, useDashboard } from "@/context/DashboardContext";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import KpiCards from "@/components/dashboard/KpiCards";
import OccupancyChart from "@/components/charts/OccupancyChart";
import ResolutionChart from "@/components/charts/ResolutionChart";
import ForecastChart from "@/components/charts/ForecastChart";
import AnomalySpotlight from "@/components/dashboard/AnomalySpotlight";
import AskOpsChat from "@/components/dashboard/AskOpsChat";
import OperationsCockpit from "@/components/dashboard/OperationsCockpit";
import CompetitiveEdge from "@/components/dashboard/CompetitiveEdge";
import VisionRoadmap from "@/components/dashboard/VisionRoadmap";
import PerformanceMetrics from "@/components/dashboard/PerformanceMetrics";
import AIInsights from "@/components/dashboard/AIInsights";
import DepartmentHealth from "@/components/dashboard/DepartmentHealth";
import PatientFlowChart from "@/components/dashboard/PatientFlowChart";
import BedManagement from "@/components/dashboard/BedManagement";
import WorkloadDistribution from "@/components/dashboard/WorkloadDistribution";
import StaffScheduling from "@/components/dashboard/StaffScheduling";
import AISettings from "@/components/dashboard/AISettings";

function DashboardContent() {
  const { activeTab } = useDashboard();

  return (
    <div className="ml-[220px] pt-16 min-h-screen">
      <main className="p-6 space-y-6">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-aura-green animate-pulse-glow" />
                  <span className="text-[10px] text-aura-green font-semibold uppercase tracking-wider">Live Data</span>
                </div>
                <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                  Unified Operations Overview
                </h1>
                <p className="text-xs text-aura-text-dim mt-1">
                  Real-time hospital performance at a glance · Streaming from 4 departments
                </p>
              </div>
              <div className="hidden lg:flex items-center gap-3">
                <div className="glass-panel px-3 py-2 text-center">
                  <p className="text-[9px] text-aura-text-muted uppercase tracking-wider">Dept. Active</p>
                  <p className="text-base font-black text-aura-cyan">4</p>
                </div>
                <div className="glass-panel px-3 py-2 text-center">
                  <p className="text-[9px] text-aura-text-muted uppercase tracking-wider">Open Alerts</p>
                  <p className="text-base font-black text-aura-red">3</p>
                </div>
                <div className="glass-panel px-3 py-2 text-center">
                  <p className="text-[9px] text-aura-text-muted uppercase tracking-wider">Uptime</p>
                  <p className="text-base font-black text-aura-green">99.9%</p>
                </div>
              </div>
            </div>

            {/* Operations Cockpit - Featured Section */}
            <OperationsCockpit />

            {/* KPI Cards */}
            <KpiCards />

            {/* Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <OccupancyChart />
              </div>
              <div>
                <ResolutionChart />
              </div>
            </div>

            {/* Anomaly Panel */}
            <AnomalySpotlight />

            {/* AI-Generated Insights */}
            <AIInsights />

            {/* Performance Metrics */}
            <PerformanceMetrics />
          </div>
        )}

        {/* Forecast Tab */}
        {activeTab === "forecast" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="neon-badge neon-badge-violet">AI-Powered</span>
              </div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                Predictive Capacity Forecast
              </h1>
              <p className="text-xs text-aura-text-dim mt-1">
                72-hour projection with admission-spike scenario simulation · Heuristic forecasting engine
              </p>
            </div>

            <ForecastChart />

            {/* Supplementary Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass-panel p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-aura-green" />
                  <span className="text-xs font-semibold text-aura-green">SAFE CAPACITY</span>
                </div>
                <p className="text-2xl font-bold text-aura-text-bright">75%</p>
                <p className="text-[10px] text-aura-text-dim mt-1">
                  Threshold for comfortable operations
                </p>
              </div>
              <div className="glass-panel p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-aura-amber" />
                  <span className="text-xs font-semibold text-aura-amber">WARNING ZONE</span>
                </div>
                <p className="text-2xl font-bold text-aura-text-bright">75-90%</p>
                <p className="text-[10px] text-aura-text-dim mt-1">
                  Activate contingency staffing protocols
                </p>
              </div>
              <div className="glass-panel p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-aura-red animate-pulse-glow" />
                  <span className="text-xs font-semibold text-aura-red">BREACH RISK</span>
                </div>
                <p className="text-2xl font-bold text-aura-text-bright">&gt;90%</p>
                <p className="text-[10px] text-aura-text-dim mt-1">
                  Immediate overflow activation required
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Anomalies Tab */}
        {activeTab === "anomalies" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-aura-red animate-pulse-glow" />
                <span className="text-[10px] text-aura-red font-semibold uppercase tracking-wider">2 Critical Active</span>
              </div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                Anomaly & Bottleneck Spotlight
              </h1>
              <p className="text-xs text-aura-text-dim mt-1">
                AI-detected deviations from 7-day historical baselines · Auto-recalibrated every 30 min
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <AnomalySpotlight />
              <div className="glass-panel p-5">
                <h3 className="text-sm font-semibold text-aura-text-bright mb-3">
                  Department Performance
                </h3>
                <p className="text-[11px] text-aura-text-dim mb-4">
                  Resolution times vs targets across all departments
                </p>
                <ResolutionChart />
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="neon-badge neon-badge-cyan">Deep Dive</span>
              </div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                Operations Analytics
              </h1>
              <p className="text-xs text-aura-text-dim mt-1">
                Department health, patient flow, workload distribution &amp; AI-powered insights
              </p>
            </div>

            {/* Department Health */}
            <DepartmentHealth />

            {/* Patient Flow + Workload Side by Side */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <PatientFlowChart />
              <WorkloadDistribution />
            </div>
          </div>
        )}

        {/* Beds Tab */}
        {activeTab === "beds" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-aura-green animate-pulse-glow" />
                <span className="text-[10px] text-aura-green font-semibold uppercase tracking-wider">Real-Time</span>
              </div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                Bed Capacity Management
              </h1>
              <p className="text-xs text-aura-text-dim mt-1">
                Visual bed utilization tracking across all hospital units · Updated in real-time
              </p>
            </div>

            <BedManagement />

            {/* Occupancy Chart for context */}
            <OccupancyChart />
          </div>
        )}

        {/* Staffing Tab */}
        {activeTab === "staffing" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="neon-badge neon-badge-violet">Live</span>
              </div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                Staff Scheduling &amp; Coverage
              </h1>
              <p className="text-xs text-aura-text-dim mt-1">
                Shift management, coverage analysis &amp; workforce optimization
              </p>
            </div>

            <StaffScheduling />

            <WorkloadDistribution />
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === "activity" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                Activity Log
              </h1>
              <p className="text-xs text-aura-text-dim mt-1">
                Real-time operations events · Streaming from all departments
              </p>
            </div>

            <div className="glass-panel p-5 space-y-4">
              {[
                { time: "2 min ago", event: "ICU Bed 14 — Patient discharged, bed marked for cleaning", type: "info" },
                { time: "8 min ago", event: "ER Triage — 2 new critical patients admitted", type: "warning" },
                { time: "15 min ago", event: "Radiology — CT Scanner 2 back online after maintenance", type: "success" },
                { time: "22 min ago", event: "Pharmacy — Medication order #4521 flagged for review", type: "warning" },
                { time: "30 min ago", event: "General Ward — Night shift handover completed", type: "info" },
                { time: "45 min ago", event: "Lab — Blood work batch #89 results uploaded", type: "success" },
                { time: "1 hr ago", event: "System — Anomaly detection model recalibrated", type: "info" },
                { time: "1.5 hrs ago", event: "ICU — Ventilator alert for Bed 7, resolved by nursing staff", type: "warning" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 pb-3 border-b border-white/[0.04] last:border-0">
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    item.type === "warning" ? "bg-aura-amber" : item.type === "success" ? "bg-aura-green" : "bg-aura-cyan"
                  }`} />
                  <div className="flex-1">
                    <p className="text-xs text-aura-text">{item.event}</p>
                    <p className="text-[10px] text-aura-text-dim mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* About Tab */}
        {activeTab === "about" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">
                About AURA
              </h1>
              <p className="text-xs text-aura-text-dim mt-1">
                From static reports to actionable foresight · Built for TetherX 2026
              </p>
            </div>

            {/* Operations Cockpit */}
            <OperationsCockpit />

            {/* Competitive Edge */}
            <CompetitiveEdge />

            {/* Performance Metrics */}
            <PerformanceMetrics />

            {/* Vision Roadmap */}
            <VisionRoadmap />
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl font-black text-aura-text-bright tracking-tight">Settings</h1>
              <p className="text-xs text-aura-text-dim mt-1">System configuration and project information</p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="glass-panel p-5 space-y-4">
                <h3 className="text-sm font-bold text-aura-text-bright flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-aura-cyan" />
                  About AURA
                </h3>
                <div className="space-y-3">
                  {[
                    ["Product", "AURA: HealthOps Intelligence"],
                    ["Version", "1.0.0 · Hackathon Build"],
                    ["Team", "Pixels"],
                    ["Event", "TetherX Hackathon 2026"],
                    ["Track", "Medical & Health Care"],
                    ["Stack", "Next.js 14 · React 18 · Recharts · Tailwind CSS v4"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between items-start border-b border-white/[0.04] pb-2 last:border-0 last:pb-0">
                      <span className="text-[11px] text-aura-text-dim">{label}</span>
                      <span className="text-[11px] text-aura-text-bright font-medium text-right max-w-[60%]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-panel-green p-5 space-y-4 glow-green">
                <h3 className="text-sm font-bold text-aura-text-bright flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-aura-green animate-pulse-glow" />
                  System Status
                </h3>
                <div className="space-y-3">
                  {[
                    ["Data Ingestion Engine", "aura-green", "STREAMING"],
                    ["Anomaly Detection Model", "aura-green", "ACTIVE"],
                    ["Forecast Neural Net", "aura-green", "READY"],
                    ["HL7 FHIR Interface", "aura-amber", "SIMULATED"],
                    ["Alert Routing Engine", "aura-green", "ONLINE"],
                  ].map(([label, color, status]) => (
                    <div key={label} className="flex items-center justify-between border-b border-white/[0.04] pb-2 last:border-0 last:pb-0">
                      <span className="text-[11px] text-aura-text-dim">{label}</span>
                      <span className={`neon-badge neon-badge-${color === "aura-green" ? "green" : "amber"} text-[9px]`}>
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="glass-panel p-5">
              <h3 className="text-sm font-bold text-aura-text-bright mb-3">Data Sources</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { name: "ICU Management", icon: "🏥", status: "Live" },
                  { name: "ER Flow System", icon: "🚨", status: "Live" },
                  { name: "Staffing DB", icon: "👥", status: "Live" },
                  { name: "PACS / Radiology", icon: "🔬", status: "Polling" },
                ].map((src) => (
                  <div key={src.name} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-aura-border transition-all">
                    <span className="text-2xl">{src.icon}</span>
                    <p className="text-xs font-semibold text-aura-text-bright mt-1">{src.name}</p>
                    <span className={`neon-badge mt-1 ${src.status === "Live" ? "neon-badge-green" : "neon-badge-cyan"} text-[8px]`}>{src.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <AISettings />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-5 px-6 border-t border-aura-border">
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-aura-text-muted">
            AURA: HealthOps Intelligence · Team Pixels · TetherX Hackathon 2026
          </p>
          <div className="flex items-center gap-3">
            <span className="neon-badge neon-badge-green text-[9px]">Medical &amp; Health Care Track</span>
            <span className="neon-badge neon-badge-cyan text-[9px]">Next.js · Recharts · Tailwind v4</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <DashboardProvider>
      <Sidebar />
      <Topbar />
      <DashboardContent />
      <AskOpsChat />
    </DashboardProvider>
  );
}
