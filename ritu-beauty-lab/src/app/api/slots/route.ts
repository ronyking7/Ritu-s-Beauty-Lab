import { NextResponse } from 'next/server';
import { getAvailableSlots } from '@/lib/slotsStore';

export async function GET() {
  const slots = getAvailableSlots();
  return NextResponse.json({ slots });
}


