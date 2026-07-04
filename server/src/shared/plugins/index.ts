import type { FastifyInstance } from 'fastify';

import { registerErrorHandler } from './error-handler.js';
import { registerSwagger } from './swagger.js';

export async function registerPlugins(app: FastifyInstance) {
  registerErrorHandler(app);

  await registerSwagger(app);
}
