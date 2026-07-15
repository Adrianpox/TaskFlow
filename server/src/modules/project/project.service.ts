import { WorkspaceService } from '../workspace/workspace.service.js';

import { ProjectRepository } from './project.repository.js';

import type { CreateProjectDto } from './schemas/create-project.schema.js';

import type { GetProjectsDto } from './schemas/get-projects.schema.js';

import { AppError } from '../../shared/errors/index.js';
import type { UpdateProjectDto } from './schemas/update-project.schema.js';

export class ProjectService {
  private readonly repository = new ProjectRepository();

  private readonly workspaceService = new WorkspaceService();

  async create(userId: string, dto: CreateProjectDto) {
    await this.workspaceService.requireAccess(userId, dto.workspaceId);

    return this.repository.create(dto);
  }

  async findAll(userId: string, query: GetProjectsDto) {
    if (query.workspaceId) {
      await this.workspaceService.requireAccess(userId, query.workspaceId);

      return this.repository.findAll(query.workspaceId);
    }

    return this.repository.findAllByUser(userId);
  }

  async findById(userId: string, projectId: string) {
    const project = await this.repository.findById(projectId);

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    await this.workspaceService.requireAccess(userId, project.workspaceId);

    return project;
  }

  async update(userId: string, projectId: string, dto: UpdateProjectDto) {
    const project = await this.findById(userId, projectId);

    return this.repository.update(project.id, dto);
  }
  async delete(userId: string, projectId: string) {
    const project = await this.findById(userId, projectId);

    await this.repository.delete(project.id);

    return {
      message: 'Project deleted',
    };
  }
}
