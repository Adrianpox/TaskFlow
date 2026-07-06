import { app } from './app/app.js';
import { env } from './config/env.js';
import { prisma } from './prisma/client.js';
import { registerPlugins } from './shared/plugins/index.js';
import { authRoutes } from './modules/auth/index.js';
app.get('/', async () => {
    return {
        status: 'ok',
    };
});
async function start() {
    try {
        await prisma.$connect();
        await registerPlugins(app);
        await app.register(authRoutes, {
            prefix: '/api/auth',
        });
        await app.listen({
            host: '0.0.0.0',
            port: env.port,
        });
        app.log.info('Server started');
    }
    catch (error) {
        app.log.error(error);
        process.exit(1);
    }
}
start();
process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit(0);
});
process.on('SIGTERM', async () => {
    await prisma.$disconnect();
    process.exit(0);
});
//# sourceMappingURL=server.js.map