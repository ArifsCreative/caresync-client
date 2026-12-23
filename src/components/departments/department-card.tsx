import { Baby, Bone, Brain, HeartPulse, type LucideIcon, ScanFace, Stethoscope } from "lucide-react";
import Link from "next/link";
import { doctorsHref } from "@/lib/doctor-search";
import type { Department } from "@/lib/doctors";
import { plural } from "@/lib/format";

const icons: Record<string, LucideIcon> = {
  cardiology: HeartPulse,
  neurology: Brain,
  pediatrics: Baby,
  dermatology: ScanFace,
  orthopedics: Bone,
};

export function DepartmentCard({ department }: { department: Department }) {
  const Icon = icons[department.slug] ?? Stethoscope;
  return (
    <Link
      href={doctorsHref({ department: department.slug })}
      className="group flex h-full flex-col rounded-lg border bg-card p-5 text-card-foreground transition-colors hover:border-primary hover:bg-accent"
    >
      <span className="flex items-center gap-3">
        <Icon aria-hidden="true" className="size-6 shrink-0 text-primary" strokeWidth={1.75} />
        <h3 className="text-lg font-semibold">{department.name}</h3>
      </span>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{department.description}</p>
      <p className="mt-auto pt-4 text-sm font-semibold group-hover:underline">
        {plural(department.doctorCount, "doctor")}
      </p>
    </Link>
  );
}
