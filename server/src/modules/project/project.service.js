import { WorkspaceService } from '../workspace/workspace.service.js';
import { ProjectRepository } from './project.repository.js';
import { AppError } from '../../shared/errors/index.js';
export class ProjectService {
    repository = new ProjectRepository();
    workspaceService = new WorkspaceService();
    async create(userId, dto) {
        await this.workspaceService.requireAccess(userId, dto.workspaceId);
        return this.repository.create(dto);
    }
    async findAll(userId, query) {
        if (query.workspaceId) {
            await this.workspaceService.requireAccess(userId, query.workspaceId);
            return this.repository.findAll(query.workspaceId);
        }
        return this.repository.findAllByUser(userId);
    }
    async findById(userId, projectId) {
        const project = await this.repository.findById(projectId);
        if (!project) {
            throw new AppError('Project not found', 404);
        }
        await this.workspaceService.requireAccess(userId, project.workspaceId);
        return project;
    }
    async update(userId, projectId, dto) {
        const project = await this.findById(userId, projectId);
        return this.repository.update(project.id, dto);
    }
    async delete(userId, projectId) {
        const project = await this.findById(userId, projectId);
        await this.repository.delete(project.id);
        return {
            message: 'Project deleted',
        };
    }
}
//# sourceMappingURL=project.service.js.map