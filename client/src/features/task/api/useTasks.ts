import { useQuery } from '@tanstack/react-query';

import { getTasks } from './task.api';

export function useTasks(columnId: string) {
  return useQuery({
    queryKey: ['tasks', columnId],

    queryFn: () => getTasks(columnId),

    enabled: !!columnId,
  });
}
