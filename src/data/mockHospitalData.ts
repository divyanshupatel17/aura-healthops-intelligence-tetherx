// ===== AURA: HealthOps Intelligence — Mock Hospital Data =====

// ----- KPI Stats -----
export const kpiStats = {
  bedCapacity: {
    total: 320,
    occupied: 231,
    percentage: 72,
    trend: "+3.2%",
    trendUp: true,
  },
  erWaitTime: {
    current: 24,
    unit: "min",
    trend: "-12%",
    trendUp: false,
    target: 30,
  },
  dailyAdmissions: {
    today: 47,
    yesterday: 42,
    trend: "+11.9%",
    trendUp: true,
  },
  staffOnDuty: {
    total: 186,
    doctors: 42,
    nurses: 98,
    support: 46,
  },
};

// ----- Hourly Occupancy (last 24 hours) -----
export const hourlyOccupancy = Array.from({ length: 24 }, (_, i) => {
  const hour = i;
  const label = `${hour.toString().padStart(2, "0")}:00`;
  const baseICU = 85 + Math.sin(i * 0.3) * 8 + Math.random() * 3;
  const baseER = 60 + Math.sin(i * 0.25 + 1) * 15 + Math.random() * 5;
  const baseGeneral = 55 + Math.sin(i * 0.2 + 2) * 12 + Math.random() * 4;
  return {
    time: label,
    hour: i,
    icu: Math.round(Math.min(baseICU, 100)),
    er: Math.round(Math.min(baseER, 100)),
    general: Math.round(Math.min(baseGeneral, 100)),
  };
});

// ----- 72-Hour Forecast Data -----
function generateForecast() {
  const data = [];
  // 24h history + 48h forecast = 72 points
  for (let i = -24; i <= 48; i++) {
    const hourOffset = i;
    const isHistorical = i <= 0;
    const timeLabel =
      i === 0
        ? "NOW"
        : i < 0
        ? `${Math.abs(i)}h ago`
        : `+${i}h`;

    // Base occupancy curves
    const icuBase = 78 + Math.sin((i + 24) * 0.15) * 8 + (i > 0 ? i * 0.18 : 0);
    const erBase = 55 + Math.sin((i + 24) * 0.12 + 1) * 12 + (i > 0 ? i * 0.1 : 0);
    const generalBase = 62 + Math.sin((i + 24) * 0.1 + 2) * 10 + (i > 0 ? i * 0.08 : 0);

    data.push({
      hour: hourOffset,
      time: timeLabel,
      isHistorical,
      icu: Math.round(Math.min(icuBase + (isHistorical ? Math.random() * 3 : 0), 100)),
      er: Math.round(Math.min(erBase + (isHistorical ? Math.random() * 4 : 0), 100)),
      general: Math.round(Math.min(generalBase + (isHistorical ? Math.random() * 3 : 0), 100)),
      // Spike multiplier — applied dynamically via scenario slider
      icuSpikeMultiplier: i > 0 ? 1 + (i / 48) * 0.6 : 1,
      erSpikeMultiplier: i > 0 ? 1 + (i / 48) * 0.4 : 1,
      generalSpikeMultiplier: i > 0 ? 1 + (i / 48) * 0.3 : 1,
    });
  }
  return data;
}

export const forecastData = generateForecast();

// ----- Resolution Times by Department -----
export const resolutionTimes = [
  {
    department: "Radiology",
    avgTime: 4.5,
    unit: "hrs",
    color: "#22d3ee",
    target: 3,
    weeklyTrend: [3.8, 4.1, 4.0, 4.3, 4.5, 4.2, 4.5],
  },
  {
    department: "Labs",
    avgTime: 2.1,
    unit: "hrs",
    color: "#a855f7",
    target: 2,
    weeklyTrend: [1.9, 2.0, 2.2, 2.1, 2.3, 2.0, 2.1],
  },
  {
    department: "Pharmacy",
    avgTime: 1.3,
    unit: "hrs",
    color: "#34d399",
    target: 1.5,
    weeklyTrend: [1.2, 1.4, 1.1, 1.3, 1.5, 1.2, 1.3],
  },
  {
    department: "Housekeeping",
    avgTime: 0.8,
    unit: "hrs",
    color: "#fbbf24",
    target: 1,
    weeklyTrend: [0.7, 0.9, 0.8, 0.6, 0.9, 0.8, 0.8],
  },
  {
    department: "Maintenance",
    avgTime: 3.2,
    unit: "hrs",
    color: "#f87171",
    target: 2.5,
    weeklyTrend: [2.8, 3.0, 3.1, 3.4, 3.2, 3.5, 3.2],
  },
];

// ----- Anomaly Alerts -----
export const anomalyAlerts = [
  {
    id: "anom-1",
    severity: "critical" as const,
    title: "ER Occupancy ALERT",
    message: "30% ABOVE TYPICAL for a Tuesday morning. Current: 89% vs Expected: 62%.",
    department: "Emergency",
    timestamp: "10 min ago",
    metric: "er",
    relatedValue: 89,
    expectedValue: 62,
  },
  {
    id: "anom-2",
    severity: "warning" as const,
    title: "ICU Near Capacity",
    message: "ICU occupancy at 92%. Projected breach in 6 hours at current admission rate.",
    department: "ICU",
    timestamp: "25 min ago",
    metric: "icu",
    relatedValue: 92,
    expectedValue: 78,
  },
  {
    id: "anom-3",
    severity: "warning" as const,
    title: "Radiology Backlog",
    message: "Resolution time 50% above target. 15 pending requests, avg wait: 4.5 hrs.",
    department: "Radiology",
    timestamp: "1 hr ago",
    metric: "radiology",
    relatedValue: 4.5,
    expectedValue: 3,
  },
  {
    id: "anom-4",
    severity: "info" as const,
    title: "Staff Shift Change",
    message: "Evening shift transition in 2 hours. 12 nurses ending shift, 10 incoming.",
    department: "Staffing",
    timestamp: "2 hrs ago",
    metric: "staff",
    relatedValue: 10,
    expectedValue: 12,
  },
];

// ----- Ask Ops Mock Responses -----
export interface AskOpsResponse {
  text: string;
  chartAction?: string;
  highlightDept?: string;
}

export const askOpsResponses: Record<string, AskOpsResponse> = {
  radiology: {
    text: "📊 Resolution times for Radiology have increased by 15% this week, with a current average of 4.5 hours vs. the 3-hour target.\n\nKey findings:\n• Peak delays occur between 10 AM–2 PM\n• 3 CT scanners operating at 94% utilization\n• Staffing gap: 2 technicians short on day shift\n\nRecommendation: Consider redistributing non-urgent imaging to off-peak hours.",
    chartAction: "showResolution",
    highlightDept: "Radiology",
  },
  icu: {
    text: "🏥 ICU Status Report:\n\nCurrent occupancy: 92% (29 of 32 beds)\n• 4 patients pending discharge within 12 hrs\n• 3 new admissions expected from ER\n• Ventilator utilization: 87%\n\n⚠️ At current rate, full capacity projected in ~6 hours. Consider activating overflow protocol.",
    chartAction: "showOccupancy",
    highlightDept: "ICU",
  },
  forecast: {
    text: "📈 72-Hour Forecast Summary:\n\n• ICU: Expected to reach 95% by tomorrow 08:00\n• ER: Trending upward, peak expected Wednesday PM\n• General: Stable, within safe capacity\n\n🔴 Risk Alert: ICU breach likely tomorrow morning if admission rate continues. Use the scenario slider to model a +25% spike.",
    chartAction: "showForecast",
    highlightDept: "ICU",
  },
  er: {
    text: "🚨 ER Current Status:\n\nOccupancy: 89% — 30% above typical Tuesday levels\n• Average wait time: 24 minutes (trending down)\n• 8 patients in triage, 3 critical\n• Bed turnover rate: 2.1 hrs\n\nAnomaly detected: Unusual spike likely due to local event. Expected to normalize by evening.",
    chartAction: "showOccupancy",
    highlightDept: "Emergency",
  },
  default: {
    text: "I can help you analyze hospital operations data. Try asking about:\n\n• \"Show me resolution time trends for radiology\"\n• \"What's the ICU status?\"\n• \"Show me the capacity forecast\"\n• \"ER occupancy analysis\"\n\nI'll provide real-time insights and update the dashboard charts accordingly.",
  },
  workload: {
    text: "📊 Workload Distribution Analysis:\n\n**High Utilization Departments:**\n• Emergency: 89% utilization (34 active requests)\n• ICU: 92% utilization (29 active requests)\n• Radiology: 78% utilization (22 active requests)\n\n**Recommendations:**\n• Consider redistributing non-urgent cases\n• Activate on-call staff for ER\n• Schedule additional radiology technicians",
    chartAction: "showWorkload",
    highlightDept: "Emergency",
  },
  patientFlow: {
    text: "🏥 Patient Flow Analysis (Last 12 Hours):\n\n• Average admissions: 3.8 per hour\n• Average discharges: 2.5 per hour\n• Net bed occupancy: +1.3 per hour\n\n⚠️ Trend Alert: Admissions outpacing discharges. Projected full capacity in 18 hours if trend continues.",
    chartAction: "showForecast",
  },
};

export function getAskOpsResponse(query: string): AskOpsResponse {
  const lower = query.toLowerCase();
  if (lower.includes("radiology") || lower.includes("resolution")) return askOpsResponses.radiology;
  if (lower.includes("icu") || lower.includes("intensive")) return askOpsResponses.icu;
  if (lower.includes("forecast") || lower.includes("predict") || lower.includes("capacity")) return askOpsResponses.forecast;
  if (lower.includes("er") || lower.includes("emergency")) return askOpsResponses.er;
  if (lower.includes("workload") || lower.includes("staff") || lower.includes("department")) return askOpsResponses.workload;
  if (lower.includes("patient") || lower.includes("flow") || lower.includes("admission")) return askOpsResponses.patientFlow;
  return askOpsResponses.default;
}

// ----- Workload Distribution -----
export const workloadDistribution = [
  { department: "Emergency", activeRequests: 34, staffAssigned: 28, utilizationPct: 89, color: "#f87171", trend: "+12%" },
  { department: "ICU", activeRequests: 29, staffAssigned: 32, utilizationPct: 92, color: "#22d3ee", trend: "+5%" },
  { department: "Radiology", activeRequests: 22, staffAssigned: 15, utilizationPct: 78, color: "#a855f7", trend: "+18%" },
  { department: "Labs", activeRequests: 18, staffAssigned: 12, utilizationPct: 65, color: "#34d399", trend: "-3%" },
  { department: "Pharmacy", activeRequests: 14, staffAssigned: 10, utilizationPct: 58, color: "#fbbf24", trend: "+2%" },
  { department: "Housekeeping", activeRequests: 11, staffAssigned: 16, utilizationPct: 42, color: "#818cf8", trend: "-8%" },
  { department: "Maintenance", activeRequests: 8, staffAssigned: 8, utilizationPct: 55, color: "#fb923c", trend: "+7%" },
];

// ----- Department Health Scores -----
export const departmentHealth = [
  {
    name: "Emergency",
    healthScore: 62,
    status: "warning" as const,
    metrics: { occupancy: 89, avgWait: 24, staffRatio: 1.2, pendingRequests: 34 },
    issues: ["High occupancy", "Above-average wait times"],
  },
  {
    name: "ICU",
    healthScore: 55,
    status: "critical" as const,
    metrics: { occupancy: 92, avgWait: 0, staffRatio: 0.9, pendingRequests: 29 },
    issues: ["Near capacity", "Ventilator utilization at 87%"],
  },
  {
    name: "Radiology",
    healthScore: 68,
    status: "warning" as const,
    metrics: { occupancy: 78, avgWait: 45, staffRatio: 1.5, pendingRequests: 22 },
    issues: ["Backlog growing", "Resolution time 50% above target"],
  },
  {
    name: "General Ward",
    healthScore: 88,
    status: "healthy" as const,
    metrics: { occupancy: 55, avgWait: 8, staffRatio: 2.1, pendingRequests: 6 },
    issues: [],
  },
  {
    name: "Labs",
    healthScore: 82,
    status: "healthy" as const,
    metrics: { occupancy: 65, avgWait: 12, staffRatio: 1.5, pendingRequests: 18 },
    issues: [],
  },
  {
    name: "Pharmacy",
    healthScore: 91,
    status: "healthy" as const,
    metrics: { occupancy: 58, avgWait: 6, staffRatio: 1.4, pendingRequests: 14 },
    issues: [],
  },
];

// ----- Patient Flow (last 12 hours) -----
export const patientFlowData = Array.from({ length: 12 }, (_, i) => {
  const hour = (new Date().getHours() - 11 + i + 24) % 24;
  return {
    time: `${hour.toString().padStart(2, "0")}:00`,
    admissions: Math.round(3 + Math.sin(i * 0.4) * 2 + Math.random() * 2),
    discharges: Math.round(2 + Math.sin(i * 0.3 + 1) * 2 + Math.random() * 1.5),
    transfers: Math.round(1 + Math.random() * 2),
  };
});

// ----- Bed Breakdown by Unit -----
export const bedBreakdown = [
  { unit: "ICU", total: 32, occupied: 29, color: "#22d3ee" },
  { unit: "ER", total: 45, occupied: 40, color: "#a855f7" },
  { unit: "General", total: 180, occupied: 120, color: "#34d399" },
  { unit: "Pediatrics", total: 28, occupied: 18, color: "#fbbf24" },
  { unit: "Maternity", total: 20, occupied: 14, color: "#fb923c" },
  { unit: "Surgery", total: 15, occupied: 10, color: "#818cf8" },
];

// ----- Shift Schedule -----
export const shiftSchedule = {
  current: "Evening",
  changeIn: "2h 15m",
  incoming: 10,
  outgoing: 12,
  coverage: 94,
};
