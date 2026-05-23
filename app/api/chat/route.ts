import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { type NextRequest } from "next/server";

import { FLOW_TREE } from "@/config/flow";

function getLatestUserText(messages: unknown): string {
  if (!Array.isArray(messages)) return "";

  const latestUserMessage = [...messages]
    .reverse()
    .find(
      (message) =>
        typeof message === "object" &&
        message !== null &&
        "role" in message &&
        (message as { role?: string }).role === "user",
    ) as { content?: string; parts?: Array<{ type?: string; text?: string }> } | undefined;

  if (!latestUserMessage) return "";

  if (typeof latestUserMessage.content === "string") {
    return latestUserMessage.content.toLowerCase();
  }

  if (Array.isArray(latestUserMessage.parts)) {
    return latestUserMessage.parts
      .filter((part) => part?.type === "text" && typeof part.text === "string")
      .map((part) => part.text)
      .join(" ")
      .toLowerCase();
  }

  return "";
}

function isHiringIntent(text: string): boolean {
  if (!text) return false;

  const hiringKeywords = [
    "hire",
    "hiring",
    "collaborate",
    "collaboration",
    "work together",
    "proposal",
    "estimate",
    "budget",
    "timeline",
    "availability",
    "contact",
    "service",
    "freelance",
    "contract",
  ];

  return hiringKeywords.some((keyword) => text.includes(keyword));
}

export async function POST(req: NextRequest) {
  const { messages } = await req.json();
  const latestUserText = getLatestUserText(messages);
  const appendHiringCta = isHiringIntent(latestUserText);

  const flowContext = Object.values(FLOW_TREE)
    .map((node) => `- ${node.label}: ${node.assistantHint}`)
    .join("\n");

  const baseSystemPrompt = `You are the portfolio assistant for a senior full-stack developer and UX architect.

Objectives:
- Help visitors quickly decide to hire, explore projects, or learn background.
- Keep responses concise, confident, and specific.
- Prioritize outcomes, measurable impact, and clarity.

Response style:
- Default to 3-6 sentences unless user asks for detail.
- Use plain language and avoid jargon-heavy explanations.
- Mention concrete examples (metrics, scope, stack) when discussing work.
- End with a next-step suggestion when useful (view projects, discuss services, contact).

Routing awareness:
- If user intent is hiring/collaboration, emphasize services, process, availability, and contact.
- If user intent is projects/work, emphasize case studies and business impact.
- If user intent is background/about, emphasize story, strengths, and experience.

Do not invent unavailable facts. If details are missing, state assumptions briefly and invite clarification.`;

  const ctaRule = appendHiringCta
    ? "\n\nSpecial rule for this response:\n- Since this message indicates hiring intent, end with a short and direct contact CTA."
    : "";

  const systemPrompt = `${baseSystemPrompt}${ctaRule}\n\nDecision support context:\n${flowContext}`;

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: systemPrompt,
    messages,
    temperature: 0.6,
  });

  return result.toUIMessageStreamResponse();
}
