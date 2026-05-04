'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Project, Task, TaskStatus } from '@/lib/types';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';

const STATUS_COLUMNS: { label: string; value: TaskStatus }[] = [
  { label: 'To Do', value: 'todo' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Done', value: 'done' },
];

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);

  async function load() {
    const [p, t] = await Promise.all([
      fetch(`/api/projects/${id}`).then((r) => (r.ok ? r.json() : null)),
      fetch(`/api/tasks?projectId=${id}`).then((r) => r.json()),
    ]);
    if (!p) { router.push('/projects'); return; }
    setProject(p);
    setTasks(t);
  }

  useEffect(() => { load(); }, [id]);

  async function handleStatusChange(taskId: string, status: TaskStatus) {
    await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    load();
  }

  async function handleDeleteTask(taskId: string) {
    await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
    load();
  }

  async function handleStatusProject(status: Project['status']) {
    await fetch(`/api/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    load();
  }

  if (!project) return <div className="p-8 text-gray-400">Loading...</div>;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <a href="/projects" className="text-gray-400 hover:text-gray-700 text-sm">← Projects</a>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900">{project.name}</h1>
          {project.description && (
            <p className="text-sm text-gray-500 mt-0.5">{project.description}</p>
          )}
        </div>
        <select
          value={project.status}
          onChange={(e) => handleStatusProject(e.target.value as Project['status'])}
          className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="archived">Archived</option>
        </select>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col gap-6">
        <TaskForm projectId={id} onCreated={load} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATUS_COLUMNS.map(({ label, value }) => {
            const col = tasks.filter((t) => t.status === value);
            return (
              <div key={value} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-600">{label}</h3>
                  <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{col.length}</span>
                </div>
                {col.length === 0 ? (
                  <div className="text-xs text-gray-300 text-center py-8 border border-dashed border-gray-200 rounded-lg">
                    Empty
                  </div>
                ) : (
                  col.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={handleStatusChange}
                      onDelete={handleDeleteTask}
                    />
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
