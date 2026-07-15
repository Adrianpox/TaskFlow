import { useNavigate } from 'react-router-dom';

import { useProjects } from '@/features/project/api';

export function ProjectsPage() {
  const navigate = useNavigate();

  const { data: projects = [], isLoading, isError } = useProjects();

  if (isLoading) {
    return <div className="flex items-center justify-center p-12">Загрузка проектов...</div>;
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center p-12">Не удалось загрузить проекты.</div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Проекты</h1>

        <p className="mt-2 text-slate-500">Все проекты пользователя</p>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <h2 className="text-xl font-semibold">Проекты отсутствуют</h2>

          <p className="mt-2 text-slate-500">
            Создайте первый проект в любом рабочем пространстве.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => navigate(`/projects/${project.id}`)}
              className="rounded-xl border bg-white p-6 text-left shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-xl font-semibold">{project.name}</h2>

              <p className="mt-3 text-sm text-slate-500">{project.description || 'Без описания'}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
