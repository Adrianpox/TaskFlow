import { ProjectService } from './project.service.js';

import type { CreateProjectDto } from './schemas/create-project.schema.js';

import type { GetProjectsDto } from './schemas/get-projects.schema.js';

import type { UpdateProjectDto } from './schemas/update-project.schema.js';

export class ProjectController {
  private readonly service = new ProjectService();

  async create(userId: string, dto: CreateProjectDto) {
    return this.service.create(userId, dto);
  }

  async findAll(userId: string, query: GetProjectsDto) {
    return this.service.findAll(userId, query);
  }

  async findById(userId: string, projectId: string) {
    return this.service.findById(userId, projectId);
  }

  async update(userId: string, projectId: string, dto: UpdateProjectDto) {
    return this.service.update(userId, projectId, dto);
  }

  async delete(userId: string, projectId: string) {
    return this.service.delete(userId, projectId);
  }
}
