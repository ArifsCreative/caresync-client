import type { Metadata } from "next";
import { ClinicMap } from "@/components/contact/clinic-map";
import { ContactForm } from "@/components/contact/contact-form";
import { PageIntro } from "@/components/layout/page-intro";
import { TicketBadge } from "@/components/ui/ticket-badge";
import { getClinics } from "@/lib/doctors";
import { formatMoment } from "@/lib/format";
import { fetchFromApi, getSessionUser } from "@/lib/session";
import type { Ticket } from "@/lib/support";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask CareSync support a question, find emergency numbers and see where our partner clinics are.",
};

export default async function ContactPage() {
  const [user, clinics] = await Promise.all([getSessionUser(), getClinics()]);
  const tickets = user ? (await fetchFromApi<{ tickets: Ticket[] }>("/support/tickets")).tickets : [];

  return (
    <PageIntro title="Contact us" description="Ask about a booking, a payment or your account.">
      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="relative">
          <h2 className="mb-4 text-2xl font-semibold">Send a message</h2>
          <ContactForm account={user && { name: user.name, email: user.email }} />
        </section>

        <aside className="space-y-6">
          <section className="rounded-lg border-2 border-destructive bg-destructive/8 p-5">
            <h2 className="text-lg font-semibold">In an emergency</h2>
            <a href="tel:999" className="mt-1 block w-fit font-display text-5xl font-bold tabular-nums hover:underline">
              999
            </a>
            <p className="mt-2 text-sm leading-relaxed">
              Ambulance, police and fire service, free from any phone in Bangladesh. Do not wait for a reply from us.
            </p>
          </section>
          <section className="rounded-lg border bg-card p-5">
            <h2 className="text-lg font-semibold">Other helplines</h2>
            <dl className="mt-3 divide-y text-sm">
              <div className="pb-3">
                <dt className="font-semibold">Shastho Batayon, government health advice</dt>
                <dd>
                  <a href="tel:16263" className="text-lg font-semibold tabular-nums hover:underline">
                    16263
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold">Kaan Pete Roi, someone to talk to</dt>
                <dd>
                  <a href="tel:09612119911" className="text-lg font-semibold tabular-nums hover:underline">
                    09612 119911
                  </a>
                  <span className="block text-muted-foreground">Every day, 3 pm to 3 am</span>
                </dd>
              </div>
              <div className="pt-3">
                <dt className="font-semibold">CareSync support</dt>
                <dd>
                  <span className="text-lg font-semibold tabular-nums">09600 000000</span>
                  <span className="block">support@caresync.example</span>
                  <span className="mt-1 block text-muted-foreground">
                    Samples, because this is a demo site. Please use the form.
                  </span>
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>

      {tickets.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Your tickets</h2>
          <ul className="mt-4 divide-y rounded-lg border bg-card text-card-foreground">
            {tickets.map((ticket) => (
              <li key={ticket.reference} className="p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold wrap-anywhere">{ticket.subject}</h3>
                  <TicketBadge status={ticket.status} />
                </div>
                <p className="text-sm text-muted-foreground">
                  {ticket.reference}, sent {formatMoment(ticket.createdAt)}
                </p>
                <p className="mt-3 max-w-prose leading-relaxed whitespace-pre-line wrap-anywhere">{ticket.message}</p>
                {ticket.reply && (
                  <div className="mt-4 max-w-prose rounded-md bg-accent p-4 text-accent-foreground">
                    <h4 className="text-sm font-semibold">CareSync replied</h4>
                    <p className="mt-1 leading-relaxed whitespace-pre-line wrap-anywhere">{ticket.reply}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Where our partner clinics are</h2>
        <p className="mt-1 text-muted-foreground">
          Choose a clinic, then drag or zoom the map. The pins show the area, not the exact door.
        </p>
        <ClinicMap clinics={clinics} />
      </section>
    </PageIntro>
  );
}
