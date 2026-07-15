import { useState } from 'react';

import { Button } from '@/shared/ui/Button';

import { useCreateTask } from '../api';

interface Props {
  columnId: string;
}

export function CreateTaskForm({ columnId }: Props) {
  const [title, setTitle] = useState('');

  const createTask = useCreateTask();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = title.trim();

    if (!trimmed) {
      return;
    }

    await createTask.mutateAsync({
      columnId,
      title: trimmed,
      description: '',
      position: 0,
    });

    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Название задачи"
        className="w-full rounded-lg border px-3 py-2"
      />

      <Button type="submit" disabled={createTask.isPending || title.trim().length === 0}>
        {createTask.isPending ? 'Создание...' : 'Добавить'}
      </Button>
    </form>
  );
}
