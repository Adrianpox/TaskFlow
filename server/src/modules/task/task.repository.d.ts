import type { CreateTaskDto } from './schemas/create-task.schema.js';
import type { UpdateTaskDto } from './schemas/update-task.schema.js';
export declare class TaskRepository {
    create(dto: CreateTaskDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }>;
    findAll(columnId: string): Promise<{
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }[]>;
    findById(id: string): Promise<({
        column: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            position: number;
            boardId: string;
        };
    } & {
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }) | null>;
    update(id: string, dto: UpdateTaskDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }>;
    delete(id: string): Promise<{
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }>;
}
//# sourceMappingURL=task.repository.d.ts.map