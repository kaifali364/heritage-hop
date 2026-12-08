import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import guideHandler from './api/guide.js';

function localGuideApi() {
  return {
    name: 'heritage-hop-local-guide-api',
    configureServer(server) {
      server.middlewares.use('/api/guide', async (req, res) => {
        if (req.method === 'POST') {
          try {
            let raw = '';
            for await (const chunk of req) {
              raw += chunk;
              if (raw.length > 5_500_000) { res.statusCode = 413; res.end('{"error":"Recording is too large."}'); return; }
            }
            req.body = JSON.parse(raw || '{}');
          } catch { res.statusCode = 400; res.end('{"error":"Invalid request."}'); return; }
        }
        await guideHandler(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return { plugins: [react(), localGuideApi()] };
});
