import { prisma } from '../../prisma/client.js';

import type { CreateBoardDto } from './schemas/create-board.schema.js';
import type { UpdateBoardDto } from './schemas/update-board.schema.js';

export class BoardRepository {
  async create(dto: CreateBoardDto) {
    return prisma.board.create({
      data: {
        projectId: dto.projectId,

        name: dto.name,

        position: dto.position,

        ...(dto.description !== undefined && {
          description: dto.description,
        }),
      },
    });
  }

  async findAll(projectId: string) {
    return prisma.board.findMany({
      where: {
        projectId,
      },

      orderBy: {
        position: 'asc',
      },
    });
  }

  async findAllByUser(userId: string) {
    return prisma.board.findMany({
      where: {
        project: {
          workspace: {
            members: {
              some: {
                userId,
              },
            },
          },
        },
      },

      include: {
        project: {
          include: {
            workspace: true,
          },
        },
      },

      orderBy: {
        position: 'asc',
      },
    });
  }

  async findById(id: string) {
    return prisma.board.findUnique({
      where: {
        id,
      },

      include: {
        project: true,
      },
    });
  }

  async update(id: string, dto: UpdateBoardDto) {
    return prisma.board.update({
      where: {
        id,
      },

      data: {
        ...(dto.name !== undefined && {
          name: dto.name,
        }),

        ...(dto.description !== undefined && {
          description: dto.description,
        }),

        ...(dto.position !== undefined && {
          position: dto.position,
        }),
      },
    });
  }

  async delete(id: string) {
    return prisma.board.delete({
      where: {
        id,
      },
    });
  }
}
