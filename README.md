# SprintSense AI

AI-powered sprint intelligence. Paste a sprint meeting transcript, and SprintSense extracts a summary, blockers, risks, action items (with owners and priority), and recommendations — then lets you chat with the analysis to dig deeper.

**Live demo:** https://sprintsense-ai.vercel.app — paste a transcript and try it in the browser
**Backend repo:** https://github.com/saumya25ch-rgb/sprintsense-backend
**Demo video:** https://youtu.be/jPacO8LFCyw (YouTube, unlisted)

> **Microsoft Build AI Hackathon 2026 submission**
> **Track:** *AI at Work — Productivity & Teamwork Reimagined*

---

## Why this project

Sprint standups, retros, and planning meetings produce huge amounts of unstructured conversation. The things that actually matter — blockers, deadlines slipping, action items, ownership — get buried in scrollback and lost between sprints. Scrum masters and engineering managers end up doing the same manual triage every week: reading transcripts, hunting for action items, chasing owners, summarizing for leadership.

SprintSense turns that scattered conversation into shared clarity in one step. Upload a transcript, get back:
- A one-sentence executive summary
- A structured list of active blockers
- Sprint risks ranked by impact
- AI recommendations on what to prioritize next
- Action items with owners and priority — so **no task falls through the cracks**

A built-in AI assistant lets anyone on the team ask follow-up questions about the sprint without re-reading the transcript.

---

## Theme alignment

This project addresses **Theme 1: AI at Work — Productivity & Teamwork Reimagined.** The theme calls for solutions that *"transform scattered team conversations into shared clarity… replace manual drudgery with intelligent automation… make sure no idea gets lost and no task falls through the cracks."* SprintSense delivers exactly that for the sprint ceremony workflow every engineering team runs every two weeks.

---

## Microsoft AI stack

LLM inference runs on **GitHub Models** — Microsoft's hosted inference service running on Azure OpenAI compute.

| Layer | Implementation |
|---|---|
| Inference platform | **GitHub Models** (`models.github.ai`) |
| Underlying compute | **Azure OpenAI** |
| Model | `openai/gpt-4o-mini`, temperature 0 |
| Auth | `Authorization: Bearer $GITHUB_TOKEN` |
| Java client | Spring AI's `spring-ai-starter-model-openai` (OpenAI-compatible) |
| Structured output | Spring AI's `BeanOutputConverter` → JSON Schema in system prompt → Jackson deserializes into typed Java DTO |

Inference happens server-side in the [backend repo](https://github.com/saumya25ch-rgb/sprintsense-backend). This frontend is a pure UI: it sends the raw transcript to the backend and renders the structured response.

---

## Pages

| Page | What it does |
|---|---|
| **Upload** | Paste transcript or upload a `.txt` file. "Load Sample Transcript" populates a realistic Sprint 24 standup for one-click demo. |
| **Insights** | Full breakdown: meeting summary, active blockers, sprint risks, AI recommendations, and an action items table with owner + priority. |
| **Dashboard** | Sprint health score, blocker/risk/action counts, and a Recharts bar chart of sprint signals. |
| **Assistant** | Chat interface; questions reasoned over the analysis JSON via `/api/ai/chat`. |

---

## Tech stack

- **React 19**, **Vite 8**, **Tailwind CSS v4**
- **React Router v7**
- **Recharts** (sprint metrics chart)
- **React Context + `localStorage`** for transcript and analysis persistence (survives refresh)
- **ErrorBoundary** wrapping the app
- Deployed on **Vercel**

---

## Running locally

```bash
npm install
npm run dev
```

The app starts at http://localhost:5173 and talks to `http://localhost:8080` by default. Override the backend URL with:

```bash
VITE_API_BASE_URL=https://your-backend.example.com npm run dev
```

The committed `.env.production` points production builds at the deployed Render backend (`https://sprintsense-backend-2.onrender.com`).

**Note on Render free tier:** the backend sleeps after ~15 min of inactivity. The first request after idle may take 30–60 s to wake the server. The frontend pings `/api/health` on mount of the Upload page to warm the backend transparently before the user clicks Analyze.

---

## Data handling

| Stage | Where | Protected by |
|---|---|---|
| Input | Browser memory (React state) | Local to the user's browser; never auto-uploaded |
| Persistence | Browser `localStorage` (`transcript`, `analysisData`) | Stays on device. Clearable via "Clear Analysis" button. |
| Analysis transit | HTTPS to backend `/api/ai/analyze` | TLS in transit |
| Inference | GitHub Models on Azure OpenAI infrastructure | Subject to [GitHub Models' data handling](https://docs.github.com/en/github-models) |

The sample transcript is synthetic — no real names, no confidential information. Per the hackathon rules, **no real proprietary data from current or past employers** is included. No API keys, tokens, or secrets are committed; the only environment variable (`VITE_API_BASE_URL`) is a public endpoint URL.

---

## AI tools used

- **Claude Code (Anthropic)** — pair-programming assistant for component scaffolding, code review, the React Context + localStorage persistence layer, the ErrorBoundary, UX iteration, and this README.

All product decisions, architecture choices, theme alignment, demo flow, and the sample-transcript design were made by me. AI assistance accelerated implementation but did not substitute for design judgement.

---

## Team

| Name | Role |
| --- | --- |
| **Saumya Chirania** | Solo build — frontend (React + Vite + Tailwind), backend integration, deployment to Vercel, documentation. Backend repo: [sprintsense-backend](https://github.com/saumya25ch-rgb/sprintsense-backend) |

---

## Roadmap

- **Microsoft Teams integration** — import transcripts directly from the Teams Meeting Transcripts API
- **Microsoft Planner integration** — push extracted action items as tasks with owner assignment
- **Multi-sprint history** — persist analyses over time and surface trends across sprints
- **Real-time analysis** — stream the transcript as the meeting happens

---

## License

Submitted to Microsoft Build AI Hackathon 2026. All third-party libraries used are credited via `package.json` and follow their respective open-source licenses (React, Vite, Tailwind CSS, Recharts, etc.).
