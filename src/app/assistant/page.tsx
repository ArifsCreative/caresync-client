import type { Metadata } from "next";
import { Chat } from "@/components/assistant/chat";
import { PageIntro } from "@/components/layout/page-intro";
import { dhakaToday } from "@/lib/format";
import { getSessionUser } from "@/lib/session";

const description =
  "Describe your symptoms and learn which department to visit. It does not replace advice from a doctor.";

export const metadata: Metadata = { title: "AI Health Assistant", description };

export default async function AssistantPage() {
  const user = await getSessionUser();
  return (
    <PageIntro title="AI Health Assistant" description={description}>
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <aside
          aria-label="Before you start"
          className="h-fit rounded-lg border bg-muted p-5 text-sm leading-relaxed lg:sticky lg:top-24 lg:order-last"
        >
          <h2 className="text-lg font-semibold">Before you start</h2>
          <ul className="mt-3 space-y-3">
            <li>
              <strong>This is not medical advice.</strong> The assistant is an AI and can be wrong. It suggests a
              department. Only a doctor can tell you what you have.
            </li>
            <li>
              <strong>
                In an emergency, call{" "}
                <a href="tel:999" className="underline underline-offset-4">
                  999
                </a>
                .
              </strong>{" "}
              Do not wait for an answer here.
            </li>
            <li>
              <strong>Keep it anonymous.</strong> Google&apos;s Gemini writes the answers, and Google may read and use
              what you send. CareSync does not save this conversation.
            </li>
            <li>
              <strong>For adults.</strong> You must be 18 or older. You can ask on behalf of a child.
            </li>
          </ul>
        </aside>
        <Chat loggedIn={user !== null} today={dhakaToday()} />
      </div>
    </PageIntro>
  );
}
