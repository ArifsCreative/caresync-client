import type { ReactNode } from "react";

interface PageIntroProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageIntro({ title, description, children }: PageIntroProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">{description}</p>
      {children}
    </section>
  );
}
