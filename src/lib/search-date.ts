/** Reads a date from the page address. Null when it is missing or not a real date. */
export function readDate(value: string | string[] | undefined): string | null {
  if (typeof value !== "string" || !/^2\d{3}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) ? value : null;
}
