import type { CSSProperties } from 'react';

import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';

import { CSS } from '@dnd-kit/utilities';

import type { Column } from '@/entities/column';

import { CreateTaskForm, TaskCard } from '@/features/task/ui';

interface Props {
  column: Column;
}

export function ColumnCard({ column }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: column.id,
    data: {
      type: 'column',
      column,
    },
  });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex h-[650px] w-80 flex-shrink-0 flex-col rounded-xl border bg-slate-50 shadow-sm"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab border-b bg-white p-4 active:cursor-grabbing"
      >
        <h2 className="text-lg font-semibold">{column.name}</h2>

        <p className="mt-1 text-sm text-slate-500">{column.tasks.length} задач</p>
      </div>

      <SortableContext
        items={column.tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex-1 space-y-3 overflow-y-auto p-4" data-column-id={column.id}>
          {column.tasks.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
              Перетащите задачу сюда
            </div>
          ) : (
            column.tasks.map((task) => <TaskCard key={task.id} task={task} />)
          )}
        </div>
      </SortableContext>

      <div className="border-t bg-white p-4">
        <CreateTaskForm columnId={column.id} />
      </div>
    </div>
  );
}
