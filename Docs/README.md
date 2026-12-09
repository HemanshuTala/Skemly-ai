# Schemely AI Documentation

This folder contains technical, usage, and architecture documentation for the **Schemely AI** system-design platform.

## Documents

- **[../README.md](../README.md)** — Project setup, environment configuration, monorepo layout, and npm scripts.
- **[DSL_AND_EDITOR_GUIDE.md](./DSL_AND_EDITOR_GUIDE.md)** — Markdown DSL syntax, Shapes drag-and-drop, Element Properties, Architecture Critic, AI Insights, and PNG/SVG/JSON export reference.
- **[../architecture/system_architecture.md](../architecture/system_architecture.md)** — System topology, MongoDB/Redis resilience, Diagram IR, AI provider fallback chain, and Socket.IO design.
- **[../architecture/api_endpoints.md](../architecture/api_endpoints.md)** — Complete `/api/v1` REST API catalog and frontend integration map.
- **[SCHEMELY_ENGINEERING_INTERVIEW_GUIDE.md](./SCHEMELY_ENGINEERING_INTERVIEW_GUIDE.md)** — Deep-dive engineering walkthrough covering parser determinism, graph operations, concurrency, security, and failure handling.

## Local Build, Test & Verification

1. **Build all workspaces** (TypeScript check + Vite bundle):
   ```bash
   npm run build
   ```
2. **Run automated test suites** (Backend Jest suite + Frontend domain tests):
   ```bash
   npm test
   ```
3. **Run development servers**:
   ```bash
   npm run dev
   ```
   - **Frontend**: `http://localhost:5173` (in-app docs at `/docs`, API reference at `/api-docs`)
   - **Backend**: `http://localhost:5000` (health check at `GET /health`)

4. **Optional containerized databases / full stack**:
   ```bash
   npm run services   # MongoDB + Redis only
   npm run docker:up  # Full stack (Mongo, Redis, Backend, Frontend)
   ```

## Smoke-Test Checklist

- `GET http://localhost:5000/health` returns `{"status":"ok"}`
- Registration (`/register`) and Login (`/login`) succeed and auto-create a personal workspace
- Built-in templates load from MongoDB at `/templates`
- AI Copilot (`Generate code`, `Improve`, `Explain`) and Insights (`Review Scorecard`, `Tradeoffs Analysis`, `Requirements Map`, `Interactive Interview`) succeed
- Shapes drag-and-drop, node selection (`QuickAdd` `+`), and `Properties -> Element` edits update the canvas and sync back to DSL
- Export modal generates crisp `PNG`, `SVG`, and `JSON` downloads using the diagram title slug
