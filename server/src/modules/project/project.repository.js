import { prisma } from '../../prisma/client.js';
export class ProjectRepository {
    async create(dto) {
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
    async findAll(workspaceId) {
        return prisma.project.findMany({
            where: {
                workspaceId,
            },
            orderBy: {
                createdAt: 'asc',
            },
        });
    }
    async findAllByUser(userId) {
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
    async findById(id) {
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
    async update(id, dto) {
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
    async delete(id) {
        return prisma.project.delete({
            where: {
                id,
            },
        });
    }
}
//# sourceMappingURL=project.repository.js.map