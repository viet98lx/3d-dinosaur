import { DEFAULT_SERVER_PORT } from '@dino/shared';
import { createGameServer } from './app.js';

const port = Number(process.env.PORT ?? DEFAULT_SERVER_PORT);
const server = createGameServer();

const bound = await server.listen(port);
console.log(`Game server listening on http://localhost:${bound} (WebSocket on the same port)`);

const shutdown = () => {
  console.log('Shutting down…');
  void server.close().then(() => process.exit(0));
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
