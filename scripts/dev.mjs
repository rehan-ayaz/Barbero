import { createServer } from 'vite';

const server = await createServer({
    server: { host: '127.0.0.1' },
});

for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, async () => {
        await server.close();
    });
}

await server.listen();
server.printUrls();
