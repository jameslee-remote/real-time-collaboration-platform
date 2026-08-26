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

export type DocumentState = { documentId: string; content: string; version: number };

export function applyOperation(state: DocumentState, operation: Operation): DocumentState {
  if (operation.baseVersion > state.version) throw new Error('Operation is ahead of the document version');
  const position = Math.max(0, Math.min(operation.position, state.content.length));
  const end = Math.min(position + operation.deleteCount, state.content.length);
  return { ...state, content: `${state.content.slice(0, position)}${operation.insertText}${state.content.slice(end)}`, version: state.version + 1 };
}

export function transformOperation(operation: Operation, against: Operation): Operation {
  if (against.position <= operation.position) {
    const delta = against.insertText.length - against.deleteCount;
    return { ...operation, position: Math.max(0, operation.position + delta) };
  }
  return operation;
}
