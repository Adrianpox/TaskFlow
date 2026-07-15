import { Link } from 'react-router-dom';

import type { Workspace } from '@/entities/workspace';

export function WorkspaceCard({ workspace }: { workspace: Workspace }) {
  return (
    <Link
      to={`/workspaces/${workspace.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <h2 className="text-xl font-semibold">{workspace.name}</h2>

      <p className="mt-3 text-slate-500">{workspace.description || 'Без описания'}</p>
    </Link>
  );
}
