import type { FastifyInstance } from 'fastify';

import { authMiddleware } from '../../shared/auth/auth.middleware.js';

import { WorkspaceController } from './workspace.controller.js';

import type { CreateWorkspaceDto } from './schemas/create-workspace.schema.js';
import type { IdParams } from '../../shared/types/fastify.js';
import type { UpdateWorkspaceDto } from './schemas/update-workspace.schema.js';

export async function workspaceRoutes(app: FastifyInstance) {
  const controller = new WorkspaceController();

  app.post<{
    Body: CreateWorkspaceDto;
  }>(
    '/',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.create(request.auth.userId, request.body);
    },
  );

  app.get(
    '/',
    {
      preHandler: authMiddleware,
    },
    async (request) => {
      return controller.findAll(request.auth.userId);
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
    Body: UpdateWorkspaceDto;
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
