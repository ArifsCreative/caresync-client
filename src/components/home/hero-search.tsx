"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { doctorsHref } from "@/lib/doctor-search";

export function HeroSearch({ specialties, cities }: { specialties: string[]; cities: string[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    startTransition(() =>
      router.push(doctorsHref({ q: String(values.get("q") ?? ""), city: String(values.get("city") ?? "") })),
    );
  }

  return (
    <form
      action="/doctors"
      onSubmit={handleSubmit}
      role="search"
      aria-label="Specialists"
      className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-[minmax(0,1fr)_11rem_auto] sm:items-end"
    >
      <Field
        label="Specialty or condition"
        name="q"
        type="search"
        maxLength={60}
        list="specialties"
        autoComplete="off"
        placeholder="Cardiologist, back pain, acne"
      />
      <datalist id="specialties">
        {specialties.map((specialty) => (
          <option key={specialty} value={specialty} />
        ))}
      </datalist>
      <SelectField
        label="City"
        name="city"
        defaultValue=""
        options={[{ value: "", label: "Any city" }, ...cities.map((city) => ({ value: city, label: city }))]}
      />
      <Button type="submit" size="lg" disabled={pending} className="h-11">
        <Search aria-hidden="true" /> {pending ? "Searching" : "Find doctors"}
      </Button>
    </form>
  );
}
