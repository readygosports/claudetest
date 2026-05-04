'use client';

import Link from 'next/link';
import { Project } from '@/lib/types';

const statusColors: Record<Project['status'], string> = {
  active: 'bg-emerald-100 text-emerald-700',
  completed: 'bg-blue-100 text-blue-700',
  archived: 'bg-gray-100 text-gray-500',
};

interface Props {
  project: Project;
  taskCount: number;
  onDelete: (id: string) => void;
}

export default function ProjectCard({ project, taskCount, onDelete }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <Link href={`/projects/${project.id}`} className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
          {project.name}
        </Link>
        <span className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>
      {project.description && (
        <p className="text-sm text-gray-500 line-clamp-2">{project.description}</p>
      )}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
        <span className="text-xs text-gray-400">{taskCount} task{taskCount !== 1 ? 's' : ''}</span>
        <div className="flex gap-2">
          <Link
            href={`/projects/${project.id}`}
            className="text-xs text-blue-600 hover:underline"
          >
            View
          </Link>
          <button
            onClick={() => onDelete(project.id)}
            className="text-xs text-red-500 hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
