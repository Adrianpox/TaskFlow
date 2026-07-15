import { LayoutDashboard, FolderKanban, Briefcase, KanbanSquare, Settings } from 'lucide-react';

import { NavLink } from 'react-router-dom';

const navigation = [
  {
    name: 'Главная',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Рабочие пространства',
    href: '/workspaces',
    icon: Briefcase,
  },
  {
    name: 'Проекты',
    href: '/projects',
    icon: FolderKanban,
  },
  {
    name: 'Доски',
    href: '/boards',
    icon: KanbanSquare,
  },
  {
    name: 'Настройки',
    href: '/settings',
    icon: Settings,
  },
];

export function Sidebar() {
  return (
    <aside className="flex h-full w-64 flex-col border-r bg-white">
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold">TaskFlow</h1>
      </div>

      <nav className="flex flex-1 flex-col gap-2 p-4">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                [
                  'flex items-center gap-3 rounded-lg px-4 py-3 transition-colors',
                  isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              <Icon size={20} />

              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
