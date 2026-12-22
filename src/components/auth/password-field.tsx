"use client";

import { Check, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { cn } from "@/lib/utils";

const rules = [
  { label: "6 or more characters", test: (value: string) => value.length >= 6 },
  { label: "An uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
  { label: "A lowercase letter", test: (value: string) => /[a-z]/.test(value) },
];

interface PasswordFieldProps {
  autoComplete: "current-password" | "new-password";
  error?: string;
  /** Shows the password rules and ticks them off while typing. */
  showRules?: boolean;
}

export function PasswordField({ autoComplete, error, showRules = false }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState("");

  return (
    <Field
      label="Password"
      name="password"
      type={visible ? "text" : "password"}
      autoComplete={autoComplete}
      required
      maxLength={128}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      error={error}
      action={
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <EyeOff /> : <Eye />}
        </Button>
      }
      hint={
        showRules && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {rules.map(({ label, test }) => {
              const met = test(value);
              return (
                <li key={label} className={cn("flex items-center gap-1.5", met && "text-primary")}>
                  {met ? <Check className="size-3.5" /> : <span className="mx-1 size-1.5 rounded-full bg-input" />}
                  {label}
                  <span className="sr-only">{met ? "done" : "still needed"}</span>
                </li>
              );
            })}
          </ul>
        )
      }
    />
  );
}
