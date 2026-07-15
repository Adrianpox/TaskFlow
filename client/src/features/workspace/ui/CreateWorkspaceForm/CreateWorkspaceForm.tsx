import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

import { useCreateWorkspace } from '@/features/workspace/api';

import {
  createWorkspaceSchema,
  type CreateWorkspaceForm,
} from '@/features/workspace/model/create-workspace.schema';

export function CreateWorkspaceForm() {
  const mutation = useCreateWorkspace();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateWorkspaceForm>({
    resolver: zodResolver(createWorkspaceSchema),
  });

  async function onSubmit(data: CreateWorkspaceForm) {
    await mutation.mutateAsync(data);

    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input placeholder="Название Workspace" {...register('name')} />

        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <Input placeholder="Описание" {...register('description')} />

        {errors.description && (
          <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? 'Создаем...' : 'Создать Workspace'}
      </Button>
    </form>
  );
}
