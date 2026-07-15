import { BoardService } from './board.service.js';
export class BoardController {
    service = new BoardService();
    async create(userId, dto) {
        return this.service.create(userId, dto);
    }
    async findAll(userId, query) {
        return this.service.findAll(userId, query);
    }
    async findById(userId, boardId) {
        return this.service.findById(userId, boardId);
    }
    async update(userId, boardId, dto) {
        return this.service.update(userId, boardId, dto);
    }
    async delete(userId, boardId) {
        return this.service.delete(userId, boardId);
    }
}
//# sourceMappingURL=board.controller.js.map