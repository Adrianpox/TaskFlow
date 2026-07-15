import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateTask } from './task.api';

interface UpdateTaskVariables {
  taskId: string;
  columnId: string;
  title?: string;
  description?: string;
  position?: number;
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, ...dto }: UpdateTaskVariables) => updateTask(taskId, dto),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['columns'],
      });

      queryClient.invalidateQueries({
        queryKey: ['tasks'],
      });
    },
  });
}
