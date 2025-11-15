type Slot = {
  id: string;
  startISO: string;
  endISO: string;
  available: boolean;
};

// In-memory placeholder store. Replace with DB/Prisma later.
const initialNow = new Date();
function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000);
}

const seedSlots: Slot[] = Array.from({ length: 8 }).map((_, index) => {
  const start = addMinutes(initialNow, 60 + index * 60);
  const end = addMinutes(start, 45);
  return {
    id: `slot-${index + 1}`,
    startISO: start.toISOString(),
    endISO: end.toISOString(),
    available: index % 3 !== 0, // some unavailable to demo filtering
  };
});

let slots: Slot[] = [...seedSlots];

export function getAvailableSlots(): Slot[] {
  return slots.filter((s) => s.available);
}

export function getAllSlots(): Slot[] {
  return [...slots];
}

export function createSlot(slot: Omit<Slot, 'id'> & { id?: string }): Slot {
  const newSlot: Slot = {
    id: slot.id ?? `slot-${Date.now()}`,
    startISO: slot.startISO,
    endISO: slot.endISO,
    available: slot.available,
  };
  slots.push(newSlot);
  return newSlot;
}

export function updateSlot(id: string, update: Partial<Omit<Slot, 'id'>>): Slot | null {
  const idx = slots.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  slots[idx] = { ...slots[idx], ...update };
  return slots[idx];
}

export function blockSlot(id: string): Slot | null {
  return updateSlot(id, { available: false });
}

export function bookSlot(id: string): Slot | null {
  const slot = slots.find((s) => s.id === id && s.available);
  if (!slot) return null;
  slot.available = false;
  return slot;
}

export type { Slot };


