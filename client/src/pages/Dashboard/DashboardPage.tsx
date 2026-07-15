import { Link } from 'react-router-dom';

import { Button } from '@/shared/ui/Button';

const stats = [
  {
    title: 'Рабочие пространства',
    value: '-',
  },
  {
    title: 'Проекты',
    value: '-',
  },
  {
    title: 'Доски',
    value: '-',
  },
  {
    title: 'Задачи',
    value: '-',
  },
];

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>

          <p className="mt-2 text-slate-500">Добро пожаловать в TaskFlow.</p>
        </div>

        <Link to="/boards">
          <Button>Открыть доски</Button>
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.title} className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{item.title}</p>

            <h2 className="mt-3 text-4xl font-bold">{item.value}</h2>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Последние доски</h2>

          <div className="mt-6 rounded-lg border border-dashed p-10 text-center text-slate-500">
            Пока нет данных
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Последние задачи</h2>

          <div className="mt-6 rounded-lg border border-dashed p-10 text-center text-slate-500">
            Пока нет данных
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Быстрые действия</h2>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link to="/workspaces">
            <Button>Рабочие пространства</Button>
          </Link>

          <Link to="/projects">
            <Button>Проекты</Button>
          </Link>

          <Link to="/boards">
            <Button>Доски</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
