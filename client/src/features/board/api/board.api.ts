import { http } from '@/shared/api/http';

import type { Board } from '@/entities/board';

import type { CreateBoardDto } from '../model/create-board.types';

export async function getBoards(projectId?: string): Promise<Board[]> {
  const { data } = await http.get<Board[]>('/boards', {
    params: projectId
      ? {
          projectId,
        }
      : undefined,
  });

  return data;
}

export async function getBoard(boardId: string): Promise<Board> {
  const { data } = await http.get<Board>(`/boards/${boardId}`);

  return data;
}

export async function createBoard(dto: CreateBoardDto): Promise<Board> {
  const { data } = await http.post<Board>('/boards', dto);

  return data;
}

export async function deleteBoard(boardId: string): Promise<void> {
  await http.delete(`/boards/${boardId}`);
}
