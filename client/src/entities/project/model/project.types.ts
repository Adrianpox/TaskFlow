export interface Project {
  id: string;
  workspaceId: string;

  name: string;
  description: string | null;

  color: string | null;
  icon: string | null;

  createdAt: string;
  updatedAt: string;
}
