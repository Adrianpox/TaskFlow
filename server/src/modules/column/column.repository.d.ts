import type { CreateColumnDto } from './schemas/create-column.schema.js';
import type { UpdateColumnDto } from './schemas/update-column.schema.js';
export declare class ColumnRepository {
    create(dto: CreateColumnDto): Promise<{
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
    findAll(boardId: string): Promise<({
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
    findById(id: string): Promise<({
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
    }) | null>;
    update(id: string, dto: UpdateColumnDto): Promise<{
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
    delete(id: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        boardId: string;
    }>;
}
//# sourceMappingURL=column.repository.d.ts.map