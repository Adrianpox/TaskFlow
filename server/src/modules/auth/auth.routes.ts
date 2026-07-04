import type { FastifyInstance } from 'fastify';

import { AuthController } from './auth.controller.js';
import type { RegisterDto } from './schemas/register.schema.js';

export async function authRoutes(app: FastifyInstance) {
  const controller = new AuthController();

  app.post('/register', async (request) => {
    return controller.register(request.body as RegisterDto);
  });
}
