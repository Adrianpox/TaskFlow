import { useNavigate } from 'react-router-dom';

import { useBoards } from '@/features/board/api';

export function BoardsPage() {
  const navigate = useNavigate();

  const { data: boards = [], isLoading, isError } = useBoards();

  if (isLoading) {
    return <div className="flex items-center justify-center p-12">Загрузка досок...</div>;
  }

  if (isError) {
    return <div className="flex items-center justify-center p-12">Не удалось загрузить доски.</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Доски</h1>

        <p className="mt-2 text-slate-500">Все доски пользователя</p>
      </div>

      {boards.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <h2 className="text-xl font-semibold">Пока нет досок</h2>

          <p className="mt-2 text-slate-500">Создайте первую доску в одном из проектов.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {boards.map((board) => (
            <button
              key={board.id}
              onClick={() => navigate(`/boards/${board.id}`)}
              className="rounded-xl border bg-white p-6 text-left shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-xl font-semibold">{board.name}</h2>

              <p className="mt-3 text-sm text-slate-500">{board.description || 'Без описания'}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
