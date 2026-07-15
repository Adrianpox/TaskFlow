import type { CreateBoardDto } from './schemas/create-board.schema.js';
import type { GetBoardsDto } from './schemas/get-boards.schema.js';
import type { UpdateBoardDto } from './schemas/update-board.schema.js';
export declare class BoardService {
    private readonly repository;
    private readonly projectRepository;
    create(userId: string, dto: CreateBoardDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }>;
    findAll(userId: string, query: GetBoardsDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }[]>;
    findById(userId: string, boardId: string): Promise<{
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
    }>;
    update(userId: string, boardId: string, dto: UpdateBoardDto): Promise<{
        description: string | null;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        position: number;
    }>;
    delete(userId: string, boardId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=board.service.d.ts.map