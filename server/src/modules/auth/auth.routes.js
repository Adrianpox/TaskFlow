import { AuthController } from './auth.controller.js';
import { authMiddleware } from '../../shared/auth/auth.middleware.js';
export async function authRoutes(app) {
    const controller = new AuthController();
    app.post('/register', async (request) => {
        return controller.register(request.body);
    });
    app.post('/login', async (request) => {
        return controller.login(request.body);
    });
    app.get('/me', {
        preHandler: authMiddleware,
    }, async (request) => {
        return controller.me(request.auth.userId);
    });
}
//# sourceMappingURL=auth.routes.js.map