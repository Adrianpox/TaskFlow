import { AppError } from '../../shared/errors/index.js';

import { ProjectRepository } from '../project/project.repository.js';

import { BoardRepository } from './board.repository.js';

import type { CreateBoardDto } from './schemas/create-board.schema.js';
import type { GetBoardsDto } from './schemas/get-boards.schema.js';
import type { UpdateBoardDto } from './schemas/update-board.schema.js';

export class BoardService {
  private readonly repository = new BoardRepository();

  private readonly projectRepository = new ProjectRepository();

  async create(userId: string, dto: CreateBoardDto) {
    const project = await this.projectRepository.findById(dto.projectId);

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    const hasAccess = project.workspace.members.some((member) => member.userId === userId);

    if (!hasAccess) {
      throw new AppError('Forbidden', 403);
    }

    return this.repository.create(dto);
  }

  async findAll(userId: string, query: GetBoardsDto) {
    if (query.projectId) {
      const project = await this.projectRepository.findById(query.projectId);

      if (!project) {
        throw new AppError('Project not found', 404);
      }

      const hasAccess = project.workspace.members.some((member) => member.userId === userId);

      if (!hasAccess) {
        throw new AppError('Forbidden', 403);
      }

      return this.repository.findAll(query.projectId);
    }

    return this.repository.findAllByUser(userId);
  }

  async findById(userId: string, boardId: string) {
    const board = await this.repository.findById(boardId);

    if (!board) {
      throw new AppError('Board not found', 404);
    }

    const project = await this.projectRepository.findById(board.projectId);

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    const hasAccess = project.workspace.members.some((member) => member.userId === userId);

    if (!hasAccess) {
      throw new AppError('Forbidden', 403);
    }

    return board;
  }

  async update(userId: string, boardId: string, dto: UpdateBoardDto) {
    const board = await this.findById(userId, boardId);

    return this.repository.update(board.id, dto);
  }

  async delete(userId: string, boardId: string) {
    const board = await this.findById(userId, boardId);

    await this.repository.delete(board.id);

    return {
      message: 'Board deleted',
    };
  }
}
