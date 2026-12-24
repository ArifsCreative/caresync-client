import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { companyLinks, mainLinks, type NavLink } from "@/config/navigation";

const socialLinks = [
  {
    name: "X",
    href: "https://x.com",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    path: "M14 8.5V6.75c0-.8.35-1.25 1.4-1.25H17V2.25h-2.6C11.4 2.25 10.25 3.9 10.25 6.4v2.1H8v3.25h2.25v10H14v-10h2.6l.4-3.25z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    path: "M5.25 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M3.5 9.25H7V20.5H3.5zM9 9.25h3.35v1.55c.6-1 1.75-1.85 3.4-1.85 3 0 4.75 1.9 4.75 5.4v6.15H17V14.8c0-1.75-.7-2.7-2.05-2.7-1.5 0-2.45 1-2.45 2.8v5.6H9z",
  },
];

function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="inline-block py-1 text-sm text-muted-foreground hover:text-foreground">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-card print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo className="w-fit" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              CareSync helps you find and book a specialist. Information on this site, including the AI Health
              Assistant, does not replace advice from a doctor. In an emergency in Bangladesh, call{" "}
              <a href="tel:999" className="font-semibold text-foreground underline underline-offset-2">
                999
              </a>
              .
            </p>
          </div>
          <LinkColumn title="Explore" links={mainLinks} />
          <LinkColumn title="Company" links={companyLinks} />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <div className="text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} CareSync. All rights reserved.</p>
            <p className="mt-1">This is a demo. The doctors, clinics, reviews and figures are sample data.</p>
          </div>
          <ul className="flex gap-1">
            {socialLinks.map(({ name, href, path }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (opens in a new tab)`}
                  className="flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4.5 fill-current">
                    <path d={path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
