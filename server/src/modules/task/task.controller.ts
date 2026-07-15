import { TaskService } from './task.service.js';

import type { CreateTaskDto } from './schemas/create-task.schema.js';
import type { GetTasksDto } from './schemas/get-tasks.schema.js';
import type { UpdateTaskDto } from './schemas/update-task.schema.js';

export class TaskController {
  private readonly service = new TaskService();

  async create(userId: string, dto: CreateTaskDto) {
    return this.service.create(userId, dto);
  }

  async findAll(userId: string, query: GetTasksDto) {
    return this.service.findAll(userId, query);
  }

  async findById(userId: string, taskId: string) {
    return this.service.findById(userId, taskId);
  }

  async update(userId: string, taskId: string, dto: UpdateTaskDto) {
    return this.service.update(userId, taskId, dto);
  }

  async delete(userId: string, taskId: string) {
    return this.service.delete(userId, taskId);
  }
}
