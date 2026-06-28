# F12 — Analytics Dashboard: Interviewer Load

**Intern:** Rayapudi Kanthi Swarupa
**Module:** Frontend — Recruiter / Captain Dashboard (React)
**Reporting To:** Afjal Islam
**Stack:** React + TypeScript + Vite

## Objective

Track interviewer workload distribution across the hiring pipeline, so recruiters
and captains can spot overloaded interviewers and rebalance assignments.

## What Was Built

- **Bar chart** — interviews conducted per interviewer (current month), color-coded
  by load level (Light / Balanced / Heavy / Overloaded), sorted highest to lowest.
- **Load statistics** — top-line stat cards: total interviews, total hours,
  average load per interviewer, and count of overloaded interviewers.
- **Distribution report** — workload aggregated by team, showing total interviews
  and average load per interviewer within each team.
- **Detailed table** — per-interviewer breakdown (completed / scheduled /
  cancelled, hours, load badge) sorted by total load.

All data is local mock data (`src/data/mockData.ts`) — no backend integration.

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx                 # Dashboard nav shell
│   ├── StatCards.tsx                # Top-line load statistics
│   ├── InterviewerLoadChart.tsx     # Bar chart (recharts)
│   ├── TeamDistributionPanel.tsx    # Distribution report by team
│   └── LoadStatsTable.tsx           # Detailed interviewer table
├── data/
│   ├── mockData.ts                  # Mock interviewers + interviews
│   └── loadStats.ts                 # Computes summaries & distribution
├── types/
│   └── index.ts                     # Shared TypeScript types
├── App.tsx
├── main.tsx
└── index.css
```

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
```

Then open the local URL printed in the terminal (typically `http://localhost:5173`).

```bash
# Production build (type-checks then bundles)
npm run build

# Preview the production build locally
npm run preview
```

## Tech Notes

- **React 19 + TypeScript**, scaffolded with Vite.
- **recharts** for the bar chart visualization.
- No backend/API calls — all data is generated locally in `src/data/mockData.ts`
  to simulate realistic interviewer workloads across 4 teams (Frontend, Backend,
  Data Science, Platform).
- Responsive down to mobile widths; sidebar collapses to a compact header bar
  below 720px.
- Load level (Light/Balanced/Heavy/Overloaded) is computed relative to the team
  average rather than hard-coded thresholds, so the report reflects genuine
  relative distribution.

## Acceptance Criteria Checklist

- [x] Responsive UI (desktop, tablet, mobile breakpoints)
- [x] Clean component structure (components / data / types separated)
- [x] No compilation errors (`npm run build` passes cleanly)
- [x] Proper naming conventions (PascalCase components, camelCase functions/vars)
- [x] Functional mock workflow (charts + stats + table all driven by mock data)
