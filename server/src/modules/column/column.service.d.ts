import type { CreateColumnDto } from './schemas/create-column.schema.js';
import type { GetColumnsDto } from './schemas/get-columns.schema.js';
import type { UpdateColumnDto } from './schemas/update-column.schema.js';
export declare class ColumnService {
    private readonly repository;
    private readonly boardRepository;
    create(userId: string, dto: CreateColumnDto): Promise<{
        tasks: {
            title: string;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            columnId: string;
        }[];
    } & {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
    }>;
    findAll(userId: string, query: GetColumnsDto): Promise<({
        tasks: {
            title: string;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            columnId: string;
        }[];
    } & {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
    })[]>;
    findById(userId: string, columnId: string): Promise<{
        board: {
            description: string | null;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            projectId: string;
            position: number;
        };
        tasks: {
            title: string;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            columnId: string;
        }[];
    } & {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
    }>;
    update(userId: string, columnId: string, dto: UpdateColumnDto): Promise<{
        tasks: {
            title: string;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            columnId: string;
        }[];
    } & {
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
    }>;
    delete(userId: string, columnId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=column.service.d.ts.map