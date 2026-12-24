import type { Metadata } from "next";
import { ListFilters } from "@/components/admin/list-filters";
import { ReplyForm } from "@/components/admin/reply-form";
import { TicketStatusButton } from "@/components/admin/ticket-status-button";
import { Pagination } from "@/components/doctors/pagination";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { TicketBadge } from "@/components/ui/ticket-badge";
import type { AdminPage } from "@/lib/admin";
import { formatMoment, plural } from "@/lib/format";
import { readListParams } from "@/lib/list-params";
import { fetchFromApi, requireRole } from "@/lib/session";
import type { TicketDetail } from "@/lib/support";

export const metadata: Metadata = { title: "Support tickets" };

const statuses = [
  { value: "open", label: "Waiting" },
  { value: "answered", label: "Answered" },
  { value: "closed", label: "Closed" },
];

function mailLink({ email, reference, subject, reply }: TicketDetail) {
  const parts = [`subject=${encodeURIComponent(`${reference}: ${subject}`)}`];
  if (reply) parts.push(`body=${encodeURIComponent(reply)}`);
  return `mailto:${encodeURIComponent(email)}?${parts.join("&")}`;
}

export default async function TicketsPage({ searchParams }: PageProps<"/dashboard/admin/tickets">) {
  await requireRole("admin");
  const { values, page, queryFor } = readListParams(await searchParams, { status: statuses.map(({ value }) => value) });
  const { tickets, total, pages } = await fetchFromApi<AdminPage & { tickets: TicketDetail[] }>(
    `/admin/tickets?${queryFor(page)}`,
  );

  return (
    <PageIntro title="Support tickets" description="Messages from the contact form.">
      <ListFilters
        action="/dashboard/admin/tickets"
        q={values.q}
        placeholder="Ticket number, name or subject"
        selects={[{ name: "status", label: "Status", value: values.status, options: statuses }]}
      />
      <p className="mt-6 text-sm text-muted-foreground">{plural(total, "ticket")}</p>
      <ul className="mt-3 divide-y rounded-lg border bg-card text-card-foreground">
        {tickets.map((ticket) => (
          <li key={ticket.id} className="p-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h2 className="text-lg font-semibold wrap-anywhere">{ticket.subject}</h2>
              <TicketBadge status={ticket.status} />
            </div>
            <p className="text-sm wrap-anywhere text-muted-foreground">
              {ticket.reference}, {ticket.name}, {ticket.email}, {formatMoment(ticket.createdAt)}
            </p>
            <p className="mt-3 max-w-prose leading-relaxed whitespace-pre-line wrap-anywhere">{ticket.message}</p>
            {ticket.reply && (
              <div className="mt-4 max-w-prose rounded-md bg-muted p-4">
                <h3 className="text-sm font-semibold">
                  Your reply{ticket.repliedAt && `, ${formatMoment(ticket.repliedAt)}`}
                </h3>
                <p className="mt-1 leading-relaxed whitespace-pre-line wrap-anywhere">{ticket.reply}</p>
              </div>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <ReplyForm ticket={ticket} />
              {!ticket.hasAccount && (
                <Button asChild variant="outline">
                  <a href={mailLink(ticket)}>Open in your email app</a>
                </Button>
              )}
              <TicketStatusButton ticket={ticket} />
            </div>
          </li>
        ))}
        {tickets.length === 0 && <li className="p-5 text-muted-foreground">No ticket matches this search.</li>}
      </ul>
      <Pagination
        page={page}
        pages={pages}
        label="Pages of tickets"
        hrefFor={(number) => `/dashboard/admin/tickets?${queryFor(number)}`}
      />
    </PageIntro>
  );
}
