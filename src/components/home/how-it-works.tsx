import { cn } from "@/lib/utils";

const steps = [
  { title: "Find a doctor", text: "Search by department, condition, city or fee, and read what other patients say." },
  { title: "Pick a slot", text: "Choose a lit slot from the doctor’s week. It is held for you while you pay." },
  { title: "Pay at once", text: "Pay by card or mobile banking to confirm your booking." },
  { title: "Get your consultation", text: "Meet online or at the clinic, then find your prescription in your account." },
];

/** The four steps, laid out along a Day Strip. The step where you pick a slot is the lit one. */
export function HowItWorks() {
  return (
    <section className="border-y bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">How CareSync works</h2>
        <ol className="mt-8 grid gap-x-1.5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text }, index) => (
            <li key={title}>
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-9 items-center rounded-[3px] px-3 text-sm font-semibold",
                  index === 1 ? "bg-slot text-slot-foreground" : "bg-secondary text-secondary-foreground",
                )}
              >
                Step {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 max-w-xs pr-4 leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
