import jwt from 'jsonwebtoken';
export class JwtService {
    secret;
    constructor() {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET is not defined');
        }
        this.secret = secret;
    }
    sign(payload) {
        return jwt.sign(payload, this.secret, {
            expiresIn: '15m',
        });
    }
    verify(token) {
        return jwt.verify(token, this.secret);
    }
}
//# sourceMappingURL=jwt.service.js.map