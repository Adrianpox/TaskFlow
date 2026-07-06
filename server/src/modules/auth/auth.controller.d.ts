import type { RegisterDto } from './schemas/register.schema.js';
import type { LoginDto } from './schemas/login.schema.js';
export declare class AuthController {
    private readonly service;
    register(dto: RegisterDto): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string | null;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            firstName: string;
            lastName: string | null;
        };
    }>;
    me(userId: string): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string | null;
    }>;
}
//# sourceMappingURL=auth.controller.d.ts.map