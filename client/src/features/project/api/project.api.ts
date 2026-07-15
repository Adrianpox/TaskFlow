import { http } from '@/shared/api/http';

import type { Project } from '@/entities/project';
import type { CreateProjectDto } from '@/features/project/model/create-project.types';

export async function getProjects(workspaceId?: string): Promise<Project[]> {
  const { data } = await http.get<Project[]>('/projects', {
    params: workspaceId
      ? {
          workspaceId,
        }
      : undefined,
  });

  return data;
}

export async function getProject(id: string): Promise<Project> {
  const { data } = await http.get<Project>(`/projects/${id}`);

  return data;
}

export async function createProject(dto: CreateProjectDto): Promise<Project> {
  const { data } = await http.post<Project>('/projects', dto);

  return data;
}

export async function deleteProject(id: string): Promise<void> {
  await http.delete(`/projects/${id}`);
}
