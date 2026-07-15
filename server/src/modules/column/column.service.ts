import { AppError } from '../../shared/errors/index.js';

import { BoardRepository } from '../board/board.repository.js';

import { ColumnRepository } from './column.repository.js';

import type { CreateColumnDto } from './schemas/create-column.schema.js';
import type { GetColumnsDto } from './schemas/get-columns.schema.js';
import type { UpdateColumnDto } from './schemas/update-column.schema.js';

export class ColumnService {
  private readonly repository = new ColumnRepository();

  private readonly boardRepository = new BoardRepository();

  async create(userId: string, dto: CreateColumnDto) {
    const board = await this.boardRepository.findById(dto.boardId);

    if (!board) {
      throw new AppError('Board not found', 404);
    }

    return this.repository.create(dto);
  }

  async findAll(userId: string, query: GetColumnsDto) {
    const board = await this.boardRepository.findById(query.boardId);

    if (!board) {
      throw new AppError('Board not found', 404);
    }

    return this.repository.findAll(query.boardId);
  }

  async findById(userId: string, columnId: string) {
    const column = await this.repository.findById(columnId);

    if (!column) {
      throw new AppError('Column not found', 404);
    }

    return column;
  }

  async update(userId: string, columnId: string, dto: UpdateColumnDto) {
    const column = await this.findById(userId, columnId);

    return this.repository.update(column.id, dto);
  }

  async delete(userId: string, columnId: string) {
    const column = await this.findById(userId, columnId);

    await this.repository.delete(column.id);

    return {
      message: 'Column deleted',
    };
  }
}
