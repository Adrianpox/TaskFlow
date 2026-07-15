import { useQuery } from '@tanstack/react-query';

import { getBoard } from './board.api';

export function useBoard(boardId: string) {
  return useQuery({
    queryKey: ['board', boardId],

    queryFn: () => getBoard(boardId),

    enabled: !!boardId,
  });
}
