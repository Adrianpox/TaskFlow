import { prisma } from '../../prisma/client.js';
export class BoardRepository {
    async create(dto) {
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
    async findAll(projectId) {
        return prisma.board.findMany({
            where: {
                projectId,
            },
            orderBy: {
                position: 'asc',
            },
        });
    }
    async findAllByUser(userId) {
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
    async findById(id) {
        return prisma.board.findUnique({
            where: {
                id,
            },
            include: {
                project: true,
            },
        });
    }
    async update(id, dto) {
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
    async delete(id) {
        return prisma.board.delete({
            where: {
                id,
            },
        });
    }
}
//# sourceMappingURL=board.repository.js.map