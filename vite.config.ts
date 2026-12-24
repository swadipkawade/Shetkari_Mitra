import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function localMandiApiPlugin(): Plugin {
  return {
    name: 'local-mandi-api',
    configureServer(server) {
      server.middlewares.use('/api/mandi', async (req, res, next) => {
        if (req.method !== 'GET') return next();
        try {
          const { default: handler } = await import('./api/mandi.ts');
          const wrappedRes = {
            setHeader: (name: string, value: string) => res.setHeader(name, value),
            status: (code: number) => ({
              json: (body: unknown) => {
                res.statusCode = code;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify(body));
              },
            }),
          };
          await handler({ method: req.method }, wrappedRes);
        } catch {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              status: 'error',
              message: 'Aajcha bajar bhav ajun update zala nahi, thodya velane try kara',
              records: [],
            })
          );
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), localMandiApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      strictPort: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
