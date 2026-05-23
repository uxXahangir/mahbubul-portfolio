import { NextResponse } from "next/server";

import { saveSubmission } from "@/lib/submission-store";

type ProjectRequestPayload = {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  budget?: unknown;
  details?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ProjectRequestPayload;
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const projectType = String(body.projectType ?? "").trim();
    const budget = String(body.budget ?? "").trim();
    const details = String(body.details ?? "").trim();

    if (!name || !email || !projectType || !details) {
      return NextResponse.json(
        {
          ok: false,
          error: "Name, email, project type, and project details are required.",
        },
        { status: 400 },
      );
    }

    const id = await saveSubmission("project-request", {
      name,
      email,
      projectType,
      budget,
      details,
    });

    return NextResponse.json({ ok: true, id });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit project request." },
      { status: 500 },
    );
  }
}
