import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BarTable } from "@/components/dashboard/bar-table";
import { Figures } from "@/components/dashboard/figures";
import { Rating } from "@/components/doctors/rating";
import { PageIntro } from "@/components/layout/page-intro";
import type { OperatorAnalytics } from "@/lib/admin";
import { formatFee, formatMonth, plural } from "@/lib/format";
import type { Application } from "@/lib/practice";
import { fetchFromApi, requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Analytics and earnings" };

export default async function AnalyticsPage() {
  await requireRole("operator");
  const { application } = await fetchFromApi<{ application: Application | null }>("/operator/application");
  if (application?.status !== "approved") redirect("/dashboard/operator");
  const { totals, months, feedback, reviews } = await fetchFromApi<OperatorAnalytics>("/analytics/operator");
  const mostStars = Math.max(...feedback.stars, 1);

  return (
    <PageIntro title="Analytics and earnings" description="Counted from your paid visits and your patients' reviews.">
      <Figures
        items={[
          { label: "Revenue", value: formatFee(totals.revenue), note: "All paid visits, including those ahead" },
          {
            label: "Appointments",
            value: String(totals.appointments),
            note: `${totals.online} online, ${totals.appointments - totals.online} in person`,
          },
          {
            label: "Completed",
            value: String(totals.completed),
            note: `${totals.upcoming} ahead, ${totals.missed} missed`,
          },
          {
            label: "Patient rating",
            value: feedback.count > 0 ? `${feedback.average.toFixed(1)} of 5` : "None yet",
            note: plural(feedback.count, "review"),
          },
        ]}
      />
      <div className="mt-12 grid items-start gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <BarTable
          caption="Visits and revenue by month"
          columns={["Month of the visit", "Visits", "Revenue"]}
          rows={months.map((row) => ({
            label: formatMonth(row.month),
            count: row.appointments,
            amount: formatFee(row.revenue),
            size: row.revenue,
          }))}
        />
        <section>
          <h2 className="text-xl font-semibold">Patient feedback</h2>
          {feedback.count > 0 ? (
            <>
              <dl className="mt-4 space-y-2">
                {feedback.stars
                  .map((count, index) => ({ star: index + 1, count }))
                  .reverse()
                  .map(({ star, count }) => (
                    <div key={star} className="grid grid-cols-[4rem_minmax(0,1fr)_2rem] items-center gap-3 text-sm">
                      <dt>{plural(star, "star")}</dt>
                      <dd className="order-last text-right tabular-nums">{count}</dd>
                      <div aria-hidden="true" className="h-2.5 border-l border-input">
                        {count > 0 && (
                          <div
                            className="h-full min-w-1 rounded-r-sm bg-primary"
                            style={{ width: `${(count / mostStars) * 100}%` }}
                          />
                        )}
                      </div>
                    </div>
                  ))}
              </dl>
              <h3 className="mt-8 text-lg font-semibold">Latest reviews</h3>
              <ul className="mt-2 divide-y">
                {reviews.map((review) => (
                  <li key={review.id} className="py-4">
                    <p className="flex items-center gap-3">
                      <Rating rating={review.rating} />
                      <span className="text-sm text-muted-foreground">{review.patient}</span>
                    </p>
                    <p className="mt-1 leading-relaxed wrap-anywhere">{review.comment}</p>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-2 text-muted-foreground">Patients can review you after a completed visit.</p>
          )}
        </section>
      </div>
    </PageIntro>
  );
}
