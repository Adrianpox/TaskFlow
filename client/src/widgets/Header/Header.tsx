import { Bell, LogOut, Search, User } from 'lucide-react';

import { logout } from '@/features/auth/lib/logout';

import { useMe } from '@/features/auth/api/useMe';

export function Header() {
  const { data: user, isLoading } = useMe();

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div className="flex items-center gap-3">
        <Search size={18} className="text-slate-400" />

        <input
          type="text"
          placeholder="Поиск..."
          className="w-80 rounded-lg border border-slate-200 px-4 py-2 outline-none transition focus:border-slate-400"
        />
      </div>

      <div className="flex items-center gap-5">
        <button className="rounded-lg p-2 hover:bg-slate-100">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
            <User size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold">
              {isLoading
                ? 'Загрузка...'
                : `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim()}
            </p>

            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="rounded-lg p-2 transition hover:bg-red-100 hover:text-red-600"
          title="Выйти"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
