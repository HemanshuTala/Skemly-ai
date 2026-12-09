# Schemely AI — AI-Powered Visual Workspace & System Design IDE

**Schemely AI** is a collaborative diagramming and system architecture workspace powered by AI. It turns natural-language descriptions into editable, deterministic, and validated system architectures with bidirectional sync between Markdown DSL syntax and an interactive React Flow canvas.

---

## Key Features

- **AI-Powered System Design**: Generate and stream cloud architectures, microservices topologies, flowcharts, and data pipelines from plain English prompts (`openai/gpt-oss-120b` via Groq with automatic fallback to `qwen/qwen3.8-27b` and `openai/gpt-oss-20b`).
- **Bidirectional DSL & Canvas Sync**: Switch seamlessly between the Monaco-based Markdown DSL editor, drag-and-drop Shapes palette, and direct canvas editing without losing manual node positions.
- **Architecture Critic & Insights**:
  - **Review Scorecard**: Evaluates scalability, availability, security, observability, and simplicity.
  - **Tradeoffs Analysis**: Compares architectural choices against alternatives with pros, cons, and recommendations.
  - **Requirements Traceability**: Define requirements (e.g., `REQ-1`) and link them to canvas nodes to track coverage.
  - **Interactive System Interview**: Guided 4-step architecture wizard that generates tailored diagrams.
- **Monochrome Zinc Dark Workspace**: High-contrast `#09090b` / `#ffffff` studio UI with customizable node/edge styling, view filtering (`Logical`, `Infrastructure`, `Data`, `Security`), and architecture notes.
- **Real-Time Collaboration & Versioning**: Live cursor presence over Socket.IO, comment threads, named version snapshots, optimistic concurrency (`If-Match-Version`), and IndexedDB offline draft recovery.
- **High-DPI & Vector Exports**: Crisp `1x`/`2x`/`3x` PNG, raw SVG, and JSON exports with configurable background (`dark`, `light`, `transparent`), area (`full`, `viewport`, `selection`), and padding.

---

## Technology Stack

- **Frontend (`apps/frontend`)**: React 18, TypeScript 5.5, Vite 6, Tailwind CSS v4, React Flow 11, Monaco Editor, TipTap, Zustand, TanStack Query, Framer Motion, GSAP.
- **Backend (`apps/backend`)**: Node.js, Express, TypeScript, MongoDB (Mongoose), Redis (`ioredis` with graceful fallback mode), Socket.IO, Passport (Google & GitHub OAuth), Razorpay, AWS S3, Nodemailer.
- **Shared Packages (`packages/*`)**: `@skemly/diagram-parser`, `@skemly/domain`, `@skemly/shared-types`.

---

## Getting Started

### Prerequisites

- **Node.js** v18+ (v20 LTS recommended)
- **MongoDB** (MongoDB Atlas or local `mongod`)
- **Redis** (optional for local dev — backend automatically falls back to non-cached mode if Redis is unreachable)
- **Groq API Key** (for live LLM generation/review/explain features; set `AI_PROVIDER=mock` in `apps/backend/.env` for offline mock mode)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example files and fill in your values:

```bash
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env
```

Key backend variables (`apps/backend/.env`):

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `PORT` | Backend HTTP port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/skemly` or Atlas SRV URI |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379` |
| `JWT_ACCESS_SECRET` | Secret for signing access tokens | random string |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens | random string |
| `JWT_ACCESS_EXPIRES` | Access token lifetime | `200m` |
| `GROQ_API_KEY` | Groq API key for LLM features | `gsk_...` |
| `GROQ_MODEL` | Optional Groq model override | `openai/gpt-oss-120b` |
| `AI_PROVIDER` | AI provider (`groq` or `mock`) | `groq` |
| `FRONTEND_URL` | Allowed CORS origin | `http://localhost:5173` |

### 3. Start Local Development

Run both frontend and backend together:

```bash
npm run dev
```

Or run them individually:

```bash
npm run dev:backend   # Express + Socket.IO on http://localhost:5000
npm run dev:frontend  # Vite dev server on http://localhost:5173
```

Optional Docker database/cache services or full-stack containers:

```bash
npm run services      # Starts mongo + redis via docker compose
npm run docker:up     # Builds and starts full stack via docker compose
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start backend and frontend concurrently |
| `npm run dev:backend` | Start backend dev server (`ts-node-dev`) |
| `npm run dev:frontend` | Start frontend Vite dev server |
| `npm run build` | Type-check and build both frontend and backend |
| `npm test` | Run backend Jest suite and frontend domain tests |
| `npm run services` | Start MongoDB and Redis via Docker Compose |
| `npm run docker:up` | Build and run full Docker Compose stack |

---

## Monorepo Architecture

```text
Skemly-ai/
├── apps/
│   ├── frontend/                 # React 18 + Vite + React Flow + Monaco IDE
│   │   └── src/
│   │       ├── components/       # Editor, Canvas, Shapes, Properties, Export, UI
│   │       ├── domain/           # Canonical DSL parser, graph diff, shape registry
│   │       ├── hooks/            # Auto-save, streaming AI generation
│   │       ├── layouts/          # Auth and Dashboard layouts
│   │       ├── pages/            # Landing, Dashboard, Editor, Docs, API Docs, Auth
│   │       └── stores/           # Zustand auth, workspace, diagram, editor stores
│   └── backend/                  # Express REST API + Socket.IO server
│       └── src/
│           ├── config/           # MongoDB (IPv4-safe), Redis fallback, template seeding
│           ├── controllers/      # REST route handlers
│           ├── middleware/       # Auth, rate limiting, idempotency, error handling
│           ├── models/           # Mongoose schemas (User, Workspace, Diagram, Note)
│           ├── modules/          # AI providers (Groq, Mock), domain IR validation & repair
│           ├── routes/           # Versioned /api/v1 Express routers
│           ├── services/         # AI, auth, diagram, email, export, billing services
│           └── sockets/          # Socket.IO real-time presence handlers
├── packages/                     # Shared monorepo packages (domain, diagram-parser, shared-types)
├── Docs/                         # Engineering & DSL/Editor documentation
├── architecture/                 # System architecture & API endpoint catalog
└── docker-compose.yml            # Containerized Mongo, Redis, Backend, Frontend stack
```

---

## Documentation Index

- **[Docs/README.md](./Docs/README.md)** — Documentation overview and verification checklist
- **[Docs/DSL_AND_EDITOR_GUIDE.md](./Docs/DSL_AND_EDITOR_GUIDE.md)** — Markdown DSL syntax, Shapes drag-and-drop, Inspector, AI Insights, and Export guide
- **[architecture/system_architecture.md](./architecture/system_architecture.md)** — System topology, Database/Redis resilience, Diagram IR, and Socket.IO design
- **[architecture/api_endpoints.md](./architecture/api_endpoints.md)** — Complete `/api/v1` REST API catalog and frontend mapping
- **[Docs/SCHEMELY_ENGINEERING_INTERVIEW_GUIDE.md](./Docs/SCHEMELY_ENGINEERING_INTERVIEW_GUIDE.md)** — Deep-dive engineering architecture guide
