import { NextResponse } from 'next/server';
import { readStore, writeStore } from '@/lib/store';
import { TaskStatus, TaskPriority } from '@/lib/types';

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  const body = await request.json();
  const store = readStore();
  const idx = store.tasks.findIndex((t) => t.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  store.tasks[idx] = {
    ...store.tasks[idx],
    title: body.title?.trim() ?? store.tasks[idx].title,
    description: body.description?.trim() ?? store.tasks[idx].description,
    status: (body.status as TaskStatus) ?? store.tasks[idx].status,
    priority: (body.priority as TaskPriority) ?? store.tasks[idx].priority,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store);
  return NextResponse.json(store.tasks[idx]);
}

export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const store = readStore();
  const idx = store.tasks.findIndex((t) => t.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  store.tasks.splice(idx, 1);
  writeStore(store);
  return new NextResponse(null, { status: 204 });
}
