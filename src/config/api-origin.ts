/** The Express server's address. Only server code and next.config.ts use it. */
export function getApiOrigin(): string {
  const origin = process.env.API_ORIGIN;
  if (origin) return origin.replace(/\/+$/, "");
  // Without this check, a deployment would build fine and then fail on every request.
  if (process.env.VERCEL) throw new Error("API_ORIGIN is missing. Add it in the Vercel project settings.");
  return "http://localhost:5000";
}
