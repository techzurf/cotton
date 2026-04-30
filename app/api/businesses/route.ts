import { businessStore } from '@/lib/store';
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(businessStore.list());
}

export async function POST(req: Request) {
  const body = await req.json();
  const created = businessStore.add(body);
  return NextResponse.json(created, { status: 201 });
}
