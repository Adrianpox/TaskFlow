import { prisma } from '../../prisma/client.js';

import type { CreateColumnDto } from './schemas/create-column.schema.js';
import type { UpdateColumnDto } from './schemas/update-column.schema.js';

export class ColumnRepository {
  async create(dto: CreateColumnDto) {
    return prisma.column.create({
      data: {
        boardId: dto.boardId,
        name: dto.name,
        position: dto.position,
      },

      include: {
        tasks: {
          orderBy: {
            position: 'asc',
          },
        },
      },
    });
  }

  async findAll(boardId: string) {
    return prisma.column.findMany({
      where: {
        boardId,
      },

      include: {
        tasks: {
          orderBy: {
            position: 'asc',
          },
        },
      },

      orderBy: {
        position: 'asc',
      },
    });
  }

  async findById(id: string) {
    return prisma.column.findUnique({
      where: {
        id,
      },

      include: {
        board: true,

        tasks: {
          orderBy: {
            position: 'asc',
          },
        },
      },
    });
  }

  async update(id: string, dto: UpdateColumnDto) {
    return prisma.column.update({
      where: {
        id,
      },

      data: {
        ...(dto.name !== undefined && {
          name: dto.name,
        }),

        ...(dto.position !== undefined && {
          position: dto.position,
        }),
      },

      include: {
        tasks: {
          orderBy: {
            position: 'asc',
          },
        },
      },
    });
  }

  async delete(id: string) {
    return prisma.column.delete({
      where: {
        id,
      },
    });
  }
}
