import type { FastifyInstance } from 'fastify';

import { authMiddleware } from '../../shared/auth/auth.middleware.js';
import type { IdParams } from '../../shared/types/fastify.js';

import { ColumnController } from './column.controller.js';

import type { CreateColumnDto } from './schemas/create-column.schema.js';
import type { GetColumnsDto } from './schemas/get-columns.schema.js';
import type { UpdateColumnDto } from './schemas/update-column.schema.js';

export async function columnRoutes(app: FastifyInstance) {
  const controller = new ColumnController();

  app.post<{
    Body: CreateColumnDto;
  }>(
    '/',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.create(request.auth.userId, request.body);
    },
  );

  app.get<{
    Querystring: GetColumnsDto;
  }>(
    '/',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.findAll(request.auth.userId, request.query);
    },
  );

  app.get<{
    Params: IdParams;
  }>(
    '/:id',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.findById(request.auth.userId, request.params.id);
    },
  );

  app.patch<{
    Params: IdParams;
    Body: UpdateColumnDto;
  }>(
    '/:id',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.update(request.auth.userId, request.params.id, request.body);
    },
  );

  app.delete<{
    Params: IdParams;
  }>(
    '/:id',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.delete(request.auth.userId, request.params.id);
    },
  );
}
