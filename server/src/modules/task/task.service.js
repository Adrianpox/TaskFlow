import { AppError } from '../../shared/errors/index.js';
import { ColumnRepository } from '../column/column.repository.js';
import { TaskRepository } from './task.repository.js';
export class TaskService {
    repository = new TaskRepository();
    columnRepository = new ColumnRepository();
    async create(userId, dto) {
        const column = await this.columnRepository.findById(dto.columnId);
        if (!column) {
            throw new AppError('Column not found', 404);
        }
        return this.repository.create(dto);
    }
    async findAll(userId, query) {
        const column = await this.columnRepository.findById(query.columnId);
        if (!column) {
            throw new AppError('Column not found', 404);
        }
        return this.repository.findAll(query.columnId);
    }
    async findById(userId, taskId) {
        const task = await this.repository.findById(taskId);
        if (!task) {
            throw new AppError('Task not found', 404);
        }
        return task;
    }
    async update(userId, taskId, dto) {
        const task = await this.findById(userId, taskId);
        if (dto.columnId) {
            const column = await this.columnRepository.findById(dto.columnId);
            if (!column) {
                throw new AppError('Column not found', 404);
            }
        }
        return this.repository.update(task.id, dto);
    }
    async delete(userId, taskId) {
        const task = await this.findById(userId, taskId);
        await this.repository.delete(task.id);
        return {
            message: 'Task deleted',
        };
    }
}
//# sourceMappingURL=task.service.js.map