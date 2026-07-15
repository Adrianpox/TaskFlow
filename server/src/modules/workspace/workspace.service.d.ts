import type { CreateWorkspaceDto } from './schemas/create-workspace.schema.js';
import type { UpdateWorkspaceDto } from './schemas/update-workspace.schema.js';
export declare class WorkspaceService {
    private readonly repository;
    create(userId: string, dto: CreateWorkspaceDto): Promise<{
        members: {
            id: string;
            role: import("@prisma/client").$Enums.WorkspaceRole;
            joinedAt: Date;
            userId: string;
            workspaceId: string;
        }[];
    } & {
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(userId: string): Promise<({
        members: {
            id: string;
            role: import("@prisma/client").$Enums.WorkspaceRole;
            joinedAt: Date;
            userId: string;
            workspaceId: string;
        }[];
    } & {
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findById(userId: string, workspaceId: string): Promise<{
        members: {
            id: string;
            role: import("@prisma/client").$Enums.WorkspaceRole;
            joinedAt: Date;
            userId: string;
            workspaceId: string;
        }[];
    } & {
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(userId: string, workspaceId: string, dto: UpdateWorkspaceDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(userId: string, workspaceId: string): Promise<{
        message: string;
    }>;
    requireAccess(userId: string, workspaceId: string): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
//# sourceMappingURL=workspace.service.d.ts.map