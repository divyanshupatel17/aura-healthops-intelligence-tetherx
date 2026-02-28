"use client";

import React, { createContext, useContext, useState, type ReactNode } from "react";

interface DashboardState {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  scenarioSpike: number;
  setScenarioSpike: (val: number) => void;
  highlightedDept: string | null;
  setHighlightedDept: (dept: string | null) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  highlightedMetric: string | null;
  setHighlightedMetric: (metric: string | null) => void;
}

const DashboardContext = createContext<DashboardState | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [scenarioSpike, setScenarioSpike] = useState(0);
  const [highlightedDept, setHighlightedDept] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [highlightedMetric, setHighlightedMetric] = useState<string | null>(null);

  return (
    <DashboardContext.Provider
      value={{
        activeTab, setActiveTab,
        scenarioSpike, setScenarioSpike,
        highlightedDept, setHighlightedDept,
        chatOpen, setChatOpen,
        highlightedMetric, setHighlightedMetric,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be inside DashboardProvider");
  return ctx;
}
