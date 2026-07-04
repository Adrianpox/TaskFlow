import bcrypt from 'bcrypt';

import { AuthRepository } from './auth.repository.js';
import { AppError } from '../../shared/errors/index.js';
import type { RegisterDto } from './schemas/register.schema.js';

export class AuthService {
  private readonly repository = new AuthRepository();

  async register(dto: RegisterDto) {
    const existingUser = await this.repository.findByEmail(dto.email);

    if (existingUser) {
      throw new AppError('User already exists', 409);
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const userData = {
      email: dto.email,
      passwordHash,
      firstName: dto.firstName,
      ...(dto.lastName !== undefined && { lastName: dto.lastName }),
    };

    const user = await this.repository.create(userData);

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }
}
