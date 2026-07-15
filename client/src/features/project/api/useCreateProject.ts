import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createProject } from './project.api';

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['projects', variables.workspaceId],
      });
    },
  });
}
