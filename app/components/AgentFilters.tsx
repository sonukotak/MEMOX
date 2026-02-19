"use client";

import { useState } from "react";
import { Agent } from "../lib/types";
import Link from "next/link";
import StatusBadge from "./StatusBadge";

interface Props {
  agents: Agent[];
}

export default function AgentFilters({ agents }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [language, setLanguage] = useState("");
  const [sortBy, setSortBy] = useState("");

  const filteredAgents = agents
    .filter((agent) => {
      return (
        agent.name.toLowerCase().includes(search.toLowerCase()) &&
        (status ? agent.status === status : true) &&
        (language ? agent.language === language : true)
      );
    })
    .sort((a, b) => {
      if (sortBy === "calls") return b.metrics.totalCalls - a.metrics.totalCalls;
      if (sortBy === "success") return b.metrics.successRate - a.metrics.successRate;
      return 0;
    });

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search agent..."
          className="border p-2 rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select className="border p-2 rounded" onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="idle">Idle</option>
          <option value="error">Error</option>
        </select>

        <select className="border p-2 rounded" onChange={(e) => setLanguage(e.target.value)}>
          <option value="">All Languages</option>
          <option value="German">German</option>
          <option value="English">English</option>
          <option value="Dutch">Dutch</option>
          <option value="French">French</option>
        </select>

        <select className="border p-2 rounded" onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="calls">Total Calls</option>
          <option value="success">Success Rate</option>
        </select>
      </div>

      <div className="grid gap-4">
        {filteredAgents.map((agent) => (
          <Link
            key={agent.id}
            href={`/agents/${agent.id}`}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex justify-between"
          >
            <div>
              <h2 className="font-semibold">{agent.name}</h2>
              <p className="text-sm text-gray-500">{agent.language}</p>
            </div>
            <StatusBadge status={agent.status} />
          </Link>
        ))}
      </div>
    </div>
  );
}
