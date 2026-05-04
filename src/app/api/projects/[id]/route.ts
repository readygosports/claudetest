import { NextResponse } from 'next/server';
import { readStore, writeStore } from '@/lib/store';
import { ProjectStatus } from '@/lib/types';

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const store = readStore();
  const project = store.projects.find((p) => p.id === id);
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(project);
}

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  const body = await request.json();
  const store = readStore();
  const idx = store.projects.findIndex((p) => p.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  store.projects[idx] = {
    ...store.projects[idx],
    name: body.name?.trim() ?? store.projects[idx].name,
    description: body.description?.trim() ?? store.projects[idx].description,
    status: (body.status as ProjectStatus) ?? store.projects[idx].status,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store);
  return NextResponse.json(store.projects[idx]);
}

export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const store = readStore();
  const idx = store.projects.findIndex((p) => p.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  store.projects.splice(idx, 1);
  store.tasks = store.tasks.filter((t) => t.projectId !== id);
  writeStore(store);
  return new NextResponse(null, { status: 204 });
}
