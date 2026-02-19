# Memox Voice Agent Monitoring Dashboard

A modern Voice Agent Monitoring Dashboard built with Next.js (App Router), TypeScript, and Tailwind CSS.

This project visualizes agent performance, call activity, and language distribution using Recharts.

---

## 🚀 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Recharts (Data Visualization)
- Vercel (Deployment)

---

## 📊 Features

### 1️⃣ Dashboard
- Active Calls KPI
- Calls Today
- Average Call Duration
- Overall Success Rate
- Active Agents Overview
- Meetings Booked
- Language Distribution Bar Chart (Recharts)
- Active Call Filtering

### 2️⃣ Agents
- Agent search
- Filter by status (Active / Idle / Error)
- Filter by language
- Sort by total calls
- Sort by success rate
- Detailed agent profile view

### 3️⃣ Calls
- Search by company or contact
- Filter by sentiment
- Filter by outcome
- Sort by call duration
- Call detail page with transcript timeline

---

## 🏗️ Architecture Decisions

### App Router (Next.js)
Used App Router for:
- File-based routing
- Dynamic routes (`/agents/[id]`, `/calls/[id]`)
- Cleaner folder structure

### Component-Based Architecture
Separated logic into reusable components:
- KPIGrid
- LanguageChart
- AgentFilters
- CallFilters
- StatusBadge
- TranscriptTimeline

This improves scalability and maintainability.

### Client vs Server Components
- Interactive components (filters, charts) use `"use client"`
- Static pages remain server components where possible

This keeps performance optimized.

### Static Mock Data
All data is stored in:
app/lib/data.ts
This simulates a real backend API.

---

## ⚙️ Setup Instructions

### 1️⃣ Clone repository

```bash
git clone https://github.com/YOUR_USERNAME/memox-dashboard.git
cd memox-dashboard

npm install
npm run dev
http://localhost:3000

