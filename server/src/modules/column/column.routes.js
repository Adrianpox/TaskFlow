import { authMiddleware } from '../../shared/auth/auth.middleware.js';
import { ColumnController } from './column.controller.js';
export async function columnRoutes(app) {
    const controller = new ColumnController();
    app.post('/', {
        preHandler: authMiddleware,
    }, async (request) => {
        return controller.create(request.auth.userId, request.body);
    });
    app.get('/', {
        preHandler: authMiddleware,
    }, async (request) => {
        return controller.findAll(request.auth.userId, request.query);
    });
    app.get('/:id', {
        preHandler: authMiddleware,
    }, async (request) => {
        return controller.findById(request.auth.userId, request.params.id);
    });
    app.patch('/:id', {
        preHandler: authMiddleware,
    }, async (request) => {
        return controller.update(request.auth.userId, request.params.id, request.body);
    });
    app.delete('/:id', {
        preHandler: authMiddleware,
    }, async (request) => {
        return controller.delete(request.auth.userId, request.params.id);
    });
}
//# sourceMappingURL=column.routes.js.map