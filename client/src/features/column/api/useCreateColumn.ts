import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createColumn } from './column.api';

export function useCreateColumn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createColumn,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['columns', variables.boardId],
      });
    },
  });
}
