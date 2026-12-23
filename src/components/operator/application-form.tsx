"use client";

import { ShieldCheck } from "lucide-react";
import { type FormEvent, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { api, ApiError } from "@/lib/api";
import type { Clinic, Department } from "@/lib/doctors";
import { type Application, languages } from "@/lib/practice";
import { shrinkImage } from "@/lib/shrink-image";
import { useSubmit } from "@/lib/use-submit";

interface ApplicationFormProps {
  departments: Department[];
  clinics: Clinic[];
  /** What the doctor sent before, when an admin asked for changes. */
  previous: Application | null;
}

async function uploadLicence(file: File) {
  let image: Blob;
  try {
    image = await shrinkImage(file);
  } catch {
    throw new ApiError("We could not open this image. Choose a JPG, PNG or WebP file.", 0);
  }
  await api("/operator/licence", { method: "PUT", body: image });
}

export function ApplicationForm({ departments, clinics, previous }: ApplicationFormProps) {
  const { submit, pending, message, fields } = useSubmit();
  const [department, setDepartment] = useState(previous?.department.slug ?? "");
  const conditions = departments.find(({ slug }) => slug === department)?.conditions ?? [];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const licence = form.get("licence");
    form.delete("licence");

    await submit(async () => {
      if (licence instanceof File && licence.size > 0) await uploadLicence(licence);
      return api("/operator/application", {
        method: "POST",
        body: {
          ...Object.fromEntries(form),
          languages: form.getAll("languages"),
          conditions: form.getAll("conditions"),
        },
      });
    });
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <SelectField
          label="Department"
          name="department"
          required
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          error={fields.department}
          options={[
            { value: "", label: "Choose a department" },
            ...departments.map(({ slug, name }) => ({ value: slug, label: name })),
          ]}
        />
        <SelectField
          label="Clinic"
          name="clinic"
          required
          defaultValue={previous?.clinic.slug ?? ""}
          error={fields.clinic}
          options={[
            { value: "", label: "Choose a clinic" },
            ...clinics.map(({ slug, name, city }) => ({ value: slug, label: `${name}, ${city}` })),
          ]}
        />
        <Field
          label="Qualifications"
          name="qualifications"
          required
          maxLength={160}
          placeholder="MBBS, FCPS (Medicine)"
          defaultValue={previous?.qualifications}
          error={fields.qualifications}
        />
        <Field
          label="Registration number"
          name="registrationNumber"
          required
          maxLength={40}
          defaultValue={previous?.registrationNumber}
          error={fields.registrationNumber}
        />
        <Field
          label="Years of experience"
          name="experienceYears"
          type="number"
          min={0}
          max={70}
          required
          defaultValue={previous?.experienceYears}
          error={fields.experienceYears}
        />
        <Field
          label="Usual fee in taka"
          name="fee"
          type="number"
          min={10}
          max={500000}
          required
          defaultValue={previous?.fee}
          error={fields.fee}
        />
      </div>

      {conditions.length > 0 && (
        <ChoiceGroup
          key={department}
          legend="Conditions you treat"
          name="conditions"
          options={conditions}
          chosen={previous?.conditions ?? []}
          error={fields.conditions}
        />
      )}
      <ChoiceGroup
        legend="Languages you speak"
        name="languages"
        options={languages}
        chosen={previous?.languages ?? ["Bangla"]}
        error={fields.languages}
      />
      <TextAreaField
        label="About your work"
        name="bio"
        required
        minLength={60}
        maxLength={1200}
        defaultValue={previous?.bio}
        error={fields.bio}
        hint="Patients read this on your page. Say who you treat and what a visit is like."
      />
      <Field
        label={previous ? "New licence image (optional)" : "Licence image"}
        name="licence"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        required={!previous}
        className="[&_input]:cursor-pointer [&_input]:py-2 [&_input]:text-sm [&_input]:file:mr-3 [&_input]:file:font-semibold"
        hint={previous ? "Leave this empty to keep the image you sent before." : undefined}
      />
      <p className="flex gap-3 rounded-md border bg-card p-4 text-sm leading-relaxed">
        <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
        Only you and CareSync admins can open this image. This is a demo site, so use a sample picture and never a real
        licence.
      </p>

      {message && <FormMessage>{message}</FormMessage>}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending" : "Send for approval"}
      </Button>
    </form>
  );
}
