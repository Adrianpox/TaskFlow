import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';

import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';

import { SortableContext, arrayMove, horizontalListSortingStrategy } from '@dnd-kit/sortable';

import type { Column } from '@/entities/column';

import { useBoard } from '@/features/board/api';
import { useColumns, useUpdateColumn } from '@/features/column/api';
import { ColumnCard, CreateColumnForm } from '@/features/column/ui';
import { useUpdateTask } from '@/features/task/api';

export function BoardPage() {
  const { boardId = '' } = useParams();

  const { data: board, isLoading, isError } = useBoard(boardId);

  const {
    data: fetchedColumns = [],
    isLoading: columnsLoading,
    isError: columnsError,
  } = useColumns(boardId);

  const updateColumn = useUpdateColumn();
  const updateTask = useUpdateTask();

  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    setColumns(fetchedColumns);
  }, [fetchedColumns]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const columnIds = useMemo(() => columns.map((column) => column.id), [columns]);

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) {
      return;
    }

    const activeColumn = columns.find((column) => column.id === active.id);

    const overColumn = columns.find((column) => column.id === over.id);

    if (activeColumn && overColumn) {
      const oldIndex = columns.findIndex((column) => column.id === active.id);

      const newIndex = columns.findIndex((column) => column.id === over.id);

      if (oldIndex === newIndex) {
        return;
      }

      const reordered = arrayMove(columns, oldIndex, newIndex).map((column, index) => ({
        ...column,
        position: index,
      }));

      setColumns(reordered);

      try {
        await Promise.all(
          reordered.map((column) =>
            updateColumn.mutateAsync({
              columnId: column.id,
              boardId,
              position: column.position,
            }),
          ),
        );
      } catch {
        setColumns(fetchedColumns);
      }

      return;
    }

    const sourceColumn = columns.find((column) =>
      column.tasks.some((task) => task.id === active.id),
    );

    if (!sourceColumn) {
      return;
    }

    const targetColumn = columns.find(
      (column) => column.id === over.id || column.tasks.some((task) => task.id === over.id),
    );

    if (!targetColumn) {
      return;
    }

    const movingTask = sourceColumn.tasks.find((task) => task.id === active.id);

    if (!movingTask) {
      return;
    }

    const sourceTasks = sourceColumn.tasks.filter((task) => task.id !== movingTask.id);

    const targetTasks = sourceColumn.id === targetColumn.id ? sourceTasks : [...targetColumn.tasks];

    const overTaskIndex = targetTasks.findIndex((task) => task.id === over.id);

    const insertIndex = overTaskIndex === -1 ? targetTasks.length : overTaskIndex;

    targetTasks.splice(insertIndex, 0, {
      ...movingTask,
      columnId: targetColumn.id,
    });

    const updatedColumns = columns.map((column) => {
      if (column.id === sourceColumn.id) {
        return {
          ...column,
          tasks: sourceTasks.map((task, index) => ({
            ...task,
            position: index,
          })),
        };
      }

      if (column.id === targetColumn.id) {
        return {
          ...column,
          tasks: targetTasks.map((task, index) => ({
            ...task,
            position: index,
          })),
        };
      }

      return column;
    });

    setColumns(updatedColumns);

    try {
      await Promise.all(
        updatedColumns.flatMap((column) =>
          column.tasks.map((task, index) =>
            updateTask.mutateAsync({
              taskId: task.id,
              columnId: column.id,
              position: index,
            }),
          ),
        ),
      );
    } catch {
      setColumns(fetchedColumns);
    }
  }

  if (isLoading) {
    return <div className="flex items-center justify-center p-12">Загрузка доски...</div>;
  }

  if (isError || !board) {
    return <div className="flex items-center justify-center p-12">Доска не найдена.</div>;
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">{board.name}</h1>

        <p className="text-slate-500">{board.description || 'Без описания'}</p>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">Создать колонку</h2>

        <CreateColumnForm boardId={board.id} />
      </section>

      {columnsLoading ? (
        <div className="rounded-xl border bg-white p-12 text-center">Загрузка колонок...</div>
      ) : columnsError ? (
        <div className="rounded-xl border border-red-300 bg-red-50 p-12 text-center">
          Не удалось загрузить колонки.
        </div>
      ) : columns.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <h2 className="text-2xl font-semibold">Пока нет колонок</h2>

          <p className="mt-3 text-slate-500">Создайте первую колонку.</p>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={columnIds} strategy={horizontalListSortingStrategy}>
            <section className="overflow-x-auto">
              <div className="flex gap-6 pb-4">
                {columns.map((column) => (
                  <ColumnCard key={column.id} column={column} />
                ))}
              </div>
            </section>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
