import { useState, type CSSProperties } from 'react';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { Task } from '@/entities/task';

import { Button } from '@/shared/ui/Button';

import { useDeleteTask } from '../api';
import { EditTaskDialog } from './EditTaskDialog';

interface Props {
  task: Task;
}

export function TaskCard({ task }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const deleteTask = useDeleteTask();

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: 'task',
      task,
      columnId: task.columnId,
    },
  });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.45 : 1,
  };

  async function handleDelete() {
    if (!window.confirm(`Удалить задачу "${task.title}"?`)) {
      return;
    }

    await deleteTask.mutateAsync({
      taskId: task.id,
      columnId: task.columnId,
    });

    setMenuOpen(false);
  }

  return (
    <>
      <div ref={setNodeRef} style={style} className="rounded-lg border bg-white shadow-sm">
        <div className="flex items-start justify-between p-4">
          <div className="flex flex-1 items-start gap-3">
            <button
              type="button"
              {...attributes}
              {...listeners}
              className="cursor-grab rounded p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 active:cursor-grabbing"
            >
              ⋮⋮
            </button>

            <div className="flex-1">
              <h3 className="font-semibold">{task.title}</h3>

              {task.description && (
                <p className="mt-2 text-sm text-slate-500">{task.description}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="rounded p-1 transition hover:bg-slate-100"
          >
            ⋯
          </button>
        </div>

        {menuOpen && (
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setDialogOpen(true);
                  setMenuOpen(false);
                }}
              >
                Редактировать
              </Button>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleDelete}
                disabled={deleteTask.isPending}
              >
                {deleteTask.isPending ? 'Удаление...' : 'Удалить'}
              </Button>
            </div>
          </div>
        )}
      </div>

      <EditTaskDialog task={task} open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </>
  );
}
