import { AppError } from '../../shared/errors/index.js';

import { ColumnRepository } from '../column/column.repository.js';

import { TaskRepository } from './task.repository.js';

import type { CreateTaskDto } from './schemas/create-task.schema.js';
import type { GetTasksDto } from './schemas/get-tasks.schema.js';
import type { UpdateTaskDto } from './schemas/update-task.schema.js';

export class TaskService {
  private readonly repository = new TaskRepository();

  private readonly columnRepository = new ColumnRepository();

  async create(userId: string, dto: CreateTaskDto) {
    const column = await this.columnRepository.findById(dto.columnId);

    if (!column) {
      throw new AppError('Column not found', 404);
    }

    return this.repository.create(dto);
  }

  async findAll(userId: string, query: GetTasksDto) {
    const column = await this.columnRepository.findById(query.columnId);

    if (!column) {
      throw new AppError('Column not found', 404);
    }

    return this.repository.findAll(query.columnId);
  }

  async findById(userId: string, taskId: string) {
    const task = await this.repository.findById(taskId);

    if (!task) {
      throw new AppError('Task not found', 404);
    }

    return task;
  }

  async update(userId: string, taskId: string, dto: UpdateTaskDto) {
    const task = await this.findById(userId, taskId);

    if (dto.columnId) {
      const column = await this.columnRepository.findById(dto.columnId);

      if (!column) {
        throw new AppError('Column not found', 404);
      }
    }

    return this.repository.update(task.id, dto);
  }

  async delete(userId: string, taskId: string) {
    const task = await this.findById(userId, taskId);

    await this.repository.delete(task.id);

    return {
      message: 'Task deleted',
    };
  }
}
