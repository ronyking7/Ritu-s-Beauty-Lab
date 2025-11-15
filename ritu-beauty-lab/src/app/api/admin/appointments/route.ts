import { NextRequest, NextResponse } from "next/server";
import { readAppointments, getFreeSlotsBetween } from "@/lib/booking";

function isAuthorized(req: NextRequest): boolean {
  const header = req.headers.get("authorization");
  const token = header?.replace("Bearer ", "");
  return token === process.env.ADMIN_TOKEN;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const start = searchParams.get("start");
  const end = searchParams.get("end");
  const data = {
    appointments: readAppointments(),
    freeSlots: start && end ? getFreeSlotsBetween(start, end) : undefined,
  };
  return NextResponse.json(data);
}


