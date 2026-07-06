import type { FastifyInstance } from 'fastify';

import { AuthController } from './auth.controller.js';

import type { RegisterDto } from './schemas/register.schema.js';
import type { LoginDto } from './schemas/login.schema.js';

import { authMiddleware } from '../../shared/auth/auth.middleware.js';

export async function authRoutes(app: FastifyInstance) {
  const controller = new AuthController();

  app.post('/register', async (request) => {
    return controller.register(request.body as RegisterDto);
  });

  app.post('/login', async (request) => {
    return controller.login(request.body as LoginDto);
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
