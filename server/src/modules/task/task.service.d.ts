import type { CreateTaskDto } from './schemas/create-task.schema.js';
import type { GetTasksDto } from './schemas/get-tasks.schema.js';
import type { UpdateTaskDto } from './schemas/update-task.schema.js';
export declare class TaskService {
    private readonly repository;
    private readonly columnRepository;
    create(userId: string, dto: CreateTaskDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }>;
    findAll(userId: string, query: GetTasksDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }[]>;
    findById(userId: string, taskId: string): Promise<{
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
    }>;
    update(userId: string, taskId: string, dto: UpdateTaskDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        position: number;
        columnId: string;
    }>;
    delete(userId: string, taskId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=task.service.d.ts.map