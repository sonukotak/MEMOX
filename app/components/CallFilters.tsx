"use client";

import { useState } from "react";
import { Call } from "../lib/types";
import Link from "next/link";
import StatusBadge from "./StatusBadge";

interface Props {
  calls: Call[];
}

export default function CallFilters({ calls }: Props) {
  const [search, setSearch] = useState("");
  const [sentiment, setSentiment] = useState("");
  const [outcome, setOutcome] = useState("");
  const [sortBy, setSortBy] = useState("");

  const filteredCalls = calls
    .filter((call) => {
      return (
        (call.company.toLowerCase().includes(search.toLowerCase()) ||
          call.contact.toLowerCase().includes(search.toLowerCase())) &&
        (sentiment ? call.sentiment === sentiment : true) &&
        (outcome ? call.outcome === outcome : true)
      );
    })
    .sort((a, b) => {
      if (sortBy === "duration") return b.duration - a.duration;
      return 0;
    });

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search company/contact..."
          className="border p-2 rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select className="border p-2 rounded" onChange={(e) => setSentiment(e.target.value)}>
          <option value="">All Sentiment</option>
          <option value="positive">Positive</option>
          <option value="neutral">Neutral</option>
          <option value="negative">Negative</option>
        </select>

        <select className="border p-2 rounded" onChange={(e) => setOutcome(e.target.value)}>
          <option value="">All Outcomes</option>
          <option value="meeting_booked">Meeting Booked</option>
          <option value="not_interested">Not Interested</option>
          <option value="callback_requested">Callback Requested</option>
        </select>

        <select className="border p-2 rounded" onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="duration">Call Duration</option>
        </select>
      </div>

      <div className="grid gap-4">
        {filteredCalls.map((call) => (
          <Link
            key={call.id}
            href={`/calls/${call.id}`}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex justify-between"
          >
            <div>
              <p className="font-semibold">{call.company}</p>
              <p className="text-sm text-gray-700">{call.contact}</p>
            </div>
            <StatusBadge status={call.sentiment} />
          </Link>
        ))}
      </div>
    </div>
  );
}
