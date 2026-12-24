import { Download } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

interface InvoiceButtonProps extends ComponentProps<typeof Button> {
  appointmentId: string;
}

/** Downloads the invoice of a paid visit as a PDF file. */
export function InvoiceButton({ appointmentId, children = "Download invoice (PDF)", "aria-label": label, ...props }: InvoiceButtonProps) {
  return (
    <Button asChild {...props}>
      <a href={`/api/appointments/${appointmentId}/invoice`} aria-label={label} download>
        <Download aria-hidden="true" /> {children}
      </a>
    </Button>
  );
}
