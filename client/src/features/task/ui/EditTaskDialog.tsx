import { useEffect, useState } from 'react';

import type { Task } from '@/entities/task';

import { Button } from '@/shared/ui/Button';

import { useUpdateTask } from '../api';

interface Props {
  task: Task;

  open: boolean;

  onClose: () => void;
}

export function EditTaskDialog({ task, open, onClose }: Props) {
  const [title, setTitle] = useState(task.title);

  const [description, setDescription] = useState(task.description ?? '');

  const updateTask = useUpdateTask();

  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description ?? '');
  }, [task]);

  if (!open) {
    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await updateTask.mutateAsync({
      taskId: task.id,
      columnId: task.columnId,
      title,
      description,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <h2 className="mb-6 text-2xl font-bold">Редактировать задачу</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Название</label>

            <input
              className="w-full rounded-lg border px-4 py-2"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Описание</label>

            <textarea
              rows={5}
              className="w-full rounded-lg border px-4 py-2"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={onClose}>
              Отмена
            </Button>

            <Button type="submit" disabled={updateTask.isPending}>
              {updateTask.isPending ? 'Сохранение...' : 'Сохранить'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
