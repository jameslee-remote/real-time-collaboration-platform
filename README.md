# Commonroom

A full-stack collaborative document platform foundation inspired by Google Docs. The repository now includes a Next.js client, Node.js WebSocket gateway, TypeScript collaboration engine, PostgreSQL event store, and Java/Spring permissions service.

## Full-stack setup

Requirements: Node.js 20+, Docker Desktop, and Java 21/Maven for the permissions service.

```powershell
npm install
Copy-Item .env.example .env
docker compose up -d
npm run dev:gateway
npm run dev:web
```

Open `http://localhost:3000`. The Next.js landing screen links to the migrated workspace at `/prototype/`. Run the Java service separately with `mvn -f services/permissions spring-boot:run`.

## Run locally

Because this prototype is dependency-free, open [index.html](index.html) directly in a browser.

To serve it locally with Python:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Included

- Editable document canvas with bold, italic, underline, list, and quote formatting
- Workspace navigation with collections and recent documents
- Document switching with live breadcrumb updates
- Collaborator presence indicators and online status
- Comment threads with resolve actions
- Version history with restore feedback
- Search overlay
- Share and new-document feedback states
- Responsive layout for smaller screens

## Project structure

- `apps/web` - Next.js App Router client and migrated prototype assets
- `apps/gateway` - WebSocket document rooms and operation broadcast
- `packages/collaboration-engine` - versioned document operations and OT primitives
- `packages/event-store` - PostgreSQL event persistence adapter
- `services/permissions` - Spring Boot permission checks
- `infra/postgres/migrations` - documents, events, comments, and permissions schema
- `index.html`, `styles.css`, `app.js` - original dependency-free prototype

## Collaboration architecture

The project architecture is:

```text
Next.js client
    |
WebSocket gateway
    |
Collaboration engine
    |
Event store
    |
PostgreSQL
```

The current foundation includes:

- Operational Transformation primitives and WebSocket rooms per document
- Event-sourced document operations persisted in PostgreSQL
- Redis included in Docker Compose for future horizontal gateway scaling
- Comment and permission tables, with Java role checks for viewer, commenter, editor, and owner

## Validation

Validation:

```powershell
node --check app.js
npm run typecheck
npm run build
```
