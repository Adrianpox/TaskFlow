import type { UpdateWorkspaceDto } from './schemas/update-workspace.schema.js';
export interface CreateWorkspaceData {
    name: string;
    description?: string;
    ownerId: string;
}
export declare class WorkspaceRepository {
    create(data: CreateWorkspaceData): Promise<{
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
    findAllByUser(userId: string): Promise<({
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
    findById(id: string): Promise<({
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
    }) | null>;
    update(id: string, data: UpdateWorkspaceDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(id: string): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findByIdForUser(workspaceId: string, userId: string): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
}
//# sourceMappingURL=workspace.repository.d.ts.map