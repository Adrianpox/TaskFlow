export interface CreateProjectDto {
  workspaceId: string;

  name: string;

  description?: string;

  color?: string;

  icon?: string;
}
