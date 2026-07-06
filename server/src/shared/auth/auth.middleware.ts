import type { FastifyReply, FastifyRequest } from 'fastify';

import { AppError } from '../errors/index.js';
import { JwtService } from './jwt.service.js';

const jwtService = new JwtService();

declare module 'fastify' {
  interface FastifyRequest {
    auth: {
      userId: string;
      email: string;
    };
  }
}

export async function authMiddleware(request: FastifyRequest, _reply: FastifyReply) {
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
  } catch {
    throw new AppError('Unauthorized', 401);
  }
}
