import { useQuery } from '@tanstack/react-query';

import { getProjects } from './project.api';

export function useProjects(workspaceId?: string) {
  return useQuery({
    queryKey: ['projects', workspaceId ?? 'all'],

    queryFn: () => getProjects(workspaceId),
  });
}
