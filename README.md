# SprintSense AI

AI-powered sprint intelligence. Paste a sprint meeting transcript, and SprintSense extracts blockers, risks, action items, and recommendations — then lets you chat with the analysis to dig deeper.

Built as a hackathon project.

## What it does

- **Upload** — paste a sprint meeting transcript or upload a `.txt` file.
- **Analyze** — backend sends the transcript to an LLM and returns structured JSON: summary, blockers, risks, recommendations, action items.
- **Dashboard** — at-a-glance view of sprint health %, blocker/risk/action counts, and a bar chart of sprint signals.
- **Insights** — detailed breakdown with color-coded blockers, risks, recommendations, and an action-items table with owners and priorities.
- **Assistant** — chat interface to ask follow-up questions about the analyzed sprint.

## Tech stack

- **Frontend** — React 19, Vite 8, Tailwind v4, react-router-dom v7, Recharts
- **Backend** — separate service expected at `http://localhost:8080` (configurable via `VITE_API_BASE_URL`)
- **State** — React Context + localStorage for transcript and analysis persistence across reloads

## Running the frontend

```
npm install
npm run dev
```

The app runs at http://localhost:5173.

Point at a different backend by setting the env var before running:

```
VITE_API_BASE_URL=https://your-backend.example.com npm run dev
```

## Backend contract

The frontend expects three endpoints:

| Method | Path                | Body                                 | Response                  |
|--------|---------------------|--------------------------------------|---------------------------|
| POST   | `/api/ai/analyze`   | raw transcript (text/plain)          | JSON: `{ summary, blockers, risks, recommendations, actionItems }` |
| POST   | `/api/ai/chat`      | `{ question, analysisData }` (JSON)  | text response             |
| GET    | `/api/health`       | —                                    | text response             |

`actionItems` is an array of `{ task, owner, priority }` where priority is `"High"` or `"Medium"`.

## Demo path

1. Open the app, navigate to **Upload**.
2. Click **Load Sample Transcript** to populate the textarea with a realistic standup.
3. Click **Analyze Sprint** — you're redirected to **Insights** when the LLM returns.
4. Visit **Dashboard** to see the at-a-glance metrics and chart.
5. Visit **Assistant** to ask follow-up questions about the sprint.

## Project structure

```
src/
├── App.jsx                  # Routes + error boundary
├── main.jsx                 # Entry point, wraps app in AnalysisProvider
├── components/
│   ├── ErrorBoundary.jsx    # Catches React errors
│   ├── LoadingAnalysis.jsx  # Loading state for Analyze flow
│   ├── SprintChart.jsx      # Recharts bar chart
│   └── TopBar.jsx           # Dynamic per-route header
├── context/
│   └── AnalysisContext.jsx  # Stores transcript + analysisData with localStorage
├── data/
│   └── sampleTranscript.js  # Demo transcript for one-click loading
├── layouts/
│   └── MainLayout.jsx       # Sidebar + content shell
├── pages/
│   ├── Dashboard.jsx
│   ├── Upload.jsx
│   ├── Insights.jsx
│   └── Assistant.jsx
└── services/
    └── api.js               # Centralized API endpoints and base URL
```
