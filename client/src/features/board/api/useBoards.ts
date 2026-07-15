import { useQuery } from '@tanstack/react-query';

import { getBoards } from './board.api';

export function useBoards(projectId?: string) {
  return useQuery({
    queryKey: ['boards', projectId ?? 'all'],

    queryFn: () => getBoards(projectId),
  });
}
