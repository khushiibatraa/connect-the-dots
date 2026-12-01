import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createGameServerMiddleware } from './server/gameServer.js';

function connectTheDotsServerPlugin() {
  const middleware = createGameServerMiddleware();
  return {
    name: 'connect-the-dots-server',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), connectTheDotsServerPlugin()],
});
