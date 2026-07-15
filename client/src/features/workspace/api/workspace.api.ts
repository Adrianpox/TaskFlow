import { http } from '@/shared/api/http';

import type { Workspace } from '@/entities/workspace';
import type { CreateWorkspaceDto } from '@/features/workspace/model/create-workspace.types';

export async function getWorkspaces(): Promise<Workspace[]> {
  const response = await http.get('/workspaces');

  console.log('GET /workspaces response:', response.data);
  console.log('Is array:', Array.isArray(response.data));

  return response.data;
}

export async function getWorkspace(id: string): Promise<Workspace> {
  const { data } = await http.get<Workspace>(`/workspaces/${id}`);

  return data;
}

export async function createWorkspace(dto: CreateWorkspaceDto): Promise<Workspace> {
  const { data } = await http.post<Workspace>('/workspaces', dto);

  return data;
}
