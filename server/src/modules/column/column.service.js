import { AppError } from '../../shared/errors/index.js';
import { BoardRepository } from '../board/board.repository.js';
import { ColumnRepository } from './column.repository.js';
export class ColumnService {
    repository = new ColumnRepository();
    boardRepository = new BoardRepository();
    async create(userId, dto) {
        const board = await this.boardRepository.findById(dto.boardId);
        if (!board) {
            throw new AppError('Board not found', 404);
        }
        return this.repository.create(dto);
    }
    async findAll(userId, query) {
        const board = await this.boardRepository.findById(query.boardId);
        if (!board) {
            throw new AppError('Board not found', 404);
        }
        return this.repository.findAll(query.boardId);
    }
    async findById(userId, columnId) {
        const column = await this.repository.findById(columnId);
        if (!column) {
            throw new AppError('Column not found', 404);
        }
        return column;
    }
    async update(userId, columnId, dto) {
        const column = await this.findById(userId, columnId);
        return this.repository.update(column.id, dto);
    }
    async delete(userId, columnId) {
        const column = await this.findById(userId, columnId);
        await this.repository.delete(column.id);
        return {
            message: 'Column deleted',
        };
    }
}
//# sourceMappingURL=column.service.js.map