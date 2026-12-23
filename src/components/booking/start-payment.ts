import { api } from "@/lib/api";

/** Opens the SSLCommerz page for a booking. The browser leaves the site, so nothing runs after this. */
export async function startPayment(appointmentId: string) {
  const { data } = await api<{ url: string }>("/payments/start", { method: "POST", body: { appointmentId } });
  window.location.assign(data.url);
}
