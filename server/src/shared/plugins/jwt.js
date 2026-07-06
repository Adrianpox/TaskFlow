import jwt from '@fastify/jwt';
export async function registerJwt(app) {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not defined');
    }
    await app.register(jwt, {
        secret,
    });
}
//# sourceMappingURL=jwt.js.map