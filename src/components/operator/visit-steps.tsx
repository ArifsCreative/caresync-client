"use client";

import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { QueueVisitDetail } from "@/lib/appointments";
import { useSubmit } from "@/lib/use-submit";

interface Step {
  action: "arrived" | "missed" | "undo" | "start" | "complete";
  label: string;
  main?: boolean;
}

function listSteps({ status, attendance, canCheckIn, canMarkMissed }: QueueVisitDetail): Step[] {
  if (status === "in-progress") return [{ action: "complete", label: "Complete visit", main: true }];
  if (status !== "confirmed") return [];
  if (attendance === "arrived") {
    return [
      { action: "start", label: "Start visit", main: true },
      { action: "undo", label: "Undo check-in" },
    ];
  }
  if (attendance === "missed") return [{ action: "undo", label: "Undo missed" }];
  return [
    ...(canCheckIn ? [{ action: "arrived", label: "Mark as arrived", main: true } as const] : []),
    ...(canMarkMissed ? [{ action: "missed", label: "Mark as missed" } as const] : []),
  ];
}

/** The buttons for the next step of a visit: attendance first, then start, then complete. */
export function VisitSteps({ visit }: { visit: QueueVisitDetail }) {
  const { submit, pending, message } = useSubmit();
  const steps = listSteps(visit);

  if (steps.length === 0) {
    return visit.status === "confirmed" ? (
      <p className="text-muted-foreground">You can check this patient in on the day of the visit.</p>
    ) : null;
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {steps.map(({ action, label, main }) => (
          <Button
            key={action}
            size="lg"
            variant={main ? "default" : "outline"}
            disabled={pending}
            onClick={() =>
              void submit(() => api(`/operator/queue/${visit.id}`, { method: "PATCH", body: { action } }))
            }
          >
            {label}
          </Button>
        ))}
      </div>
      {message && <FormMessage>{message}</FormMessage>}
    </div>
  );
}
