"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, type ReactNode, useRef, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { type DoctorFilters as Filters, doctorsHref, readFilters, sortOptions } from "@/lib/doctor-search";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

interface DoctorFiltersProps {
  filters: Filters;
  departments: Option[];
  cities: Option[];
  /** The results, which dim while a new search loads. */
  children: ReactNode;
}

export function DoctorFilters({ filters, departments, cities, children }: DoctorFiltersProps) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();

  function apply() {
    if (!form.current) return;
    const values = Object.fromEntries(new FormData(form.current)) as Record<string, string>;
    startTransition(() => router.push(doctorsHref(readFilters(values)), { scroll: false }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    apply();
  }

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
      {/* The key resets the fields when the address changes, for example with the Back button. */}
      <form
        key={JSON.stringify(filters)}
        ref={form}
        action="/doctors"
        onSubmit={handleSubmit}
        role="search"
        aria-label="Doctors"
        className="grid grid-cols-2 content-start gap-4 lg:grid-cols-1"
      >
        <Field
          label="Search"
          name="q"
          type="search"
          maxLength={60}
          defaultValue={filters.q}
          placeholder="Name or condition"
          className="col-span-2 lg:col-span-1"
        />
        <SelectField
          label="Department"
          name="department"
          defaultValue={filters.department}
          onChange={apply}
          options={[{ value: "", label: "All departments" }, ...departments]}
        />
        <SelectField
          label="City"
          name="city"
          defaultValue={filters.city}
          onChange={apply}
          options={[{ value: "", label: "All cities" }, ...cities]}
        />
        <SelectField
          label="Visit type"
          name="mode"
          defaultValue={filters.mode}
          onChange={apply}
          options={[
            { value: "", label: "Any visit" },
            { value: "online", label: "Online" },
            { value: "in-person", label: "In person" },
          ]}
        />
        <SelectField label="Sort by" name="sort" defaultValue={filters.sort} onChange={apply} options={sortOptions} />
        <fieldset className="col-span-2 lg:col-span-1">
          <legend className="text-sm font-semibold">Consultation fee in taka</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-3 [&_label]:font-normal [&_label]:text-muted-foreground">
            <Field label="From" name="minFee" inputMode="numeric" maxLength={6} defaultValue={filters.minFee} />
            <Field label="To" name="maxFee" inputMode="numeric" maxLength={6} defaultValue={filters.maxFee} />
          </div>
        </fieldset>
        <Button type="submit" disabled={pending} className="h-11 col-span-2 lg:col-span-1">
          <Search aria-hidden="true" /> Search
        </Button>
      </form>
      <div aria-busy={pending} className={cn("min-w-0 transition-opacity", pending && "opacity-50")}>
        {children}
      </div>
    </div>
  );
}
