import { calls } from "../lib/data";
import CallFilters from "../components/CallFilters";

export default function CallsPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Call History</h1>
      <CallFilters calls={calls} />
    </div>
  );
}
