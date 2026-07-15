import { BoardService } from './board.service.js';

import type { CreateBoardDto } from './schemas/create-board.schema.js';

import type { GetBoardsDto } from './schemas/get-boards.schema.js';

import type { UpdateBoardDto } from './schemas/update-board.schema.js';

export class BoardController {
  private readonly service = new BoardService();

  async create(userId: string, dto: CreateBoardDto) {
    return this.service.create(userId, dto);
  }

  async findAll(userId: string, query: GetBoardsDto) {
    return this.service.findAll(userId, query);
  }

  async findById(userId: string, boardId: string) {
    return this.service.findById(userId, boardId);
  }

  async update(userId: string, boardId: string, dto: UpdateBoardDto) {
    return this.service.update(userId, boardId, dto);
  }

  async delete(userId: string, boardId: string) {
    return this.service.delete(userId, boardId);
  }
}
