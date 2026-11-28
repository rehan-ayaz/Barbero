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

function barberoCanonicalLink() {
    return {
        name: 'barbero-canonical-link',
        transformIndexHtml: {
            order: 'post',
            handler(html) {
                const match = html.match(/data-barbero-page="([^"]+)"/);
                if (!match) return html;
                const canonical = barberoRoutes.find((r) => r.id === match[1])?.path ?? '/';
                return html.replace('</head>', `    <link rel="canonical" href="${canonical}">\n</head>`);
            },
        },
    };
}

export default defineConfig({
    appType: 'mpa',
    base: '/',
    plugins: [barberoPermalinkRedirects(), barberoCanonicalLink()],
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
