import { prisma } from '../../prisma/client.js';
export class TaskRepository {
    async create(dto) {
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
    async findAll(columnId) {
        return prisma.task.findMany({
            where: {
                columnId,
            },
            orderBy: {
                position: 'asc',
            },
        });
    }
    async findById(id) {
        return prisma.task.findUnique({
            where: {
                id,
            },
            include: {
                column: true,
            },
        });
    }
    async update(id, dto) {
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
    async delete(id) {
        return prisma.task.delete({
            where: {
                id,
            },
        });
    }
}
//# sourceMappingURL=task.repository.js.map