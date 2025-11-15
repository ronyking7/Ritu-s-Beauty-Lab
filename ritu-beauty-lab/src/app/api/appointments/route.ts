import { NextRequest, NextResponse } from "next/server";
import { createAppointment, readAppointments, getAvailableSlots, findService } from "@/lib/booking";

async function sendEmails({
  clientEmail,
  ownerEmail,
  subject,
  html,
}: {
  clientEmail: string;
  ownerEmail: string;
  subject: string;
  html: string;
}) {
  try {
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: [clientEmail, ownerEmail], subject, html }),
    });
  } catch {
    // ignore email failures
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  if (date) {
    const slots = getAvailableSlots(date);
    return NextResponse.json({ slots });
  }
  return NextResponse.json({ appointments: readAppointments() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, serviceId, date, time } = body ?? {};
  if (!name || !email || !phone || !serviceId || !date || !time) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const service = findService(serviceId);
  if (!service) {
    return NextResponse.json({ error: "Invalid service" }, { status: 400 });
  }
  try {
    const appt = createAppointment({ name, email, phone, serviceId, date, time });
    const subject = `Appointment Confirmed — ${service.name} on ${date} ${time}`;
    const html = `<p>Hi ${name},</p><p>Your appointment for <strong>${service.name}</strong> is confirmed on <strong>${date} at ${time}</strong>.</p><p>We look forward to seeing you!</p><p>— Ritu’s Beauty Lab</p>`;
    if (process.env.OWNER_EMAIL) {
      await sendEmails({ clientEmail: email, ownerEmail: process.env.OWNER_EMAIL, subject, html });
    }
    return NextResponse.json({ appointment: appt, service });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Failed to create appointment" }, { status: 409 });
  }
}


