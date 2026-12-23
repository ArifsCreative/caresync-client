import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import type { VisitMode } from "@/lib/doctors";
import { modeLabels } from "@/lib/format";

export interface SlotValues {
  date: string;
  start: string;
  end: string;
  fee: number;
  mode: VisitMode;
}

/** The same five fields for adding and for editing a slot. */
export function SlotFields({
  values,
  today,
  errors,
}: {
  values: SlotValues;
  today: string;
  errors: Record<string, string>;
}) {
  return (
    <>
      <Field label="Date" name="date" type="date" required min={today} defaultValue={values.date} error={errors.date} />
      <div className="grid grid-cols-2 gap-4">
        <Field
          label="Start"
          name="start"
          type="time"
          required
          min="09:00"
          max="21:00"
          step={300}
          defaultValue={values.start}
          error={errors.start}
        />
        <Field
          label="End"
          name="end"
          type="time"
          required
          min="09:00"
          max="21:00"
          step={300}
          defaultValue={values.end}
          error={errors.end}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field
          label="Fee in taka"
          name="fee"
          type="number"
          required
          min={10}
          max={500000}
          defaultValue={values.fee}
          error={errors.fee}
        />
        <SelectField
          label="Visit type"
          name="mode"
          defaultValue={values.mode}
          error={errors.mode}
          options={Object.entries(modeLabels).map(([value, label]) => ({ value, label }))}
        />
      </div>
    </>
  );
}
