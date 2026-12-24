export type TicketStatus = "open" | "answered" | "closed";

export interface Ticket {
  reference: string;
  subject: string;
  message: string;
  status: TicketStatus;
  reply: string | null;
  createdAt: string;
}

/** A ticket as an admin sees it. */
export interface TicketDetail extends Ticket {
  id: string;
  name: string;
  email: string;
  /** Only people with an account can read a reply on the site. */
  hasAccount: boolean;
  repliedAt: string | null;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  bio: string;
  avatarUrl: string | null;
  /** True once a doctor has applied, because the name was checked with the licence. */
  nameLocked: boolean;
  publicPage: string | null;
}
