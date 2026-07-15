import { ColumnService } from './column.service.js';

import type { CreateColumnDto } from './schemas/create-column.schema.js';
import type { GetColumnsDto } from './schemas/get-columns.schema.js';
import type { UpdateColumnDto } from './schemas/update-column.schema.js';

export class ColumnController {
  private readonly service = new ColumnService();

  async create(userId: string, dto: CreateColumnDto) {
    return this.service.create(userId, dto);
  }

  async findAll(userId: string, query: GetColumnsDto) {
    return this.service.findAll(userId, query);
  }

  async findById(userId: string, columnId: string) {
    return this.service.findById(userId, columnId);
  }

  async update(userId: string, columnId: string, dto: UpdateColumnDto) {
    return this.service.update(userId, columnId, dto);
  }

  async delete(userId: string, columnId: string) {
    return this.service.delete(userId, columnId);
  }
}
