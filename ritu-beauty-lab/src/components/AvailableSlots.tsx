"use client";
import { useEffect, useState } from "react";

type Slot = {
  id: string;
  startISO: string;
  endISO: string;
};

function formatTimeRange(startISO: string, endISO: string): string {
  const start = new Date(startISO);
  const end = new Date(endISO);
  return `${start.toLocaleDateString()} • ${start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

export default function AvailableSlots() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/slots', { cache: 'no-store' });
        const data = await res.json();
        setSlots(data.slots ?? []);
      } catch (e) {
        setError('Failed to load slots');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return <div className="text-white opacity-80">Loading available times…</div>;
  }
  if (error) {
    return <div className="text-white opacity-80">{error}</div>;
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-white opacity-80">Only available times are displayed.</p>
      {slots.length === 0 ? (
        <div className="text-white opacity-80">No available slots right now. Please check back later.</div>
      ) : (
        <ul className="grid md:grid-cols-2 gap-4">
          {slots.map((slot) => (
            <li key={slot.id} className="bg-wine-800 bg-opacity-40 border border-rose-200/20 rounded-luxury p-4 text-white">
              <div className="flex items-center justify-between">
                <span className="font-serif">{formatTimeRange(slot.startISO, slot.endISO)}</span>
                <button className="btn-luxury text-xs px-3 py-2">Book</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


