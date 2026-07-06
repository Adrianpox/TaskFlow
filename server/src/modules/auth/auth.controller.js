import { AuthService } from './auth.service.js';
export class AuthController {
    service = new AuthService();
    async register(dto) {
        return this.service.register(dto);
    }
    async login(dto) {
        return this.service.login(dto);
    }
    async me(userId) {
        return this.service.me(userId);
    }
}
//# sourceMappingURL=auth.controller.js.map