import bcrypt from 'bcrypt';
import { AppError } from '../../shared/errors/index.js';
import { AuthRepository } from './auth.repository.js';
import { JwtService } from '../../shared/auth/jwt.service.js';
export class AuthService {
    repository = new AuthRepository();
    jwtService = new JwtService();
    async register(dto) {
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
    async login(dto) {
        const user = await this.repository.findByEmail(dto.email);
        if (!user) {
            throw new AppError('Invalid email or password', 401);
        }
        const isValid = await bcrypt.compare(dto.password, user.passwordHash);
        if (!isValid) {
            throw new AppError('Invalid email or password', 401);
        }
        const accessToken = this.jwtService.sign({
            userId: user.id,
            email: user.email,
        });
        return {
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
            },
        };
    }
    async me(userId) {
        const user = await this.repository.findById(userId);
        if (!user) {
            throw new AppError('User not found', 404);
        }
        return {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
        };
    }
}
//# sourceMappingURL=auth.service.js.map