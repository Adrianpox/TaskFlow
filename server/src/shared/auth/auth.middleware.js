import { AppError } from '../errors/index.js';
import { JwtService } from './jwt.service.js';
const jwtService = new JwtService();
export async function authMiddleware(request, _reply) {
    const authorization = request.headers.authorization;
    if (!authorization) {
        throw new AppError('Unauthorized', 401);
    }
    const [type, token] = authorization.split(' ');
    if (type !== 'Bearer' || !token) {
        throw new AppError('Unauthorized', 401);
    }
    try {
        request.auth = jwtService.verify(token);
    }
    catch {
        throw new AppError('Unauthorized', 401);
    }
}
//# sourceMappingURL=auth.middleware.js.map