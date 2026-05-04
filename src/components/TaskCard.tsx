'use client';

import { Task, TaskStatus } from '@/lib/types';

const statusColors: Record<TaskStatus, string> = {
  'todo': 'bg-gray-100 text-gray-600',
  'in-progress': 'bg-amber-100 text-amber-700',
  'done': 'bg-emerald-100 text-emerald-700',
};

const priorityColors: Record<Task['priority'], string> = {
  low: 'text-gray-400',
  medium: 'text-amber-500',
  high: 'text-red-500',
};

const STATUSES: TaskStatus[] = ['todo', 'in-progress', 'done'];

interface Props {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onStatusChange, onDelete }: Props) {
  const nextStatus = STATUSES[(STATUSES.indexOf(task.status) + 1) % STATUSES.length];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 flex flex-col gap-2 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <span className="font-medium text-gray-800 text-sm">{task.title}</span>
        <span className={`text-xs font-semibold ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      {task.description && (
        <p className="text-xs text-gray-500 line-clamp-2">{task.description}</p>
      )}
      <div className="flex items-center justify-between mt-1">
        <button
          onClick={() => onStatusChange(task.id, nextStatus)}
          className={`text-xs font-medium px-2 py-1 rounded-full ${statusColors[task.status]}`}
        >
          {task.status}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs text-red-400 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
