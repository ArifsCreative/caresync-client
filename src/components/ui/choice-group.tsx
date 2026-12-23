interface ChoiceGroupProps {
  legend: string;
  name: string;
  options: string[];
  chosen: string[];
  error?: string;
}

/** Checkboxes drawn as small blocks. The form reads them with FormData.getAll(name). */
export function ChoiceGroup({ legend, name, options, chosen, error }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="cursor-pointer rounded-md border border-input bg-card px-3 py-2 text-sm has-checked:border-primary has-checked:bg-primary has-checked:font-semibold has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input
              type="checkbox"
              name={name}
              value={option}
              defaultChecked={chosen.includes(option)}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm font-medium text-destructive">{error}</p>}
    </fieldset>
  );
}
