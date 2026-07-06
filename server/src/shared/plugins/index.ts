import type { FastifyInstance } from 'fastify';

import { registerErrorHandler } from './error-handler.js';
import { registerSwagger } from './swagger.js';
import { registerJwt } from './jwt.js';

export async function registerPlugins(app: FastifyInstance) {
  registerErrorHandler(app);

  await registerJwt(app);

  await registerSwagger(app);
}
