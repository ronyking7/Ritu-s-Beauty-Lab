import { NextResponse } from 'next/server';
import { bookSlot } from '@/lib/slotsStore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slotId, name, email } = body ?? {};

    if (!slotId || !name || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const updated = bookSlot(slotId);
    if (!updated) {
      return NextResponse.json({ error: 'Slot not available' }, { status: 409 });
    }

    // Placeholder: send confirmation email, etc.
    return NextResponse.json({ success: true, booking: updated });
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}


