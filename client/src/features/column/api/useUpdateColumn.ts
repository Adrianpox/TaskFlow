import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateColumn } from './column.api';

interface Variables {
  columnId: string;
  boardId: string;
  name?: string;
  position?: number;
}

export function useUpdateColumn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ columnId, boardId: _boardId, ...dto }: Variables) => updateColumn(columnId, dto),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['columns', variables.boardId],
      });
    },
  });
}
