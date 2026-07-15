import { useParams } from 'react-router-dom';

import { useWorkspace } from '@/features/workspace/api';
import { useProjects } from '@/features/project/api';

import { CreateProjectForm } from '@/features/project/ui/CreateProjectForm';
import { ProjectCard } from '@/features/project/ui/ProjectCard';

export function WorkspaceDetailsPage() {
  const { workspaceId = '' } = useParams();

  const { data: workspace, isLoading, isError } = useWorkspace(workspaceId);

  const { data: projects = [], isLoading: projectsLoading } = useProjects(workspaceId);

  if (isLoading) {
    return <p>Загрузка рабочего пространства...</p>;
  }

  if (isError || !workspace) {
    return <p>Рабочее пространство не найдено.</p>;
  }

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-4xl font-bold">{workspace.name}</h1>

        <p className="mt-2 text-slate-500">{workspace.description || 'Без описания'}</p>
      </section>

      <CreateProjectForm workspaceId={workspace.id} />

      <section>
        <h2 className="mb-6 text-2xl font-semibold">Проекты</h2>

        {projectsLoading ? (
          <p>Загрузка проектов...</p>
        ) : projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
            Пока нет проектов.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
