import { prisma } from '../../prisma/client.js';
export class ColumnRepository {
    async create(dto) {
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
    async findAll(boardId) {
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
    async findById(id) {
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
    async update(id, dto) {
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
    async delete(id) {
        return prisma.column.delete({
            where: {
                id,
            },
        });
    }
}
//# sourceMappingURL=column.repository.js.map