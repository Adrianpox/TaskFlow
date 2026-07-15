import { app } from './app/app.js';
import { env } from './config/env.js';
import { prisma } from './prisma/client.js';
import { registerPlugins } from './shared/plugins/index.js';
import { authRoutes } from './modules/auth/index.js';
import { workspaceRoutes } from './modules/workspace/workspace.routes.js';
import { projectRoutes } from './modules/project/project.routes.js';
import { boardRoutes } from './modules/board/board.routes.js';
import { columnRoutes } from './modules/column/column.routes.js';
import { taskRoutes } from './modules/task/task.routes.js';
await app.register(workspaceRoutes, {
    prefix: '/api/workspaces',
});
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
        await app.register(projectRoutes, {
            prefix: '/api/projects',
        });
        await app.register(boardRoutes, {
            prefix: '/api/boards',
        });
        await app.register(columnRoutes, {
            prefix: '/api/columns',
        });
        await app.register(taskRoutes, {
            prefix: '/api/tasks',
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