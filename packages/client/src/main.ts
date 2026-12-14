import { createScene } from './scene.js';
import { connectToServer, serverUrlFrom } from './connection.js';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
const status = document.querySelector<HTMLDivElement>('#status');
if (!canvas || !status) throw new Error('Missing #game canvas or #status element');

const scene = createScene(canvas);
scene.start();

connectToServer(serverUrlFrom(window.location, import.meta.env.VITE_SERVER_URL), (state) => {
  status.dataset.state = state;
  status.textContent = state === 'online' ? 'Online' : 'Offline';
});
