'use client';

import { useEffect, useState } from 'react';

export default function HomePage() {
  const [connected, setConnected] = useState(false);
  useEffect(() => {
    const socket = new WebSocket(process.env.NEXT_PUBLIC_GATEWAY_URL ?? 'ws://localhost:4000');
    socket.addEventListener('open', () => setConnected(true));
    socket.addEventListener('close', () => setConnected(false));
    return () => socket.close();
  }, []);
  return <main className="shell">
    <header><div className="brand">commonroom</div><div className="status"><i />{connected ? 'Gateway connected' : 'Gateway offline'}</div></header>
    <section className="hero"><div className="eyebrow">REAL-TIME COLLABORATION PLATFORM</div><h1>Make space for better work together.</h1><p>A production-ready foundation for shared documents, presence, comments, version history, conflict resolution, and permissions.</p><button className="connect" onClick={() => window.location.href = '/prototype'}>Open workspace prototype</button>
      <div className="cards"><article className="card"><span>01 / ENGINE</span><h2>Operational transforms</h2><p>Versioned text operations are validated, applied, and broadcast per document room.</p></article><article className="card"><span>02 / EVENTS</span><h2>Event-sourced history</h2><p>Every edit is persisted as an immutable event ready for replay and snapshots.</p></article><article className="card"><span>03 / ACCESS</span><h2>Permission boundaries</h2><p>Document roles are represented in PostgreSQL and exposed through the Java service boundary.</p></article></div>
    </section>
  </main>;
}
