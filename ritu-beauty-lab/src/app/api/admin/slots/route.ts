import { NextResponse } from 'next/server';
import { getAllSlots, createSlot, updateSlot, blockSlot } from '@/lib/slotsStore';

// NOTE: Authentication/authorization not implemented; placeholder only

export async function GET() {
  return NextResponse.json({ slots: getAllSlots() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { startISO, endISO, available = true } = body ?? {};
    if (!startISO || !endISO) {
      return NextResponse.json({ error: 'startISO and endISO required' }, { status: 400 });
    }
    const slot = createSlot({ startISO, endISO, available });
    return NextResponse.json({ slot });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, ...update } = body ?? {};
    if (!id) {
      return NextResponse.json({ error: 'id required' }, { status: 400 });
    }
    const slot = updateSlot(id, update);
    if (!slot) return NextResponse.json({ error: 'Slot not found' }, { status: 404 });
    return NextResponse.json({ slot });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
    const slot = blockSlot(id);
    if (!slot) return NextResponse.json({ error: 'Slot not found' }, { status: 404 });
    return NextResponse.json({ slot });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}


