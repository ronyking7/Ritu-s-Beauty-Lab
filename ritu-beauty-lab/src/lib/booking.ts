import fs from "fs";
import path from "path";
import { format, isAfter, isBefore, parseISO } from "date-fns";

export type Service = {
  id: string;
  name: string;
  price: number;
};

export type Appointment = {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  createdAt: string;
};

const projectRoot = path.join(process.cwd(), "src");
const servicesFile = path.join(projectRoot, "data", "services.json");
const apptsFile = path.join(projectRoot, "data", "appointments.json");

export function readServices(): Service[] {
  const content = fs.readFileSync(servicesFile, "utf-8");
  return JSON.parse(content) as Service[];
}

export function readAppointments(): Appointment[] {
  if (!fs.existsSync(apptsFile)) return [];
  const content = fs.readFileSync(apptsFile, "utf-8");
  try {
    return JSON.parse(content) as Appointment[];
  } catch {
    return [];
  }
}

export function writeAppointments(appointments: Appointment[]): void {
  fs.writeFileSync(apptsFile, JSON.stringify(appointments, null, 2));
}

export function generateDailySlots(): string[] {
  // 10:00 to 18:00 every 60 minutes
  const slots: string[] = [];
  for (let hour = 10; hour <= 17; hour++) {
    const hh = String(hour).padStart(2, "0");
    slots.push(`${hh}:00`);
  }
  return slots;
}

export function getAvailableSlots(date: string): string[] {
  const allSlots = generateDailySlots();
  const booked = readAppointments().filter((a) => a.date === date).map((a) => a.time);
  return allSlots.filter((slot) => !booked.includes(slot));
}

export function createAppointment(input: Omit<Appointment, "id" | "createdAt">): Appointment {
  const id = `${Date.now()}`;
  const createdAt = new Date().toISOString();
  const appointment: Appointment = { id, createdAt, ...input };
  const existing = readAppointments();
  // prevent double booking same slot
  const isTaken = existing.some((a) => a.date === appointment.date && a.time === appointment.time);
  if (isTaken) {
    throw new Error("This time slot is no longer available. Please choose another.");
  }
  existing.push(appointment);
  writeAppointments(existing);
  return appointment;
}

export function findService(serviceId: string): Service | undefined {
  return readServices().find((s) => s.id === serviceId);
}

export function getFreeSlotsBetween(startISO: string, endISO: string): Record<string, string[]> {
  const start = parseISO(startISO);
  const end = parseISO(endISO);
  const days: Record<string, string[]> = {};
  for (let d = new Date(start); !isAfter(d, end); d.setDate(d.getDate() + 1)) {
    const dateStr = format(d, "yyyy-MM-dd");
    days[dateStr] = getAvailableSlots(dateStr);
  }
  return days;
}


