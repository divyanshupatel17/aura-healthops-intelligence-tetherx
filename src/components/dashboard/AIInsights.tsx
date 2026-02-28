"use client";

import React, { useState, useEffect } from "react";
import { Brain, Lightbulb, TrendingUp, AlertTriangle, Clock, ChevronRight } from "lucide-react";
import { kpiStats, anomalyAlerts, departmentHealth, bedBreakdown } from "@/data/mockHospitalData";
import { useDashboard } from "@/context/DashboardContext";

interface Insight {
  id: string;
  type: "critical" | "warning" | "opportunity" | "prediction";
  title: string;
  description: string;
  action: string;
  department?: string;
  confidence: number;
  tab?: string;
}

function generateInsights(): Insight[] {
  const insights: Insight[] = [];

  // ICU capacity prediction
  const icuData = bedBreakdown.find(b => b.unit === "ICU");
  if (icuData && (icuData.occupied / icuData.total) > 0.85) {
    insights.push({
      id: "insight-icu",
      type: "critical",
      title: "ICU Capacity Breach Predicted",
      description: `ICU is at ${Math.round((icuData.occupied / icuData.total) * 100)}% capacity (${icuData.occupied}/${icuData.total}). At current admission rate, overflow expected within 6 hours.`,
      action: "Activate overflow protocol & notify on-call intensivists",
      department: "ICU",
      confidence: 94,
      tab: "forecast",
    });
  }

  // ER anomaly
  const erAnomaly = anomalyAlerts.find(a => a.department === "Emergency" && a.severity === "critical");
  if (erAnomaly) {
    insights.push({
      id: "insight-er",
      type: "warning",
      title: "ER Surge Detected",
      description: `ER occupancy ${erAnomaly.relatedValue}% — ${erAnomaly.relatedValue - erAnomaly.expectedValue}% above baseline. Likely due to local event or seasonal pattern.`,
      action: "Re-route non-critical cases to Urgent Care & add triage staff",
      department: "Emergency",
      confidence: 88,
      tab: "anomalies",
    });
  }

  // Staffing optimization
  insights.push({
    id: "insight-staff",
    type: "opportunity",
    title: "Staff Redistribution Opportunity",
    description: `Pharmacy (58% util) and Housekeeping (42% util) have surplus capacity. Radiology (78% util) has growing backlog.`,
    action: "Cross-train 2-3 support staff for radiology assistance during peak",
    confidence: 76,
  });

  // Discharge rate prediction
  insights.push({
    id: "insight-discharge",
    type: "prediction",
    title: "Discharge Window Opportunity",
    description: `4 ICU patients meeting discharge criteria within next 12 hours. Strategic discharge scheduling could prevent capacity breach.`,
    action: "Initiate discharge planning for eligible patients",
    department: "ICU",
    confidence: 82,
    tab: "forecast",
  });

  // Wait time optimization
  if (kpiStats.erWaitTime.current < kpiStats.erWaitTime.target) {
    insights.push({
      id: "insight-wait",
      type: "opportunity",
      title: "ER Wait Time Below Target",
      description: `Current ER wait (${kpiStats.erWaitTime.current}min) is ${kpiStats.erWaitTime.target - kpiStats.erWaitTime.current}min under the ${kpiStats.erWaitTime.target}min target despite high occupancy.`,
      action: "Document triage optimizations for best practices playbook",
      confidence: 91,
    });
  }

  // Radiology backlog
  const radDept = departmentHealth.find(d => d.name === "Radiology");
  if (radDept && radDept.status === "warning") {
    insights.push({
      id: "insight-radiology",
      type: "warning",
      title: "Radiology Turnaround Degrading",
      description: `Average resolution time 4.5hrs (target: 3hrs). 15 pending requests with peak delays 10AM-2PM.`,
      action: "Redistribute non-urgent imaging to off-peak hours",
      department: "Radiology",
      confidence: 85,
      tab: "anomalies",
    });
  }

  return insights;
}

const typeConfig = {
  critical: { color: "aura-red", icon: AlertTriangle, label: "CRITICAL" },
  warning: { color: "aura-amber", icon: AlertTriangle, label: "WARNING" },
  opportunity: { color: "aura-green", icon: Lightbulb, label: "OPPORTUNITY" },
  prediction: { color: "aura-cyan", icon: TrendingUp, label: "PREDICTION" },
};

export default function AIInsights() {
  const { setActiveTab, setHighlightedDept } = useDashboard();
  const [insights, setInsights] = useState<Insight[]>([]);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setInsights(generateInsights());
    setLastUpdated(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
  }, []);

  const handleInsightClick = (insight: Insight) => {
    if (insight.tab) setActiveTab(insight.tab);
    if (insight.department) {
      setHighlightedDept(insight.department);
      setTimeout(() => setHighlightedDept(null), 6000);
    }
  };

  return (
    <div className="glass-panel p-5 glow-violet">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-aura-text-bright flex items-center gap-2">
            <Brain className="w-4 h-4 text-aura-violet" />
            AI-Generated Insights
          </h3>
          <p className="text-[11px] text-aura-text-dim mt-0.5">
            Proactive recommendations from anomaly detection engine
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3 text-aura-text-muted" />
          <span className="text-[10px] text-aura-text-muted">Updated {lastUpdated}</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {insights.map((insight) => {
          const cfg = typeConfig[insight.type];
          const Icon = cfg.icon;

          return (
            <button
              key={insight.id}
              onClick={() => handleInsightClick(insight)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 cursor-pointer group hover:scale-[1.005] bg-${cfg.color}/[0.03] border-${cfg.color}/10 hover:border-${cfg.color}/25`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-1.5 rounded-lg bg-${cfg.color}/10 shrink-0 mt-0.5`}>
                  <Icon className={`w-3.5 h-3.5 text-${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`neon-badge neon-badge-${cfg.color === "aura-red" ? "red" : cfg.color === "aura-amber" ? "amber" : cfg.color === "aura-green" ? "green" : "cyan"} text-[8px]`}>
                      {cfg.label}
                    </span>
                    <span className="text-[9px] text-aura-text-muted">
                      {insight.confidence}% confidence
                    </span>
                    {insight.department && (
                      <span className="text-[9px] text-aura-text-muted">
                        · {insight.department}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-aura-text-bright mb-0.5">{insight.title}</p>
                  <p className="text-[10px] text-aura-text-dim leading-relaxed">{insight.description}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <span className="text-[10px] text-aura-violet font-medium group-hover:text-aura-text-bright transition-colors">
                      → {insight.action}
                    </span>
                    <ChevronRight className="w-3 h-3 text-aura-violet opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
