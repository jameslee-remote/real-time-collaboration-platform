import { randomUUID } from 'node:crypto';
import { WebSocketServer, type WebSocket } from 'ws';
import { applyOperation, type DocumentState, type Operation } from '@commonroom/collaboration-engine';
import { EventStore } from '@commonroom/event-store';

const port = Number(process.env.GATEWAY_PORT ?? 4000);
const store = new EventStore();
const documents = new Map<string, DocumentState>();
const rooms = new Map<string, Set<WebSocket>>();
const server = new WebSocketServer({ port });

server.on('connection', (socket) => {
  let roomId = '';
  socket.on('message', async (raw) => {
    const message = JSON.parse(raw.toString()) as { type: string; documentId?: string; operation?: Omit<Operation, 'id' | 'createdAt'> };
    if (message.type === 'join' && message.documentId) {
      roomId = message.documentId;
      if (!rooms.has(roomId)) rooms.set(roomId, new Set());
      rooms.get(roomId)?.add(socket);
      const state = documents.get(roomId) ?? { documentId: roomId, content: '', version: 0 };
      documents.set(roomId, state);
      socket.send(JSON.stringify({ type: 'document_state', state }));
    }
    if (message.type === 'operation' && message.operation && roomId) {
      const operation: Operation = { ...message.operation, id: randomUUID(), createdAt: new Date().toISOString() };
      const current = documents.get(roomId) ?? { documentId: roomId, content: '', version: 0 };
      const next = applyOperation(current, operation);
      documents.set(roomId, next);
      await store.append(operation);
      rooms.get(roomId)?.forEach((peer) => peer.send(JSON.stringify({ type: 'operation', operation, state: next })));
    }
  });
  socket.on('close', () => { if (roomId) rooms.get(roomId)?.delete(socket); });
});

console.log(`WebSocket gateway listening on ws://localhost:${port}`);
