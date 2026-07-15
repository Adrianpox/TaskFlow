import { useState } from 'react';

import { Button } from '@/shared/ui/Button';

import { useCreateColumn } from '../api';

interface Props {
  boardId: string;
}

export function CreateColumnForm({ boardId }: Props) {
  const [name, setName] = useState('');

  const createColumn = useCreateColumn();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = name.trim();

    if (!trimmed) {
      return;
    }

    await createColumn.mutateAsync({
      boardId,
      name: trimmed,
      position: 0,
    });

    setName('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-4">
      <div className="flex-1">
        <label className="mb-2 block text-sm font-medium">Название колонки</label>

        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Например: To Do"
          className="w-full rounded-lg border px-4 py-2"
        />
      </div>

      <Button type="submit" disabled={createColumn.isPending || name.trim().length === 0}>
        {createColumn.isPending ? 'Создание...' : 'Создать'}
      </Button>
    </form>
  );
}
