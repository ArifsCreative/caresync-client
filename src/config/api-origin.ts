/** The Express server's address. Only server code and next.config.ts use it. */
export function getApiOrigin(): string {
  const origin = process.env.API_ORIGIN?.trim().replace(/\/+$/, "");
  // Without this check, a deployment would build fine and then fail on every request.
  if (process.env.VERCEL && (!origin || /\/\/(localhost|127\.)/.test(origin))) {
    throw new Error("API_ORIGIN must be the live address of the CareSync server. Set it in the Vercel project settings.");
  }
  return origin || "http://localhost:5000";
}
