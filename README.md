# Dino 3D

A 3D take on the browser dinosaur runner: race other players online, or play solo with no internet.

Planned in Jira, project **SCRUM** (epics SCRUM-5 to SCRUM-10). Branches and pull requests start with the Jira key, e.g. `feature/SCRUM-14-3d-scene`, so they show up on the ticket.

## Layout

| Package           | What it is                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------- |
| `packages/shared` | Game rules, constants and network message types, used by both client and server               |
| `packages/client` | Browser game: Vite + TypeScript + Three.js                                                    |
| `packages/server` | Multiplayer game server: Node + WebSocket (`ws`), with a `/health` endpoint for deploy checks |

## Getting started

Needs Node 22 (see `.nvmrc`).

```bash
npm install
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:8787 (WebSocket on the same port; `GET /health` returns `{"status":"ok"}`)

The badge in the top-right corner shows **Online** when the client can reach the server.

To point the client at another server, set `VITE_SERVER_URL` (e.g. `VITE_SERVER_URL=wss://game.example.com npm run dev`).

## Scripts

| Command                 | Does                                    |
| ----------------------- | --------------------------------------- |
| `npm run dev`           | Run client and server with hot reload   |
| `npm run lint`          | ESLint + Prettier check                 |
| `npm run format`        | Fix formatting                          |
| `npm run typecheck`     | TypeScript checks for every package     |
| `npm test`              | Unit tests (Vitest)                     |
| `npm run test:coverage` | Unit tests with coverage in `coverage/` |
| `npm run build`         | Production build of all packages        |

## CI

`.github/workflows/ci.yml` runs on every pull request and every push to `main`: install → lint → type-check → unit tests with coverage → build. The coverage report and client build are attached to each run as artifacts, and a coverage table appears in the run summary.

To stop broken code reaching `main`, turn on branch protection in **Settings → Branches** and require the **Lint, type-check, test and build** check to pass before merging.
