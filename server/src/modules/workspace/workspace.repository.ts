import { prisma } from '../../prisma/client.js';
import { WorkspaceRole } from '@prisma/client';
import type { UpdateWorkspaceDto } from './schemas/update-workspace.schema.js';

export interface CreateWorkspaceData {
  name: string;
  description?: string;

  ownerId: string;
}

export class WorkspaceRepository {
  async create(data: CreateWorkspaceData) {
    return prisma.workspace.create({
      data: {
        name: data.name,

        ...(data.description !== undefined && {
          description: data.description,
        }),

        members: {
          create: {
            userId: data.ownerId,
            role: WorkspaceRole.OWNER,
          },
        },
      },

      include: {
        members: true,
      },
    });
  }

  async findAllByUser(userId: string) {
    return prisma.workspace.findMany({
      where: {
        members: {
          some: {
            userId,
          },
        },
      },

      include: {
        members: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.workspace.findUnique({
      where: {
        id,
      },

      include: {
        members: true,
      },
    });
  }

  async update(id: string, data: UpdateWorkspaceDto) {
    return prisma.workspace.update({
      where: {
        id,
      },

      data: {
        ...(data.name !== undefined && {
          name: data.name,
        }),

        ...(data.description !== undefined && {
          description: data.description,
        }),
      },
    });
  }

  async delete(id: string) {
    return prisma.workspace.delete({
      where: {
        id,
      },
    });
  }
  async findByIdForUser(workspaceId: string, userId: string) {
    return prisma.workspace.findFirst({
      where: {
        id: workspaceId,
        members: {
          some: {
            userId,
          },
        },
      },
    });
  }
}
