import { useQuery } from '@tanstack/react-query';

import { getColumns } from './column.api';

export function useColumns(boardId: string) {
  return useQuery({
    queryKey: ['columns', boardId],

    queryFn: () => getColumns(boardId),

    enabled: !!boardId,
  });
}
