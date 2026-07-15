import type { Task } from '@/entities/task';

export interface Column {
  id: string;

  boardId: string;

  name: string;

  position: number;

  createdAt: string;

  updatedAt: string;

  tasks: Task[];
}
