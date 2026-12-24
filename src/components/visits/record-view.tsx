import type { VisitRecord } from "@/lib/appointments";

/** A prescription with its notes, for the patient, the doctor's history and the printed page. */
export function RecordView({ record }: { record: VisitRecord }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground">Diagnosis</h3>
        <p className="mt-1 font-medium wrap-anywhere">{record.diagnosis}</p>
      </div>
      {record.medicines.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground">Medicines</h3>
          <ol className="mt-1 divide-y border-y">
            {record.medicines.map((medicine, index) => (
              <li key={index} className="grid gap-x-4 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto]">
                <span className="font-medium wrap-anywhere">{medicine.name}</span>
                <span className="tabular-nums">
                  {medicine.dose}, {medicine.duration}
                </span>
                {medicine.instruction && (
                  <span className="text-sm text-muted-foreground wrap-anywhere">{medicine.instruction}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
      {[
        ["Advice", record.advice],
        ["Consultation notes", record.notes],
      ].map(
        ([title, text]) =>
          text && (
            <div key={title}>
              <h3 className="text-sm font-semibold text-muted-foreground">{title}</h3>
              <p className="mt-1 leading-relaxed whitespace-pre-line wrap-anywhere">{text}</p>
            </div>
          ),
      )}
    </div>
  );
}
