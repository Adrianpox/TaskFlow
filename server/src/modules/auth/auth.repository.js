import { prisma } from '../../prisma/client.js';
export class AuthRepository {
    async findByEmail(email) {
        return prisma.user.findUnique({
            where: {
                email,
            },
        });
    }
    async create(data) {
        return prisma.user.create({
            data,
        });
    }
    async findById(id) {
        return prisma.user.findUnique({
            where: {
                id,
            },
        });
    }
}
//# sourceMappingURL=auth.repository.js.map