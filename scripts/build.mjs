import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'vite';
import { barberoRoutes } from '../src/routes/routes.js';

await build();
await build({
    configFile: false,
    base: '/',
    esbuild: { jsx: 'automatic' },
    build: {
        ssr: 'src/render.jsx',
        outDir: '.barbero-render',
        copyPublicDir: false,
    },
});

const { barberoRenderPage } = await import('../.barbero-render/render.js');

await Promise.all(
    barberoRoutes.map(async ({ id, file }) => {
        const distFile = `dist/${file}`;
        const html = await readFile(distFile, 'utf8');
        await writeFile(distFile, html.replace('<!-- barbero-render -->', barberoRenderPage(id)));
    })
);
