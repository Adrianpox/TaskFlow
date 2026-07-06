export interface CreateUserData {
    email: string;
    passwordHash: string;
    firstName: string;
    lastName?: string;
}
export declare class AuthRepository {
    findByEmail(email: string): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        firstName: string;
        lastName: string | null;
        refreshTokenHash: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    create(data: CreateUserData): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        firstName: string;
        lastName: string | null;
        refreshTokenHash: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findById(id: string): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        firstName: string;
        lastName: string | null;
        refreshTokenHash: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
}
//# sourceMappingURL=auth.repository.d.ts.map