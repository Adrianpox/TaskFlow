import { prisma } from '../../prisma/client.js';
import { WorkspaceRole } from '@prisma/client';
export class WorkspaceRepository {
    async create(data) {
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
    async findAllByUser(userId) {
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
    async findById(id) {
        return prisma.workspace.findUnique({
            where: {
                id,
            },
            include: {
                members: true,
            },
        });
    }
    async update(id, data) {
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
    async delete(id) {
        return prisma.workspace.delete({
            where: {
                id,
            },
        });
    }
    async findByIdForUser(workspaceId, userId) {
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
//# sourceMappingURL=workspace.repository.js.map