# Schemely AI — DSL Syntax & Visual Editor Guide

This guide documents the Markdown DSL syntax, canvas interactions, AI Copilot & Insights workflows, and export options in Schemely AI.

---

## 1. Diagram Markdown DSL Syntax

Every line in the **Syntax Editor** defines either a node or a connection between two nodes. The canonical parser (`apps/frontend/src/domain/diagramParser.ts`) updates the React Flow canvas in real time while preserving existing manual node positions.

### Node Shapes

| Syntax | Rendered Kind | Use Case |
| :--- | :--- | :--- |
| `[Process Name]` | Process (`node`) | Microservice, API, worker, or standard step |
| `{Condition?}` | Decision (`decision`) | Conditional branch / router |
| `(Start)` / `(End)` | Terminal (`startend`) | Entry or exit pill |
| `[[PostgreSQL]]` | Database (`database`) | Relational, NoSQL, or cache data store |
| `Users[Name\nEmail]` | Entity (`entity`) | Multi-line schema / table card |
| `Client::actor` | Actor (`actor`) | User, browser, or external system |
| `Events::queue` | Queue (`queue`) | Kafka, SQS, RabbitMQ topic/broker |
| `[Label\|w:160,h:80,shape:rectangle]` | Resizable Shape (`resizableShape`) | Custom-sized rectangle, circle, or rounded container |

> **Keyword-based icons**: Labels containing keywords such as `database`/`db`, `redis`/`cache`, `kafka`/`queue`, `user`/`actor`, `cloud`/`aws`/`gcp`/`azure`, `docker`, or `kubernetes` automatically receive matching node icons.

### Connections (Arrows)

| Syntax | Meaning | Visual Style |
| :--- | :--- | :--- |
| `[A] --> [B]` | Standard flow | Solid line with closed arrow |
| `[A] ==> [B]` | Critical / primary path | Bold solid line |
| `[A] -.-> [B]` | Async / event / indirect flow | Dashed line with closed arrow |
| `[A] -> [B]` | Simple arrow | Solid line with closed arrow |
| `[A] --- [B]` | Association | Solid line without arrow |
| `[A] -- Label --> [B]` | Labeled connection | Solid line with inline label |
| `[A] -->|Label| [B]` | Piped label connection | Solid line with inline label |
| `[A] -. Label .-> [B]` | Labeled async flow | Dashed line with inline label |

### Example Architecture

```text
[Client] ==> [CDN]
[CDN] --> [API Gateway]
[API Gateway] --> [Auth Service]
[API Gateway] --> [Order Service]
[Auth Service] --> [[User DB]]
[Order Service] --> [[Order DB]]
[Order Service] -.-> [Kafka Queue]
[Kafka Queue] -.-> [Order Worker]
[Order Worker] --> [[Redis Cache]]
```

---

## 2. Visual Canvas, Shapes & Properties Inspector

- **Drag & Drop from Shapes**: Open the **Shapes** drawer (`P`) and drag any basic shape, flowchart symbol, ERD block, or cloud/security/UI icon directly onto the canvas. Nodes snap to the `20px` grid when **Snap On** is active and auto-select for immediate editing.
- **Quick-Add Handles**: Clicking any node reveals `+` quick-add buttons on all four sides (`top`, `right`, `bottom`, `left`) to append connected steps immediately.
- **Properties -> Element**: Customize node label, node kind (or shape type for resizable shapes), fill/border/text colors, font family/size/alignment, width/height, view visibility (`Infrastructure`, `Data`, `Security`), and linked requirements.
- **Properties -> Canvas**: Inspect node/edge counts, customize paper background color, and toggle **Dot Grid** or **Ruler**.
- **Active View Filter**: Switch between `Logical View`, `Infrastructure`, `Data View`, and `Security View` from the canvas toolbar to isolate tagged components.

---

## 3. AI Copilot & Architecture Insights

- **AI Copilot (`Ctrl+I`)**:
  - **Generate code**: Streams DSL proposals from natural-language prompts. Changes stay in preview (`Apply proposal` / `Append to diagram`) until you confirm.
  - **Improve**: Audits the current diagram and returns actionable architectural improvements.
  - **Explain**: Generates a plain-English walkthrough of the full system or currently selected nodes.
- **Insights Menu**:
  - **Review Scorecard**: Scores `Scalability`, `Availability`, `Security`, `Observability`, `Simplicity`, and `Overall` out of 10 with concrete findings.
  - **Tradeoffs Analysis**: Compares key design decisions against alternatives with pros, cons, and recommendations.
  - **Requirements Map**: Create requirements (`REQ-1`, etc.), link them to nodes in the Element inspector, and track coverage percentage.
  - **Interactive Interview**: 4-step wizard covering domain, scale, state/databases, and communication protocols.

---

## 4. Export & Keyboard Shortcuts

Open **Export (`Ctrl+E`)** to download:
- **PNG**: `1x`, `2x`, or `3x` resolution; `Dark`, `Light`, or `Transparent` background; `0–64px` padding; `Full`, `Viewport`, or `Selection` area.
- **SVG**: Vector graphic framed tightly around the target bounds.
- **JSON**: Raw diagram syntax / definition export.

Common shortcuts:
- `Ctrl + S`: Save immediately
- `Ctrl + I`: Open AI Copilot
- `Ctrl + E`: Open Export modal
- `Ctrl + D`: Duplicate selected nodes
- `Ctrl + Z` / `Ctrl + Y`: Undo / Redo canvas changes
- `Delete` / `Backspace`: Remove selected nodes/edges
- `?`: Open Keyboard Shortcuts modal
