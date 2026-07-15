import { WorkspaceService } from './workspace.service.js';
export class WorkspaceController {
    service = new WorkspaceService();
    async create(userId, dto) {
        return this.service.create(userId, dto);
    }
    async findAll(userId) {
        return this.service.findAll(userId);
    }
    async findById(userId, workspaceId) {
        return this.service.findById(userId, workspaceId);
    }
    async update(userId, workspaceId, dto) {
        return this.service.update(userId, workspaceId, dto);
    }
    async delete(userId, workspaceId) {
        return this.service.delete(userId, workspaceId);
    }
}
//# sourceMappingURL=workspace.controller.js.map