import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createBoard } from './board.api';

export function useCreateBoard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBoard,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['boards', variables.projectId],
      });
    },
  });
}
