/** Temporary. Each page drops this when its own phase is built. */
export function UnderConstruction() {
  return (
    <p className="mt-10 flex w-fit items-center gap-3 rounded-md border bg-card px-4 py-3 text-sm">
      <span className="h-2 w-6 rounded-sm bg-slot" />
      We are still building this page.
    </p>
  );
}
