import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { barberoRedirects, barberoRoutes } from './src/routes/routes.js';

function barberoPermalinkRedirects() {
    return {
        name: 'barbero-permalink-redirects',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const rawUrl = req.url ?? '/';
                const queryIndex = rawUrl.indexOf('?');
                const pathname = queryIndex === -1 ? rawUrl : rawUrl.slice(0, queryIndex);
                const query = queryIndex === -1 ? '' : rawUrl.slice(queryIndex);
                const target = barberoRedirects[pathname];
                if (target) {
                    res.statusCode = 301;
                    res.setHeader('Location', target + query);
                    res.end();
                    return;
                }
                next();
            });
        },
    };
}

export default defineConfig({
    appType: 'mpa',
    base: '/',
    plugins: [barberoPermalinkRedirects()],
    esbuild: {
        jsx: 'automatic',
    },
    server: {
        watch: {
            ignored: ['**/backups/**', '**/html/**', '**/.barbero-render/**', '**/.barbero-work/**'],
        },
    },
    build: {
        rollupOptions: {
            input: Object.fromEntries(barberoRoutes.map(({ id, file }) => [id, resolve(file)])),
        },
    },
});
