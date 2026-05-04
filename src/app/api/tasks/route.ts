import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { readStore, writeStore } from '@/lib/store';
import { Task } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get('projectId');
  const store = readStore();
  const tasks = projectId
    ? store.tasks.filter((t) => t.projectId === projectId)
    : store.tasks;
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { projectId, title, description, priority } = body;

  if (!projectId || !title?.trim()) {
    return NextResponse.json({ error: 'projectId and title are required' }, { status: 400 });
  }

  const store = readStore();
  if (!store.projects.find((p) => p.id === projectId)) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }

  const task: Task = {
    id: randomUUID(),
    projectId,
    title: title.trim(),
    description: description?.trim() ?? '',
    status: 'todo',
    priority: priority ?? 'medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.tasks.push(task);
  writeStore(store);
  return NextResponse.json(task, { status: 201 });
}
