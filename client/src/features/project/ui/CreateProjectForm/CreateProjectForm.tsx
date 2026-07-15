import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

import { useCreateProject } from '@/features/project/api';

import {
  createProjectSchema,
  type CreateProjectForm,
} from '@/features/project/model/create-project.schema';

interface CreateProjectFormProps {
  workspaceId: string;
}

export function CreateProjectForm({ workspaceId }: CreateProjectFormProps) {
  const createProject = useCreateProject();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateProjectForm>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      workspaceId,
      name: '',
      description: '',
      color: '#3b82f6',
      icon: '',
    },
  });

  async function onSubmit(data: CreateProjectForm) {
    await createProject.mutateAsync(data);

    reset({
      workspaceId,
      name: '',
      description: '',
      color: '#3b82f6',
      icon: '',
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6"
    >
      <h2 className="text-xl font-semibold">Создать проект</h2>

      <div>
        <Input placeholder="Название проекта" {...register('name')} />

        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <Input placeholder="Описание проекта" {...register('description')} />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Цвет проекта</label>

        <select
          {...register('color')}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
        >
          <option value="#3b82f6">🔵 Синий</option>
          <option value="#22c55e">🟢 Зеленый</option>
          <option value="#ef4444">🔴 Красный</option>
          <option value="#f97316">🟠 Оранжевый</option>
          <option value="#8b5cf6">🟣 Фиолетовый</option>
          <option value="#06b6d4">🔷 Голубой</option>
          <option value="#eab308">🟡 Желтый</option>
          <option value="#64748b">⚫ Серый</option>
        </select>
      </div>

      <Button type="submit" disabled={createProject.isPending} className="w-full">
        {createProject.isPending ? 'Создание...' : 'Создать проект'}
      </Button>
    </form>
  );
}
