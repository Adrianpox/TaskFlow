import { AuthService } from './auth.service.js';
import type { RegisterDto } from './schemas/register.schema.js';

export class AuthController {
  private readonly service = new AuthService();

  async register(dto: RegisterDto) {
    return this.service.register(dto);
  }
}
