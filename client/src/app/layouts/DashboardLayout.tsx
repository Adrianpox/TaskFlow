import { Outlet } from 'react-router-dom';

import { Header } from '@/widgets/Header/Header';
import { Sidebar } from '@/widgets/Sidebar/Sidebar';

export function DashboardLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
