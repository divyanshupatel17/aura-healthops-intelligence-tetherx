// ===== AURA: HealthOps Intelligence — AI Service (Groq) =====

import { kpiStats, anomalyAlerts, departmentHealth, shiftSchedule, bedBreakdown } from "@/data/mockHospitalData";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

// Build a dynamic system prompt with current hospital data
function buildSystemPrompt(): string {
  const deptSummary = departmentHealth
    .map((d) => `  - ${d.name}: Health ${d.healthScore}/100 (${d.status}) | Occupancy ${d.metrics.occupancy}% | Issues: ${d.issues.length > 0 ? d.issues.join(", ") : "None"}`)
    .join("\n");

  const bedSummary = bedBreakdown
    .map((b) => `  - ${b.unit}: ${b.occupied}/${b.total} beds occupied (${Math.round((b.occupied / b.total) * 100)}%)`)
    .join("\n");

  const anomalySummary = anomalyAlerts
    .map((a) => `  - [${a.severity.toUpperCase()}] ${a.title}: ${a.message}`)
    .join("\n");

  return `You are AURA Ops Assistant — an AI-powered healthcare operations intelligence system for Metro General Hospital. You provide real-time insights, predictive analysis, and actionable recommendations.

CURRENT HOSPITAL SNAPSHOT:
━━━━━━━━━━━━━━━━━━━━━━━━━━
• Total Beds: ${kpiStats.bedCapacity.total} | Occupied: ${kpiStats.bedCapacity.occupied} (${kpiStats.bedCapacity.percentage}%)
• ER Wait Time: ${kpiStats.erWaitTime.current} min (target: ${kpiStats.erWaitTime.target} min)
• Daily Admissions: ${kpiStats.dailyAdmissions.today} (+${kpiStats.dailyAdmissions.trend} from yesterday)
• Staff On Duty: ${kpiStats.staffOnDuty.total} (${kpiStats.staffOnDuty.doctors} doctors, ${kpiStats.staffOnDuty.nurses} nurses, ${kpiStats.staffOnDuty.support} support)
• Current Shift: ${shiftSchedule.current} | Change in: ${shiftSchedule.changeIn} | Coverage: ${shiftSchedule.coverage}%

BED BREAKDOWN:
${bedSummary}

DEPARTMENT HEALTH:
${deptSummary}

ACTIVE ANOMALIES:
${anomalySummary}

RESPONSE GUIDELINES:
- Be concise but thorough. Use bullet points and **bold** for key metrics.
- Start each response with a relevant emoji header.
- Include specific numbers from the data above.
- Provide actionable recommendations when relevant.
- If asked about forecasts/predictions, reference that ICU is projected to breach capacity in ~6 hours.
- Use ⚠️ for warnings and 🔴 for critical alerts.
- Keep responses under 200 words for quick ops decisions.
- Format with newlines and bullet points (•) for readability.`;
}

export interface AIResponse {
  text: string;
  highlightDept?: string;
  chartAction?: string;
}

// Detect which department/action to highlight based on query
function detectActions(query: string): { highlightDept?: string; chartAction?: string } {
  const lower = query.toLowerCase();
  if (lower.includes("radiology") || lower.includes("resolution")) {
    return { highlightDept: "Radiology", chartAction: "showResolution" };
  }
  if (lower.includes("icu") || lower.includes("intensive")) {
    return { highlightDept: "ICU", chartAction: "showOccupancy" };
  }
  if (lower.includes("forecast") || lower.includes("predict") || lower.includes("capacity")) {
    return { highlightDept: "ICU", chartAction: "showForecast" };
  }
  if (lower.includes("er") || lower.includes("emergency")) {
    return { highlightDept: "Emergency", chartAction: "showOccupancy" };
  }
  if (lower.includes("staff") || lower.includes("workload") || lower.includes("department")) {
    return { highlightDept: "Emergency", chartAction: "showWorkload" };
  }
  if (lower.includes("patient") || lower.includes("flow") || lower.includes("admission")) {
    return { chartAction: "showForecast" };
  }
  if (lower.includes("bed") || lower.includes("occupancy")) {
    return { chartAction: "showOccupancy" };
  }
  return {};
}

// Get API key from localStorage or env
export function getApiKey(): string {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("aura_groq_api_key");
    if (stored) return stored;
  }
  return process.env.NEXT_PUBLIC_GROQ_API_KEY || "";
}

export function setApiKey(key: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("aura_groq_api_key", key);
  }
}

export function hasApiKey(): boolean {
  return getApiKey().length > 0;
}

// Call Groq API
export async function getAIResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  query: string
): Promise<AIResponse> {
  const apiKey = getApiKey();
  const actions = detectActions(query);

  if (!apiKey) {
    // Fallback to mock response
    const { getAskOpsResponse } = await import("@/data/mockHospitalData");
    const mock = getAskOpsResponse(query);
    return {
      text: mock.text,
      highlightDept: mock.highlightDept,
      chartAction: mock.chartAction,
    };
  }

  try {
    const systemPrompt = buildSystemPrompt();
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.slice(-10), // Keep last 10 messages for context
          { role: "user", content: query },
        ],
        temperature: 0.7,
        max_tokens: 512,
        stream: false,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err?.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || "I couldn't process that request. Please try again.";

    return {
      text,
      ...actions,
    };
  } catch (error) {
    console.error("Groq API error:", error);
    // Fallback to mock on error
    const { getAskOpsResponse } = await import("@/data/mockHospitalData");
    const mock = getAskOpsResponse(query);
    return {
      text: `⚠️ *AI temporarily unavailable. Showing cached response:*\n\n${mock.text}`,
      highlightDept: mock.highlightDept,
      chartAction: mock.chartAction,
    };
  }
}
