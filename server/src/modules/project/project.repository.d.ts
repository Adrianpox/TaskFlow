import type { CreateProjectDto } from './schemas/create-project.schema.js';
import type { UpdateProjectDto } from './schemas/update-project.schema.js';
export declare class ProjectRepository {
    create(dto: CreateProjectDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }>;
    findAll(workspaceId: string): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }[]>;
    findAllByUser(userId: string): Promise<({
        workspace: {
            description: string | null;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    })[]>;
    findById(id: string): Promise<({
        workspace: {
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
        };
    } & {
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }) | null>;
    update(id: string, dto: UpdateProjectDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }>;
    delete(id: string): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }>;
}
//# sourceMappingURL=project.repository.d.ts.map