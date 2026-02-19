"use client";

interface KPIGridProps {
  kpis: {
    activeAgents: number;
    totalAgents: number;
    activeCalls: number;
    callsToday: number;
    avgCallDuration: number;
    overallSuccessRate: number;
    meetingsBooked: number;
    languageDistribution: Record<string, number>;
  };
}

export default function KPIGrid({ kpis }: KPIGridProps) {
  const kpiItems = [
    { label: "Active Calls", value: kpis.activeCalls },
    { label: "Calls Today", value: kpis.callsToday },
    { label: "Avg Call Duration (s)", value: kpis.avgCallDuration },
    { label: "Overall Success Rate", value: `${Math.round(kpis.overallSuccessRate * 100)}%` },
    { label: "Active Agents", value: `${kpis.activeAgents}/${kpis.totalAgents}` },
    { label: "Meetings Booked", value: kpis.meetingsBooked },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {kpiItems.map((kpi) => (
        <div
          key={kpi.label}
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <p className="text-gray-500 text-sm">{kpi.label}</p>
          <p className="text-2xl font-bold mt-2">{kpi.value}</p>
        </div>
      ))}
    </div>
  );
}
