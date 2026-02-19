import { agents } from "../../lib/data";
import StatusBadge from "../../components/StatusBadge";
import { notFound } from "next/navigation";

export default function AgentDetail({
  params,
}: {
  params: { id: string };
}) {
  const agent = agents.find((a) => a.id === params.id);

  if (!agent) return notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{agent.name}</h1>

      <div className="bg-white p-6 rounded shadow space-y-4">
        <div className="flex justify-between">
          <span>Status</span>
          <StatusBadge status={agent.status} />
        </div>

        <p>Language: {agent.language}</p>
        <p>Total Calls: {agent.metrics.totalCalls}</p>
        <p>Success Rate: {agent.metrics.successRate * 100}%</p>
        <p>Avg Duration: {agent.metrics.avgCallDuration}s</p>
        <p>Calls Today: {agent.metrics.callsToday}</p>
        <p>Conversion Rate: {agent.metrics.conversionRate * 100}%</p>

        {agent.error && (
          <div className="bg-red-50 p-3 rounded text-red-600">
            Error: {agent.error}
          </div>
        )}
      </div>
    </div>
  );
}
