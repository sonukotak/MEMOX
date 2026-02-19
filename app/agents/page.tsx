import { agents } from "../lib/data";
import AgentFilters from "../components/AgentFilters";

export default function AgentsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Agents</h1>
      <AgentFilters agents={agents} />
    </div>
  );
}
