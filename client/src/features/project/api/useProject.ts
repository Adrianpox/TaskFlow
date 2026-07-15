import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/shared/api/queryKeys';

import { getProject } from './project.api';

export function useProject(projectId: string) {
  return useQuery({
    queryKey: [...queryKeys.projects, projectId],
    queryFn: () => getProject(projectId),
    enabled: !!projectId,
  });
}
