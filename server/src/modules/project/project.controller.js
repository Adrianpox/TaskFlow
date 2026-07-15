import { ProjectService } from './project.service.js';
export class ProjectController {
    service = new ProjectService();
    async create(userId, dto) {
        return this.service.create(userId, dto);
    }
    async findAll(userId, query) {
        return this.service.findAll(userId, query);
    }
    async findById(userId, projectId) {
        return this.service.findById(userId, projectId);
    }
    async update(userId, projectId, dto) {
        return this.service.update(userId, projectId, dto);
    }
    async delete(userId, projectId) {
        return this.service.delete(userId, projectId);
    }
}
//# sourceMappingURL=project.controller.js.map