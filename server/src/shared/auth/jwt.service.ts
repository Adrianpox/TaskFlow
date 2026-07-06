import jwt from 'jsonwebtoken';

type JwtPayload = {
  userId: string;
  email: string;
};

export class JwtService {
  private readonly secret: string;

  constructor() {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error('JWT_SECRET is not defined');
    }

    this.secret = secret;
  }

  sign(payload: JwtPayload) {
    return jwt.sign(payload, this.secret, {
      expiresIn: '15m',
    });
  }

  verify(token: string) {
    return jwt.verify(token, this.secret) as JwtPayload;
  }
}
