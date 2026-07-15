import type { FastifyInstance } from 'fastify';

import { authMiddleware } from '../../shared/auth/auth.middleware.js';
import type { IdParams } from '../../shared/types/fastify.js';

import { TaskController } from './task.controller.js';

import type { CreateTaskDto } from './schemas/create-task.schema.js';
import type { GetTasksDto } from './schemas/get-tasks.schema.js';
import type { UpdateTaskDto } from './schemas/update-task.schema.js';

export async function taskRoutes(app: FastifyInstance) {
  const controller = new TaskController();

  app.post<{
    Body: CreateTaskDto;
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
    Querystring: GetTasksDto;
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
    Body: UpdateTaskDto;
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
