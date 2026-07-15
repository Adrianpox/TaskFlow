import { AppError } from '../../shared/errors/index.js';
import { ProjectRepository } from '../project/project.repository.js';
import { BoardRepository } from './board.repository.js';
export class BoardService {
    repository = new BoardRepository();
    projectRepository = new ProjectRepository();
    async create(userId, dto) {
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
    async findAll(userId, query) {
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
    async findById(userId, boardId) {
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
    async update(userId, boardId, dto) {
        const board = await this.findById(userId, boardId);
        return this.repository.update(board.id, dto);
    }
    async delete(userId, boardId) {
        const board = await this.findById(userId, boardId);
        await this.repository.delete(board.id);
        return {
            message: 'Board deleted',
        };
    }
}
//# sourceMappingURL=board.service.js.map