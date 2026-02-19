import { calls } from "../../lib/data";
import StatusBadge from "../../components/StatusBadge";
import TranscriptTimeline from "../../components/TranscriptTimeline";
import { notFound } from "next/navigation";

export default function CallDetail({ params }: { params: { id: string } }) {
  const call = calls.find((c) => c.id === params.id);

  if (!call) return notFound();

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">{call.company}</h1>

      <div className="bg-white p-6 rounded-lg shadow space-y-2">
        <p><strong>Contact:</strong> {call.contact}</p>
        <p><strong>Agent:</strong> {call.agentName}</p>
        <p><strong>Direction:</strong> {call.direction}</p>
        <p><strong>Duration:</strong> {call.duration}s</p>

        <div className="flex gap-4 mt-2">
          <StatusBadge status={call.status} />
          <StatusBadge status={call.sentiment} />
        </div>

        {call.outcome && <p><strong>Outcome:</strong> {call.outcome}</p>}
      </div>

      {call.transcript && <TranscriptTimeline transcript={call.transcript} />}
    </div>
  );
}
