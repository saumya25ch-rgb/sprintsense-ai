# SprintSense AI

AI-powered sprint intelligence. Paste a sprint meeting transcript, and SprintSense extracts a summary, blockers, risks, action items (with owners and priority), and recommendations — then lets you chat with the analysis to dig deeper.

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

This project addresses **Theme 1: AI at Work — Productivity & Teamwork Reimagined.**

The theme calls for solutions that "transform scattered team conversations into shared clarity… replace manual drudgery with intelligent automation… make sure no idea gets lost and no task falls through the cracks." SprintSense delivers exactly that for the sprint ceremony workflow that every engineering team runs every two weeks.

---

## Microsoft AI stack

LLM inference runs on **GitHub Models** — Microsoft's hosted inference service running on Azure OpenAI compute.

| Layer | Implementation |
|---|---|
| Inference platform | **GitHub Models** (`models.github.ai`) |
| Underlying compute | **Azure OpenAI** (registry tag `azure-openai`) |
| Model | `openai/gpt-4o-mini`, temperature 0 |
| Auth | `Authorization: Bearer $GITHUB_TOKEN` |
| Java client | Spring AI's `spring-ai-starter-model-openai` (OpenAI-compatible) |
| Structured output | Spring AI's `BeanOutputConverter` adds a JSON Schema to the system prompt; Jackson deserializes into `SprintAnalysisResponse` |

Every `/api/ai/analyze` call is a single synchronous round-trip to GitHub Models. The `/api/ai/chat` endpoint uses the same provider for the assistant Q&A flow.

---

## Tech stack

**Frontend** (this repo)
- React 19, Vite 8, Tailwind CSS v4
- React Router v7
- Recharts (sprint metrics chart)
- React Context + `localStorage` for transcript & analysis persistence
- Deployed on **Vercel**

**Backend** (separate repo)
- Java + Spring Boot
- Spring AI calling GitHub Models (Azure OpenAI compute)
- Deployed on **Render**

---

## Live demo

- **Frontend:** deployed on Vercel (URL set per Vercel project)
- **Backend:** `https://sprintsense-backend-2.onrender.com`

**Note on Render free tier:** the backend sleeps after ~15 min of inactivity. The first request after idle may take 30-60s to wake the server. The frontend pings `/api/health` on mount of the Upload page to keep this transparent during a demo.

---

## Running locally

```bash
npm install
npm run dev
```

The app starts at http://localhost:5173 and talks to `http://localhost:8080` for the backend by default. Override with:

```bash
VITE_API_BASE_URL=https://your-backend.example.com npm run dev
```

The committed `.env.production` points production builds at the deployed Render backend.

---

## Backend contract

| Method | Path                | Body                                 | Response                  |
|--------|---------------------|--------------------------------------|---------------------------|
| GET    | `/api/health`       | —                                    | text (warm-up ping)       |
| POST   | `/api/ai/analyze`   | raw transcript (text/plain)          | JSON: `{ summary, blockers, risks, recommendations, actionItems }` |
| POST   | `/api/ai/chat`      | `{ question, analysisData }` (JSON)  | text response             |

`actionItems` is an array of `{ task, owner, priority }` where priority is `"High"` or `"Medium"`.

---

## Demo path

1. Open the deployed URL (or run locally).
2. Click **Upload** in the sidebar.
3. Click **Load Sample Transcript** to populate the textarea with a realistic sprint standup.
4. Click **Analyze Sprint** — the LLM processes the transcript and you're routed to **Insights**.
5. On **Insights** you'll see the meeting summary, blockers, risks, recommendations, and an action-items table with owners and priority.
6. **Dashboard** shows a sprint score, blocker/risk/action counts, and a bar chart of sprint signals.
7. **AI Assistant** lets you chat with the analyzed sprint — ask "what's the most critical blocker?" or "who is most overloaded?".

---

## Project structure

```
src/
├── App.jsx                    # Routes wrapped in ErrorBoundary
├── main.jsx                   # Entry point, wraps app in AnalysisProvider
├── components/
│   ├── ErrorBoundary.jsx      # Catches React errors → friendly recovery card
│   ├── LoadingAnalysis.jsx    # Loading state for Analyze flow
│   ├── SprintChart.jsx        # Recharts bar chart of sprint metrics
│   └── TopBar.jsx             # Dynamic per-route header
├── context/
│   └── AnalysisContext.jsx    # Stores transcript + analysisData; localStorage persistence
├── data/
│   └── sampleTranscript.js    # Demo transcript for one-click loading
├── layouts/
│   └── MainLayout.jsx         # Sidebar + content shell
├── pages/
│   ├── Dashboard.jsx          # At-a-glance metrics, chart, summary, top risk
│   ├── Upload.jsx             # File upload, paste, analyze trigger
│   ├── Insights.jsx           # Full breakdown: summary, blockers, risks, recommendations, actions
│   └── Assistant.jsx          # Chat interface for follow-up questions
└── services/
    └── api.js                 # Centralized API base URL and endpoints
```

---

## Data handling

SprintSense processes user-provided sprint meeting transcripts. The data flow is:

| Stage | What | Where stored | How protected |
|---|---|---|---|
| Input | Transcript text typed/pasted or `.txt` file selected by the user | Browser memory (React state) | Local to user's browser; never auto-uploaded |
| Persistence | `transcript` and `analysisData` | Browser `localStorage` (keys: `transcript`, `analysisData`) | Stays on the user's device. Clearable from the UI via the **Clear Analysis** button on the Dashboard. |
| Analysis | Transcript sent to backend `/api/ai/analyze` | In-transit only over HTTPS | TLS in transit. The backend forwards the prompt to GitHub Models and returns structured JSON. |
| Inference | LLM call to GitHub Models | Microsoft / Azure OpenAI infrastructure | Subject to GitHub Models' data handling — see https://docs.github.com/en/github-models |

**Notes on responsibility and scope:**
- This is a hackathon demo. The sample transcript is synthetic and contains no real names or confidential information.
- Real meeting transcripts may contain personal information (names, project details). Users should remove sensitive content before pasting.
- Per the hackathon rules, **no real proprietary or confidential information from current or past employers is included in this repository**.
- No API keys, tokens, or secrets are committed to this repository. The only environment variable in the frontend (`VITE_API_BASE_URL`) is a public endpoint URL.

---

## AI tools used during development

Per the hackathon rules, AI tools used during this project's development are disclosed below:

- **Claude Code (Anthropic)** — used for pair-programming the frontend: scaffolding components, code review, bug-fixing, UX/UI iteration, the React Context + localStorage persistence layer, the ErrorBoundary, and this README. All product decisions, architecture choices, the theme alignment, the demo flow, the sample-transcript design, and the integration with the backend were made by the human author.

The final solution reflects deliberate engineering and product judgement by the author. AI assistance accelerated implementation but did not substitute for the design and decision-making work.

---

## Team

**Sole contributor:** Saumya Chirania

---

## Roadmap

- **Microsoft Teams integration:** import transcripts directly from Teams Meeting Transcripts API instead of manual paste/upload
- **Microsoft Planner integration:** push extracted action items as tasks in the team's Planner board with owner assignment
- **Outlook calendar integration:** auto-detect sprint ceremonies and trigger analysis post-meeting
- **Multi-sprint history:** persist sprint analyses over time and surface trends across sprints
- **Real-time analysis:** stream the transcript as the meeting happens (vs. post-meeting batch)

---

## License

This project is submitted to Microsoft Build AI Hackathon 2026 by the author. All third-party libraries used are credited via `package.json` and follow their respective open-source licenses (React, Vite, Tailwind CSS, Recharts, Spring AI, etc.).
