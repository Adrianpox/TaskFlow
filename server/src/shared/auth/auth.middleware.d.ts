import type { FastifyReply, FastifyRequest } from 'fastify';
declare module 'fastify' {
    interface FastifyRequest {
        auth: {
            userId: string;
            email: string;
        };
    }
}
export declare function authMiddleware(request: FastifyRequest, _reply: FastifyReply): Promise<void>;
//# sourceMappingURL=auth.middleware.d.ts.map