import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';
export async function registerSwagger(app) {
    await app.register(swagger, {
        openapi: {
            info: {
                title: 'TaskFlow API',
                version: '1.0.0',
            },
        },
    });
    await app.register(swaggerUI, {
        routePrefix: '/docs',
    });
}
//# sourceMappingURL=swagger.js.map