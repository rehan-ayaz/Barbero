import { existsSync, readFileSync } from 'node:fs';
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

function barberoNotFoundFallback() {
    const rootDir = resolve('.');
    return {
        name: 'barbero-not-found-fallback',
        configureServer(server) {
            return () => {
                server.middlewares.use(async (req, res, next) => {
                    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
                    const rawUrl = req.url ?? '/';
                    const pathname = rawUrl.split('?')[0];
                    if (
                        pathname.startsWith('/@') ||
                        pathname.startsWith('/src/') ||
                        pathname.startsWith('/node_modules/')
                    ) {
                        return next();
                    }
                    const relPath = pathname.replace(/^\/+/, '');
                    const targetFile = relPath === '' || relPath.endsWith('/') ? `${relPath}index.html` : relPath;
                    const resolved = resolve(rootDir, targetFile);
                    if (resolved.startsWith(rootDir) && existsSync(resolved)) {
                        return next();
                    }
                    const dotExt = pathname.includes('.') ? pathname.slice(pathname.lastIndexOf('.')).toLowerCase() : '';
                    if (dotExt && dotExt !== '.html' && dotExt !== '.htm') return next();

                    try {
                        const template = readFileSync(resolve(rootDir, '404.html'), 'utf8');
                        const html = await server.transformIndexHtml(rawUrl, template);
                        res.statusCode = 404;
                        res.setHeader('Content-Type', 'text/html; charset=utf-8');
                        res.end(req.method === 'HEAD' ? undefined : html);
                    } catch (err) {
                        next(err);
                    }
                });
            };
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
                const route = barberoRoutes.find((r) => r.id === match[1]);
                if (!route || route.hidden) return html;
                return html.replace('</head>', `    <link rel="canonical" href="${route.path}">\n</head>`);
            },
        },
    };
}

export default defineConfig({
    appType: 'mpa',
    base: '/',
    plugins: [barberoPermalinkRedirects(), barberoCanonicalLink(), barberoNotFoundFallback()],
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
