import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { handleGuestbookGet, handleGuestbookPost } from './api/_lib/guestbookCore.js';

function localGuestbookApiPlugin() {
  return {
    name: 'local-guestbook-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');

      server.middlewares.use('/api/guestbook', async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'POST') {
          return next();
        }

        try {
          const chunks = [];
          if (req.method === 'POST') {
            for await (const chunk of req) {
              chunks.push(chunk);
            }
          }
          const rawBody = chunks.length > 0 ? Buffer.concat(chunks).toString('utf8') : undefined;
          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) {
            if (typeof v === 'string') headers.set(k, v);
          }

          const webRequest = new Request(`http://localhost:5173${req.originalUrl || req.url}`, {
            method: req.method,
            headers,
            body: req.method === 'POST' ? rawBody : undefined,
          });

          const result =
            req.method === 'GET'
              ? await handleGuestbookGet(webRequest, env)
              : await handleGuestbookPost(webRequest, env);

          res.statusCode = result.status;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          if (result.headers) {
            for (const [k, v] of Object.entries(result.headers)) {
              res.setHeader(k, v);
            }
          }
          res.end(JSON.stringify(result.body));
        } catch (err) {
          console.error('Local /api/guestbook error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: 'Local guestbook handler error.' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localGuestbookApiPlugin()],
});
