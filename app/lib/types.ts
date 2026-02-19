export type AgentStatus = "active" | "idle" | "error";

export interface AgentMetrics {
  totalCalls: number;
  successRate: number;
  avgCallDuration: number;
  callsToday: number;
  conversionRate: number;
}

export interface CurrentCall {
  id: string;
  company: string;
  duration: number;
  sentiment: "positive" | "neutral" | "negative";
}

export interface Agent {
  id: string;
  name: string;
  status: AgentStatus;
  language: string;
  currentCall: CurrentCall | null;
  metrics: AgentMetrics;
  error?: string;
  createdAt: string;
  lastActive: string;
}

export interface TranscriptItem {
  speaker: "agent" | "contact";
  text: string;
  timestamp: number;
  sentiment: "positive" | "neutral" | "negative";
}

export interface Call {
  id: string;
  agentId: string;
  agentName: string;
  company: string;
  contact: string;
  direction: "inbound" | "outbound";
  status: "completed" | "in-progress";
  startTime: string;
  endTime?: string;
  duration: number;
  language: string;
  sentiment: "positive" | "neutral" | "negative";
  outcome?: string | null;
  transcript?: TranscriptItem[];
}
