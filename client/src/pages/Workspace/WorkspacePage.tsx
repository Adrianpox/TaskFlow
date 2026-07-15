import { CreateWorkspaceForm } from '@/features/workspace/ui/CreateWorkspaceForm/CreateWorkspaceForm';
import { WorkspaceCard } from '@/features/workspace/ui/WorkspaceCard';

import { useWorkspaces } from '@/features/workspace/api';

export function WorkspacePage() {
  const { data, isLoading, isError } = useWorkspaces();

  const workspaces = Array.isArray(data) ? data : [];

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Загрузка рабочих пространств...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Не удалось загрузить рабочие пространства.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl p-8">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Рабочие пространства</h1>

          <p className="mt-2 text-slate-500">Управляйте своими рабочими пространствами.</p>
        </div>
      </div>

      <div className="mb-10">
        <CreateWorkspaceForm />
      </div>

      {workspaces.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <h2 className="text-xl font-semibold">Пока нет рабочих пространств</h2>

          <p className="mt-2 text-slate-500">
            Создайте первое рабочее пространство с помощью формы выше.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {workspaces.map((workspace) => (
            <WorkspaceCard key={workspace.id} workspace={workspace} />
          ))}
        </div>
      )}
    </div>
  );
}
