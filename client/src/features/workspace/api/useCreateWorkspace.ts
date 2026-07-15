import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/shared/api/queryKeys';

import { createWorkspace } from './workspace.api';

export function useCreateWorkspace() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWorkspace,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.workspaces,
      });
    },
  });
}
