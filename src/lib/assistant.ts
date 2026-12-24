import type { DoctorCard } from "./doctors";

export interface AssistantReply {
  reply: string;
  urgency: "routine" | "soon" | "emergency";
  department: { slug: string; name: string; specialist: string } | null;
  doctors: DoctorCard[];
  helplines: { name: string; phone: string }[];
}

export type ChatEntry = { role: "user"; text: string } | { role: "assistant"; text: string; answer: AssistantReply };

export const MAX_MESSAGE_LENGTH = 600;
/** The API reads at most 12 messages. An odd number always starts with the person's own words. */
const REMEMBERED = 11;

export function toMessages(entries: ChatEntry[]) {
  return entries.slice(-REMEMBERED).map(({ role, text }) => ({ role, text }));
}
