import { prisma } from '../../prisma/client.js';

export interface CreateUserData {
  email: string;
  passwordHash: string;
  firstName: string;
  lastName?: string;
}

export class AuthRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: {
        email,
      },
    });
  }

  async create(data: CreateUserData) {
    return prisma.user.create({
      data,
    });
  }

  async findById(id: string) {
    return prisma.user.findUnique({
      where: {
        id,
      },
    });
  }
}
