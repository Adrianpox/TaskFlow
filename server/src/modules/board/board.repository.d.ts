import type { CreateBoardDto } from './schemas/create-board.schema.js';
import type { UpdateBoardDto } from './schemas/update-board.schema.js';
export declare class BoardRepository {
    create(dto: CreateBoardDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }>;
    findAll(projectId: string): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }[]>;
    findAllByUser(userId: string): Promise<({
        project: {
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
        };
    } & {
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    })[]>;
    findById(id: string): Promise<({
        project: {
            description: string | null;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            workspaceId: string;
            color: string | null;
            icon: string | null;
        };
    } & {
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }) | null>;
    update(id: string, dto: UpdateBoardDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }>;
    delete(id: string): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }>;
}
//# sourceMappingURL=board.repository.d.ts.map