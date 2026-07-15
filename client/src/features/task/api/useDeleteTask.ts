import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteTask } from './task.api';

interface DeleteTaskVariables {
  taskId: string;
  columnId: string;
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId }: DeleteTaskVariables) => deleteTask(taskId),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['tasks', variables.columnId],
      });
    },
  });
}
