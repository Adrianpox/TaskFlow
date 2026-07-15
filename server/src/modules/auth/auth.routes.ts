import type { FastifyInstance } from 'fastify';

import { authMiddleware } from '../../shared/auth/auth.middleware.js';

import { AuthController } from './auth.controller.js';

import type { LoginDto } from './schemas/login.schema.js';
import type { RegisterDto } from './schemas/register.schema.js';

export async function authRoutes(app: FastifyInstance) {
  const controller = new AuthController();

  app.post<{
    Body: RegisterDto;
  }>('/register', async (request) => {
    return controller.register(request.body);
  });

  app.post<{
    Body: LoginDto;
  }>('/login', async (request) => {
    return controller.login(request.body);
  });

  app.get(
    '/me',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.me(request.auth.userId);
    },
  );
}
