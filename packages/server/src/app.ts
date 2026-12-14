import { createServer, type Server } from 'node:http';
import { WebSocketServer, type WebSocket } from 'ws';
import { PROTOCOL_VERSION, parseClientMessage, type ServerMessage } from '@dino/shared';

export interface GameServer {
  http: Server;
  wss: WebSocketServer;
  /** Resolves with the port actually bound (useful when started on port 0 in tests). */
  listen(port: number): Promise<number>;
  close(): Promise<void>;
}

function send(ws: WebSocket, msg: ServerMessage): void {
  ws.send(JSON.stringify(msg));
}

export function createGameServer(): GameServer {
  const http = createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', protocol: PROTOCOL_VERSION }));
      return;
    }
    res.writeHead(404).end();
  });

  const wss = new WebSocketServer({ server: http });

  wss.on('connection', (ws) => {
    ws.on('message', (data) => {
      const msg = parseClientMessage(data.toString());
      if (!msg) {
        send(ws, { type: 'error', code: 'bad_message', message: 'Unrecognised message' });
        return;
      }
      if (msg.protocol !== PROTOCOL_VERSION) {
        send(ws, {
          type: 'error',
          code: 'protocol_mismatch',
          message: `Server speaks protocol ${PROTOCOL_VERSION}, client sent ${msg.protocol}`,
        });
        ws.close();
        return;
      }
      send(ws, { type: 'welcome', protocol: PROTOCOL_VERSION, serverTime: Date.now() });
    });
  });

  return {
    http,
    wss,
    listen(port) {
      return new Promise((resolve) => {
        http.listen(port, () => {
          const addr = http.address();
          resolve(typeof addr === 'object' && addr ? addr.port : port);
        });
      });
    },
    close() {
      return new Promise((resolve, reject) => {
        for (const client of wss.clients) client.terminate();
        wss.close();
        http.close((err) => (err ? reject(err) : resolve()));
      });
    },
  };
}
