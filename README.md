# Commonroom

A collaborative document workspace prototype inspired by Google Docs. Commonroom focuses on calm, context-rich teamwork with shared documents, presence, comments, and version history.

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

- `index.html` - application markup and document content
- `styles.css` - responsive visual system and layout
- `app.js` - local interaction behavior

## Collaboration architecture

The current version is a front-end prototype with local interaction state. The intended production architecture is:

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

A production implementation can add:

- Operational Transformation or CRDT-based editing
- WebSocket rooms per document
- Event-sourced document operations and version snapshots
- Presence heartbeats with connection expiry
- Comment and permission APIs
- Redis or another shared pub/sub layer for horizontal WebSocket scaling
- PostgreSQL persistence for users, documents, operations, comments, and audit history

## Validation

The current JavaScript passes:

```powershell
node --check app.js
```
