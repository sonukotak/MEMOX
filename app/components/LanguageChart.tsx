"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface LanguageChartProps {
  distribution: Record<string, number>;
}

export default function LanguageChart({ distribution }: LanguageChartProps) {
  const data = Object.entries(distribution).map(([language, count]) => ({
    language,
    count
  }));

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <h2 className="text-lg font-bold mb-4">Language Distribution</h2>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="language" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#4F46E5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
