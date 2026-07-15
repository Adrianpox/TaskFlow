import { http } from '@/shared/api/http';

import type { Column } from '@/entities/column';

import type { CreateColumnDto } from '../model/create-column.types';

export interface UpdateColumnDto {
  name?: string;
  position?: number;
}

export async function getColumns(boardId: string): Promise<Column[]> {
  const { data } = await http.get<Column[]>('/columns', {
    params: {
      boardId,
    },
  });

  return data;
}

export async function getColumn(id: string): Promise<Column> {
  const { data } = await http.get<Column>(`/columns/${id}`);

  return data;
}

export async function createColumn(dto: CreateColumnDto): Promise<Column> {
  const { data } = await http.post<Column>('/columns', dto);

  return data;
}

export async function updateColumn(id: string, dto: UpdateColumnDto): Promise<Column> {
  const { data } = await http.patch<Column>(`/columns/${id}`, dto);

  return data;
}

export async function deleteColumn(id: string): Promise<void> {
  await http.delete(`/columns/${id}`);
}
