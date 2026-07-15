import { Outlet } from 'react-router-dom';

import { Header } from '@/widgets/Header';
import { Sidebar } from '@/widgets/Sidebar';

export function AppLayout() {
  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
