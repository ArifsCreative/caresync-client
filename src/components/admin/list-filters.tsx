import { Search } from "lucide-react";
import Form from "next/form";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";

interface ListFiltersProps {
  action: string;
  q: string;
  placeholder: string;
  selects: { name: string; label: string; value: string; options: { value: string; label: string }[] }[];
}

/** A search box and filters that end up in the address, so a filtered list can be bookmarked. */
export function ListFilters({ action, q, placeholder, selects }: ListFiltersProps) {
  return (
    <Form action={action} className="mt-8 flex flex-wrap items-end gap-3">
      <Field
        // A new key empties the box when a link changes the search.
        key={q}
        type="search"
        name="q"
        label="Search"
        defaultValue={q}
        placeholder={placeholder}
        maxLength={80}
        className="min-w-0 grow basis-56 sm:max-w-sm"
      />
      {selects.map(({ name, label, value, options }) => (
        <SelectField
          key={`${name}-${value}`}
          name={name}
          label={label}
          defaultValue={value}
          options={[{ value: "", label: "All" }, ...options]}
          className="grow basis-32 sm:grow-0"
        />
      ))}
      <Button type="submit" size="lg" className="h-11 grow sm:grow-0">
        <Search aria-hidden="true" />
        Search
      </Button>
    </Form>
  );
}
