import { AppError } from '../errors/index.js';
export function registerErrorHandler(app) {
    app.setErrorHandler((error, request, reply) => {
        if (error instanceof AppError) {
            return reply.status(error.statusCode).send({
                message: error.message,
            });
        }
        request.log.error(error);
        return reply.status(500).send({
            message: 'Internal Server Error',
        });
    });
}
//# sourceMappingURL=error-handler.js.map