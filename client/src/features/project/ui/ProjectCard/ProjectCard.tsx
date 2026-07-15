import { FolderKanban } from 'lucide-react';
import { Link } from 'react-router-dom';

import type { Project } from '@/entities/project';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div
        className="h-2"
        style={{
          backgroundColor: project.color || '#3b82f6',
        }}
      />

      <div className="p-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-lg text-white"
            style={{
              backgroundColor: project.color || '#3b82f6',
            }}
          >
            <FolderKanban size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-semibold">{project.name}</h3>

            <p className="mt-1 line-clamp-2 text-sm text-slate-500">
              {project.description || 'Без описания'}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
