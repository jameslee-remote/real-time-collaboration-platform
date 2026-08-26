import { Pool } from 'pg';

export type Operation = {
  id: string;
  documentId: string;
  clientId: string;
  userId: string;
  baseVersion: number;
  position: number;
  deleteCount: number;
  insertText: string;
  createdAt: string;
};

export class EventStore {
  private readonly pool: Pool;
  constructor(connectionString = process.env.DATABASE_URL) { this.pool = new Pool({ connectionString }); }
  async append(operation: Operation): Promise<void> {
    await this.pool.query('INSERT INTO document_events (id, document_id, client_id, user_id, base_version, position, delete_count, insert_text, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)', [operation.id, operation.documentId, operation.clientId, operation.userId, operation.baseVersion, operation.position, operation.deleteCount, operation.insertText, operation.createdAt]);
  }
  async close(): Promise<void> { await this.pool.end(); }
}
