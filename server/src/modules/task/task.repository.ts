import { prisma } from '../../prisma/client.js';

import type { CreateTaskDto } from './schemas/create-task.schema.js';
import type { UpdateTaskDto } from './schemas/update-task.schema.js';

export class TaskRepository {
  async create(dto: CreateTaskDto) {
    return prisma.task.create({
      data: {
        columnId: dto.columnId,

        title: dto.title,

        position: dto.position,

        ...(dto.description !== undefined && {
          description: dto.description,
        }),
      },
    });
  }

  async findAll(columnId: string) {
    return prisma.task.findMany({
      where: {
        columnId,
      },

      orderBy: {
        position: 'asc',
      },
    });
  }

  async findById(id: string) {
    return prisma.task.findUnique({
      where: {
        id,
      },
      include: {
        column: true,
      },
    });
  }

  async update(id: string, dto: UpdateTaskDto) {
    return prisma.task.update({
      where: {
        id,
      },

      data: {
        ...(dto.title !== undefined && {
          title: dto.title,
        }),

        ...(dto.description !== undefined && {
          description: dto.description,
        }),

        ...(dto.position !== undefined && {
          position: dto.position,
        }),

        ...(dto.columnId !== undefined && {
          columnId: dto.columnId,
        }),
      },
    });
  }

  async delete(id: string) {
    return prisma.task.delete({
      where: {
        id,
      },
    });
  }
}
