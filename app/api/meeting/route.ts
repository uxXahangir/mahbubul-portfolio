import { NextResponse } from "next/server";

import { saveSubmission } from "@/lib/submission-store";

type MeetingPayload = {
  name?: unknown;
  email?: unknown;
  preferredDate?: unknown;
  notes?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as MeetingPayload;
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const preferredDate = String(body.preferredDate ?? "").trim();
    const notes = String(body.notes ?? "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "Name and email are required." },
        { status: 400 },
      );
    }

    const id = await saveSubmission("meeting", {
      name,
      email,
      preferredDate,
      notes,
    });

    return NextResponse.json({ ok: true, id });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit meeting request." },
      { status: 500 },
    );
  }
}
