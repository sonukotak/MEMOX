"use client";

import KPIGrid from "../components/KPIGrid";
import LanguageChart from ".././components/LanguageChart";
import CallFilters from "../components/CallFilters";
import { calls, agents } from "../lib/data";

export default function Dashboard() {
  const activeCalls = calls.filter(c => c.status === "in-progress").length;
  const avgCallDuration = Math.round(calls.reduce((acc, c) => acc + c.duration, 0) / calls.length);
  const meetingsBooked = calls.filter(c => c.outcome === "meeting_booked").length;
  const overallSuccessRate = +(meetingsBooked / calls.length).toFixed(2);

  const languageDistribution: Record<string, number> = {
    German: calls.filter(c => c.language === "German").length,
    English: calls.filter(c => c.language === "English").length,
    Dutch: calls.filter(c => c.language === "Dutch").length,
    French: calls.filter(c => c.language === "French").length,
  };

  const dashboardData = {
    activeAgents: agents.filter(a => a.status === "active").length,
    totalAgents: agents.length,
    activeCalls,
    callsToday: calls.length,
    avgCallDuration,
    overallSuccessRate,
    meetingsBooked,
    languageDistribution,
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold mb-6">Voice Agent Monitoring Dashboard</h1>

      <KPIGrid kpis={dashboardData} />

      
      <LanguageChart distribution={dashboardData.languageDistribution} />

      
      <div className="mt-6">
        <h2 className="text-xl font-bold mb-4">Active Calls</h2>
        <CallFilters calls={calls} />
      </div>
    </div>
  );
}
