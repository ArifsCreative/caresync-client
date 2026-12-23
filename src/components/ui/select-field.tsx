"use client";

import { ChevronDown } from "lucide-react";
import { type ComponentProps, useId } from "react";
import { cn } from "@/lib/utils";

interface SelectFieldProps extends ComponentProps<"select"> {
  label: string;
  hideLabel?: boolean;
  options: { value: string; label: string }[];
}

export function SelectField({ label, hideLabel, options, className, ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-sm font-semibold"}>
        {label}
      </label>
      <div className={cn("relative", !hideLabel && "mt-1.5")}>
        <select
          id={id}
          className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-card pr-9 pl-3 text-base text-card-foreground"
          {...props}
        >
          {options.map(({ value, label: text }) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3 size-4" />
      </div>
    </div>
  );
}
