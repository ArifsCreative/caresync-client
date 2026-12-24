import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperPage } from "@/components/visits/paper-page";
import { RecordView } from "@/components/visits/record-view";
import { formatMoment } from "@/lib/format";
import { getOwnVisit } from "@/lib/own-visit";

export const metadata: Metadata = { title: "Prescription" };

export default async function PrescriptionPage({
  params,
}: PageProps<"/dashboard/patient/appointments/[id]/prescription">) {
  const visit = await getOwnVisit((await params).id, "/prescription");
  if (!visit.record) notFound();
  return (
    <PaperPage title="Prescription" visit={visit}>
      <RecordView record={visit.record} />
      <p className="mt-8 text-sm">
        Issued by {visit.doctor.name} on {formatMoment(visit.record.issuedAt)}
      </p>
    </PaperPage>
  );
}
