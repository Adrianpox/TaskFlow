import type { FastifyInstance } from 'fastify';

import { authMiddleware } from '../../shared/auth/auth.middleware.js';

import { BoardController } from './board.controller.js';

import type { CreateBoardDto } from './schemas/create-board.schema.js';

import type { GetBoardsDto } from './schemas/get-boards.schema.js';

import type { IdParams } from '../../shared/types/fastify.js';

import type { UpdateBoardDto } from './schemas/update-board.schema.js';

export async function boardRoutes(app: FastifyInstance) {
  const controller = new BoardController();

  app.post<{
    Body: CreateBoardDto;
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
    Querystring: GetBoardsDto;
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
    Body: UpdateBoardDto;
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
