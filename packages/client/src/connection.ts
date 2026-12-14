import { DEFAULT_SERVER_PORT, PROTOCOL_VERSION, type ServerMessage } from '@dino/shared';

export type ConnectionState = 'online' | 'offline';

interface LocationLike {
  protocol: string;
  hostname: string;
}

/**
 * Work out the game server's WebSocket URL.
 * An explicit URL (VITE_SERVER_URL at build time) wins; otherwise use the page's host on the default port.
 */
export function serverUrlFrom(location: LocationLike, override?: string): string {
  if (override) return override;
  const scheme = location.protocol === 'https:' ? 'wss' : 'ws';
  return `${scheme}://${location.hostname}:${DEFAULT_SERVER_PORT}`;
}

/** Connect, say hello, and report online/offline. Retries every 5 s while offline. */
export function connectToServer(url: string, onState: (state: ConnectionState) => void): void {
  let ws: WebSocket;
  try {
    ws = new WebSocket(url);
  } catch {
    onState('offline');
    return;
  }

  ws.addEventListener('open', () => {
    ws.send(JSON.stringify({ type: 'hello', protocol: PROTOCOL_VERSION }));
  });
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(String(event.data)) as ServerMessage;
    onState(msg.type === 'welcome' ? 'online' : 'offline');
  });
  ws.addEventListener('close', () => {
    onState('offline');
    setTimeout(() => connectToServer(url, onState), 5000);
  });
}
