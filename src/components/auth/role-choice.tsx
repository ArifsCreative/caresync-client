import { Stethoscope, UserRound } from "lucide-react";

const choices = [
  { value: "patient", title: "Patient", text: "Book visits and keep your records", Icon: UserRound },
  { value: "operator", title: "Doctor", text: "Open slots and see patients", Icon: Stethoscope },
];

export function RoleChoice({ error }: { error?: string }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">I am a</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-3">
        {choices.map(({ value, title, text, Icon }) => (
          <label
            key={value}
            className="cursor-pointer rounded-md border border-input bg-card p-3 has-checked:border-primary has-checked:bg-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input type="radio" name="role" value={value} defaultChecked={value === "patient"} className="sr-only" />
            <span className="flex items-center gap-2 font-semibold">
              <Icon className="size-4" /> {title}
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm font-medium text-destructive">{error}</p>}
    </fieldset>
  );
}
