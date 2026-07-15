import { TaskService } from './task.service.js';
export class TaskController {
    service = new TaskService();
    async create(userId, dto) {
        return this.service.create(userId, dto);
    }
    async findAll(userId, query) {
        return this.service.findAll(userId, query);
    }
    async findById(userId, taskId) {
        return this.service.findById(userId, taskId);
    }
    async update(userId, taskId, dto) {
        return this.service.update(userId, taskId, dto);
    }
    async delete(userId, taskId) {
        return this.service.delete(userId, taskId);
    }
}
//# sourceMappingURL=task.controller.js.map