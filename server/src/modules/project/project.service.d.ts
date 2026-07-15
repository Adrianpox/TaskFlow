import type { CreateProjectDto } from './schemas/create-project.schema.js';
import type { GetProjectsDto } from './schemas/get-projects.schema.js';
import type { UpdateProjectDto } from './schemas/update-project.schema.js';
export declare class ProjectService {
    private readonly repository;
    private readonly workspaceService;
    create(userId: string, dto: CreateProjectDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }>;
    findAll(userId: string, query: GetProjectsDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }[]>;
    findById(userId: string, projectId: string): Promise<{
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
    }>;
    update(userId: string, projectId: string, dto: UpdateProjectDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        workspaceId: string;
        color: string | null;
        icon: string | null;
    }>;
    delete(userId: string, projectId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=project.service.d.ts.map