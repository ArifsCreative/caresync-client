export function FormMessage({ children }: { children: string }) {
  return (
    <p role="alert" className="rounded-md border border-destructive bg-destructive/8 px-3 py-2.5 text-sm font-medium">
      {children}
    </p>
  );
}
