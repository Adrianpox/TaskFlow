import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '@/shared/ui/Button';

import { useDeleteProject, useProject } from '@/features/project/api';

import { CreateBoardForm } from '@/features/board/ui/CreateBoardForm';
import { useBoards } from '@/features/board/api';

export function ProjectPage() {
  const navigate = useNavigate();

  const { projectId = '' } = useParams();

  const { data: project, isLoading, isError } = useProject(projectId);

  const { data: boards, isLoading: boardsLoading } = useBoards(projectId);

  const deleteProject = useDeleteProject();

  if (isLoading) {
    return <div className="flex items-center justify-center p-12">Загрузка проекта...</div>;
  }

  if (isError || !project) {
    return <div className="flex items-center justify-center p-12">Проект не найден.</div>;
  }

  async function handleDelete() {
    const currentProject = project;

    if (!currentProject) {
      return;
    }

    const confirmed = window.confirm(`Удалить проект "${currentProject.name}"?`);

    if (!confirmed) {
      return;
    }

    await deleteProject.mutateAsync({
      projectId: currentProject.id,
      workspaceId: currentProject.workspaceId,
    });

    navigate(`/workspaces/${currentProject.workspaceId}`);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold">{project.name}</h1>

          <p className="mt-3 text-slate-500">{project.description || 'Без описания'}</p>
        </div>

        <Button variant="secondary" onClick={handleDelete} disabled={deleteProject.isPending}>
          {deleteProject.isPending ? 'Удаление...' : 'Удалить проект'}
        </Button>
      </div>

      <CreateBoardForm projectId={project.id} />

      <section>
        <h2 className="mb-6 text-2xl font-semibold">Доски</h2>

        {boardsLoading ? (
          <p>Загрузка досок...</p>
        ) : boards && boards.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {boards.map((board) => (
              <div
                key={board.id}
                className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-xl font-semibold">{board.name}</h3>

                <p className="mt-2 text-sm text-slate-500">{board.description || 'Без описания'}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <h3 className="text-xl font-semibold">Пока нет досок</h3>

            <p className="mt-2 text-slate-500">Создайте первую доску для этого проекта.</p>
          </div>
        )}
      </section>
    </div>
  );
}
