import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createTask } from './task.api';

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['tasks', variables.columnId],
      });

      queryClient.invalidateQueries({
        queryKey: ['columns'],
      });
    },
  });
}
