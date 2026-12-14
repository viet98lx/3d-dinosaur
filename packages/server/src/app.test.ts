import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { WebSocket } from 'ws';
import { PROTOCOL_VERSION, type ServerMessage } from '@dino/shared';
import { createGameServer, type GameServer } from './app.js';

let server: GameServer;
let port: number;

beforeEach(async () => {
  server = createGameServer();
  port = await server.listen(0);
});

afterEach(async () => {
  await server.close();
});

function nextMessage(ws: WebSocket): Promise<ServerMessage> {
  return new Promise((resolve) => {
    ws.once('message', (data) => resolve(JSON.parse(data.toString()) as ServerMessage));
  });
}

async function connect(): Promise<WebSocket> {
  const ws = new WebSocket(`ws://localhost:${port}`);
  await new Promise((resolve, reject) => {
    ws.once('open', resolve);
    ws.once('error', reject);
  });
  return ws;
}

describe('game server', () => {
  it('answers /health', async () => {
    const res = await fetch(`http://localhost:${port}/health`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'ok', protocol: PROTOCOL_VERSION });
  });

  it('welcomes a client with the right protocol', async () => {
    const ws = await connect();
    const reply = nextMessage(ws);
    ws.send(JSON.stringify({ type: 'hello', protocol: PROTOCOL_VERSION }));
    expect(await reply).toMatchObject({ type: 'welcome', protocol: PROTOCOL_VERSION });
    ws.close();
  });

  it('rejects a protocol mismatch', async () => {
    const ws = await connect();
    const reply = nextMessage(ws);
    ws.send(JSON.stringify({ type: 'hello', protocol: PROTOCOL_VERSION + 1 }));
    expect(await reply).toMatchObject({ type: 'error', code: 'protocol_mismatch' });
  });

  it('rejects garbage', async () => {
    const ws = await connect();
    const reply = nextMessage(ws);
    ws.send('hello?');
    expect(await reply).toMatchObject({ type: 'error', code: 'bad_message' });
    ws.close();
  });
});
