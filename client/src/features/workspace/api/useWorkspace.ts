import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/shared/api/queryKeys';

import { getWorkspace } from './workspace.api';

export function useWorkspace(id: string) {
  return useQuery({
    queryKey: [...queryKeys.workspaces, id],
    queryFn: () => getWorkspace(id),
    enabled: !!id,
  });
}
