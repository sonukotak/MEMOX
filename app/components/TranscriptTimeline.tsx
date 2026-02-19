import { TranscriptItem } from "../lib/types";
import StatusBadge from "./StatusBadge";

export default function TranscriptTimeline({
  transcript,
}: {
  transcript: TranscriptItem[];
}) {
  return (
    <div className="mt-6">
      <h2 className="font-semibold mb-3">Conversation Timeline</h2>
      <div className="space-y-4">
        {transcript.map((item, index) => (
          <div key={index} className="bg-white p-3 rounded shadow">
            <div className="flex justify-between">
              <strong>{item.speaker}</strong>
              <StatusBadge status={item.sentiment} />
            </div>
            <p className="mt-2">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
