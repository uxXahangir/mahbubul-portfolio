import { mkdir, appendFile, readFile } from "node:fs/promises";
import path from "node:path";

export type SubmissionType = "contact" | "project-request" | "meeting";

type SubmissionPayload = Record<string, unknown>;
type StoredSubmission = {
  id: string;
  type: SubmissionType;
  createdAt: string;
  payload: SubmissionPayload;
};

const storageDir = path.join(process.cwd(), "data", "submissions");
const storageFile = path.join(storageDir, "messages.jsonl");

export async function saveSubmission(
  type: SubmissionType,
  payload: SubmissionPayload,
) {
  await mkdir(storageDir, { recursive: true });

  const entry = {
    id: crypto.randomUUID(),
    type,
    createdAt: new Date().toISOString(),
    payload,
  };

  await appendFile(storageFile, `${JSON.stringify(entry)}\n`, "utf8");
  return entry.id;
}

export async function getSubmissions(): Promise<StoredSubmission[]> {
  try {
    const content = await readFile(storageFile, "utf8");
    const items = content
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line) as StoredSubmission)
      .filter((item) => item.id && item.type && item.createdAt);

    return items.reverse();
  } catch {
    return [];
  }
}
