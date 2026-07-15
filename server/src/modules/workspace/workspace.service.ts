import { AppError } from '../../shared/errors/index.js';

import { WorkspaceRepository } from './workspace.repository.js';
import type { CreateWorkspaceDto } from './schemas/create-workspace.schema.js';
import type { UpdateWorkspaceDto } from './schemas/update-workspace.schema.js';

export class WorkspaceService {
  private readonly repository = new WorkspaceRepository();

  async create(userId: string, dto: CreateWorkspaceDto) {
    const workspace = await this.repository.create({
      name: dto.name,

      ...(dto.description !== undefined && {
        description: dto.description,
      }),

      ownerId: userId,
    });

    return workspace;
  }

  async findAll(userId: string) {
    return this.repository.findAllByUser(userId);
  }

  async findById(userId: string, workspaceId: string) {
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

  async update(userId: string, workspaceId: string, dto: UpdateWorkspaceDto) {
    await this.findById(userId, workspaceId);

    return this.repository.update(workspaceId, dto);
  }

  async delete(userId: string, workspaceId: string) {
    await this.findById(userId, workspaceId);

    await this.repository.delete(workspaceId);

    return {
      message: 'Workspace deleted',
    };
  }

  async requireAccess(userId: string, workspaceId: string) {
    const workspace = await this.repository.findByIdForUser(workspaceId, userId);

    if (!workspace) {
      throw new AppError('Workspace not found', 404);
    }

    return workspace;
  }
}
