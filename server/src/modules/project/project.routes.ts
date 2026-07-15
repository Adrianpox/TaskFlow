import type { FastifyInstance } from 'fastify';

import { authMiddleware } from '../../shared/auth/auth.middleware.js';

import { ProjectController } from './project.controller.js';

import type { CreateProjectDto } from './schemas/create-project.schema.js';
import type { GetProjectsDto } from './schemas/get-projects.schema.js';
import type { UpdateProjectDto } from './schemas/update-project.schema.js';

import type { IdParams } from '../../shared/types/fastify.js';

export async function projectRoutes(app: FastifyInstance) {
  const controller = new ProjectController();

  app.post<{
    Body: CreateProjectDto;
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
    Querystring: GetProjectsDto;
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
    Body: UpdateProjectDto;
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
