import { AppError } from '../../shared/errors/index.js';
import { WorkspaceRepository } from './workspace.repository.js';
export class WorkspaceService {
    repository = new WorkspaceRepository();
    async create(userId, dto) {
        const workspace = await this.repository.create({
            name: dto.name,
            ...(dto.description !== undefined && {
                description: dto.description,
            }),
            ownerId: userId,
        });
        return workspace;
    }
    async findAll(userId) {
        return this.repository.findAllByUser(userId);
    }
    async findById(userId, workspaceId) {
        const workspace = await this.repository.findById(workspaceId);
        if (!workspace) {
            throw new AppError('Workspace not found', 404);
        }
        const isMember = workspace.members.some((member) => member.userId === userId);
        if (!isMember) {
            throw new AppError('Forbidden', 403);
        }
        return workspace;
    }
    async update(userId, workspaceId, dto) {
        await this.findById(userId, workspaceId);
        return this.repository.update(workspaceId, dto);
    }
    async delete(userId, workspaceId) {
        await this.findById(userId, workspaceId);
        await this.repository.delete(workspaceId);
        return {
            message: 'Workspace deleted',
        };
    }
    async requireAccess(userId, workspaceId) {
        const workspace = await this.repository.findByIdForUser(workspaceId, userId);
        if (!workspace) {
            throw new AppError('Workspace not found', 404);
        }
        return workspace;
    }
}
//# sourceMappingURL=workspace.service.js.map