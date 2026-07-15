import { prisma } from '../../prisma/client.js';

import type { CreateProjectDto } from './schemas/create-project.schema.js';
import type { UpdateProjectDto } from './schemas/update-project.schema.js';

export class ProjectRepository {
  async create(dto: CreateProjectDto) {
    return prisma.project.create({
      data: {
        workspaceId: dto.workspaceId,

        name: dto.name,

        ...(dto.description !== undefined && {
          description: dto.description,
        }),

        ...(dto.color !== undefined && {
          color: dto.color,
        }),

        ...(dto.icon !== undefined && {
          icon: dto.icon,
        }),
      },
    });
  }

  async findAll(workspaceId: string) {
    return prisma.project.findMany({
      where: {
        workspaceId,
      },

      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async findAllByUser(userId: string) {
    return prisma.project.findMany({
      where: {
        workspace: {
          members: {
            some: {
              userId,
            },
          },
        },
      },

      include: {
        workspace: true,
      },

      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async findById(id: string) {
    return prisma.project.findUnique({
      where: {
        id,
      },

      include: {
        workspace: {
          include: {
            members: true,
          },
        },
      },
    });
  }

  async update(id: string, dto: UpdateProjectDto) {
    return prisma.project.update({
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

        ...(dto.color !== undefined && {
          color: dto.color,
        }),

        ...(dto.icon !== undefined && {
          icon: dto.icon,
        }),
      },
    });
  }

  async delete(id: string) {
    return prisma.project.delete({
      where: {
        id,
      },
    });
  }
}
