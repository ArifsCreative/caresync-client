"use client";

import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export default function ErrorPage() {
  return (
    <PageIntro
      title="This page could not load"
      description="CareSync may be busy, or your connection dropped. Your data is safe."
    >
      <Button size="lg" className="mt-8" onClick={() => window.location.reload()}>
        Try again
      </Button>
    </PageIntro>
  );
}
