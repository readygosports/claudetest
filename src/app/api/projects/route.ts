import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { readStore, writeStore } from '@/lib/store';
import { Project } from '@/lib/types';

export async function GET() {
  const store = readStore();
  return NextResponse.json(store.projects);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, description } = body;

  if (!name?.trim()) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }

  const project: Project = {
    id: randomUUID(),
    name: name.trim(),
    description: description?.trim() ?? '',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const store = readStore();
  store.projects.push(project);
  writeStore(store);

  return NextResponse.json(project, { status: 201 });
}
