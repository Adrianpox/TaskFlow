import { http } from '@/shared/api/http';

import type { Task } from '@/entities/task';

import type { CreateTaskDto } from '../model/create-task.types';

export async function getTasks(columnId: string): Promise<Task[]> {
  const { data } = await http.get<Task[]>('/tasks', {
    params: {
      columnId,
    },
  });

  return data;
}

export async function getTask(taskId: string): Promise<Task> {
  const { data } = await http.get<Task>(`/tasks/${taskId}`);

  return data;
}

export async function createTask(dto: CreateTaskDto): Promise<Task> {
  const { data } = await http.post<Task>('/tasks', dto);

  return data;
}

export async function updateTask(taskId: string, dto: Partial<CreateTaskDto>): Promise<Task> {
  const { data } = await http.patch<Task>(`/tasks/${taskId}`, dto);

  return data;
}

export async function deleteTask(taskId: string): Promise<void> {
  await http.delete(`/tasks/${taskId}`);
}
