import type { LoginDto } from './schemas/login.schema.js';
import type { RegisterDto } from './schemas/register.schema.js';
export declare class AuthService {
    private readonly repository;
    private readonly jwtService;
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
//# sourceMappingURL=auth.service.d.ts.map