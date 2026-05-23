"use client";

import { useEffect, useState } from "react";

type Submission = {
  id: string;
  type: string;
  createdAt: string;
  payload: Record<string, string>;
};

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubmissions() {
      try {
        const response = await fetch("/api/submissions");
        if (response.ok) {
          const data = await response.json();
          setSubmissions(data.submissions || []);
        }
      } catch {
        // Silent fail
      } finally {
        setLoading(false);
      }
    }
    fetchSubmissions();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-black to-zinc-950 p-4 text-white sm:p-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-semibold">Local Form Submissions</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Source: <code>data/submissions/messages.jsonl</code>
        </p>

        <div className="mt-6 grid gap-4">
          {loading ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-zinc-300">
              Loading submissions...
            </div>
          ) : submissions.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-zinc-300">
              No submissions yet.
            </div>
          ) : (
            submissions.map((entry) => (
              <article
                key={entry.id}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="rounded-full border border-white/20 px-2 py-1 uppercase tracking-wide text-zinc-300">
                    {entry.type}
                  </span>
                  <span>{new Date(entry.createdAt).toLocaleString()}</span>
                  <span className="truncate">ID: {entry.id}</span>
                </div>

                <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-black/40 p-3 text-xs text-zinc-200">
                  {JSON.stringify(entry.payload, null, 2)}
                </pre>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
