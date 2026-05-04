'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Project, Task } from '@/lib/types';

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/api/projects').then((r) => r.json()),
      fetch('/api/tasks').then((r) => r.json()),
    ]).then(([p, t]) => {
      setProjects(p);
      setTasks(t);
    });
  }, []);

  const active = projects.filter((p) => p.status === 'active').length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Project Manager</h1>
        <Link
          href="/projects"
          className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          All Projects
        </Link>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col gap-8">
        <section>
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Overview</h2>
          <div className="grid grid-cols-3 gap-4">
            <Stat label="Active Projects" value={active} color="text-blue-600" />
            <Stat label="Tasks In Progress" value={inProgress} color="text-amber-600" />
            <Stat label="Tasks Completed" value={done} color="text-emerald-600" />
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Recent Projects</h2>
            <Link href="/projects" className="text-sm text-blue-600 hover:underline">
              View all
            </Link>
          </div>
          {projects.length === 0 ? (
            <p className="text-sm text-gray-400">
              No projects yet.{' '}
              <Link href="/projects" className="text-blue-600 hover:underline">
                Create one
              </Link>
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {projects.slice(0, 5).map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-center justify-between hover:border-blue-300 transition-colors"
                >
                  <span className="font-medium text-gray-800 text-sm">{p.name}</span>
                  <span className="text-xs text-gray-400">
                    {tasks.filter((t) => t.projectId === p.id).length} tasks
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
