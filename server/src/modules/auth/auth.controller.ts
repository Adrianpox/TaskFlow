import { AuthService } from './auth.service.js';
import type { RegisterDto } from './schemas/register.schema.js';
import type { LoginDto } from './schemas/login.schema.js';

export class AuthController {
  private readonly service = new AuthService();

  async register(dto: RegisterDto) {
    return this.service.register(dto);
  }

  async login(dto: LoginDto) {
    return this.service.login(dto);
  }

  async me(userId: string) {
    return this.service.me(userId);
  }
}
