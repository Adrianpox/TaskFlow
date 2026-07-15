import { WorkspaceService } from './workspace.service.js';

import type { CreateWorkspaceDto } from './schemas/create-workspace.schema.js';
import type { UpdateWorkspaceDto } from './schemas/update-workspace.schema.js';

export class WorkspaceController {
  private readonly service = new WorkspaceService();

  async create(userId: string, dto: CreateWorkspaceDto) {
    return this.service.create(userId, dto);
  }

  async findAll(userId: string) {
    return this.service.findAll(userId);
  }

  async findById(userId: string, workspaceId: string) {
    return this.service.findById(userId, workspaceId);
  }
  async update(userId: string, workspaceId: string, dto: UpdateWorkspaceDto) {
    return this.service.update(userId, workspaceId, dto);
  }

  async delete(userId: string, workspaceId: string) {
    return this.service.delete(userId, workspaceId);
  }
}
