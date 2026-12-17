import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In dev, /api/ask runs inside the Vite server, so one command starts everything.
const api = () => ({
  name: 'zerohack-api',
  configureServer(server) {
    server.middlewares.use('/api/ask', async (req, res) => {
      const { default: handler } = await server.ssrLoadModule('/server/handler.js');
      handler(req, res);
    });
  },
});

export default defineConfig({ plugins: [react(), api()] });
