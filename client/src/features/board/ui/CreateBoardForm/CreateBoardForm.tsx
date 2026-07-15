import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

import { useBoards } from '@/features/board/api/useBoards';
import { useCreateBoard } from '@/features/board/api/useCreateBoard';

import {
  createBoardSchema,
  type CreateBoardForm,
} from '@/features/board/model/create-board.schema';

interface Props {
  projectId: string;
}

export function CreateBoardForm({ projectId }: Props) {
  const createBoard = useCreateBoard();

  const { data: boards = [] } = useBoards(projectId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateBoardForm>({
    resolver: zodResolver(createBoardSchema),

    defaultValues: {
      projectId,
      name: '',
      description: '',
      position: 0,
    },
  });

  async function onSubmit(data: CreateBoardForm) {
    await createBoard.mutateAsync({
      ...data,
      position: boards.length,
    });

    reset({
      projectId,
      name: '',
      description: '',
      position: 0,
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mb-8 rounded-xl border bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-xl font-semibold">Создать доску</h2>

      <div className="space-y-4">
        <div>
          <Input placeholder="Название доски" {...register('name')} />

          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <Input placeholder="Описание" {...register('description')} />
        </div>

        <Button type="submit" disabled={createBoard.isPending}>
          {createBoard.isPending ? 'Создание...' : 'Создать доску'}
        </Button>
      </div>
    </form>
  );
}
