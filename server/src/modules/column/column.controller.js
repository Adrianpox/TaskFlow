import { ColumnService } from './column.service.js';
export class ColumnController {
    service = new ColumnService();
    async create(userId, dto) {
        return this.service.create(userId, dto);
    }
    async findAll(userId, query) {
        return this.service.findAll(userId, query);
    }
    async findById(userId, columnId) {
        return this.service.findById(userId, columnId);
    }
    async update(userId, columnId, dto) {
        return this.service.update(userId, columnId, dto);
    }
    async delete(userId, columnId) {
        return this.service.delete(userId, columnId);
    }
}
//# sourceMappingURL=column.controller.js.map