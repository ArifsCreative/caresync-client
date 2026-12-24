"use client";

import { RotateCcw, SendHorizontal } from "lucide-react";
import Link from "next/link";
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/text-area-field";
import { ApiError, api } from "@/lib/api";
import { type AssistantReply, type ChatEntry, MAX_MESSAGE_LENGTH, toMessages } from "@/lib/assistant";
import { Answer } from "./answer";

const examples = [
  "I get a tight feeling in my chest when I climb stairs",
  "My 4-year-old has had a fever for two days",
  "My knee hurts when I walk down steps",
  "আমার তিন দিন ধরে মাথা ব্যথা",
];

export function Chat({ loggedIn, today }: { loggedIn: boolean; today: string }) {
  // Kept only in this page's memory, so a reload clears the conversation.
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const lastQuestion = useRef<HTMLLIElement>(null);

  useEffect(() => {
    lastQuestion.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [entries.length]);

  async function send(question: string) {
    const trimmed = question.trim();
    if (pending || trimmed.length < 2) return;
    const asked: ChatEntry[] = [...entries, { role: "user", text: trimmed }];
    setEntries(asked);
    setText("");
    setError(null);
    setPending(true);
    try {
      const { data } = await api<AssistantReply>("/assistant", {
        method: "POST",
        body: { messages: toMessages(asked) },
      });
      setEntries([...asked, { role: "assistant", text: data.reply, answer: data }]);
    } catch (problem) {
      if (!(problem instanceof ApiError)) throw problem;
      // Gives the words back, so nothing has to be typed again.
      setEntries(entries);
      setText(trimmed);
      setError(problem);
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(text);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter also picks a word in Bangla keyboards, which must not send the message.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    void send(text);
  }

  const lastQuestionIndex = entries.findLastIndex(({ role }) => role === "user");

  return (
    <div>
      <ol role="log" aria-label="Conversation" className="space-y-6">
        {entries.map((entry, index) =>
          entry.role === "user" ? (
            <li
              key={index}
              ref={index === lastQuestionIndex ? lastQuestion : undefined}
              className="ml-auto w-fit max-w-[85%] scroll-mt-24 rounded-lg rounded-br-none bg-secondary px-4 py-3 break-words whitespace-pre-line text-secondary-foreground"
            >
              <span className="sr-only">You: </span>
              {entry.text}
            </li>
          ) : (
            <li key={index} className="break-words">
              <span className="sr-only">Assistant: </span>
              <Answer answer={entry.answer} today={today} />
            </li>
          ),
        )}
        {pending && <li className="text-muted-foreground motion-safe:animate-pulse">Reading what you wrote…</li>}
      </ol>

      {entries.length === 0 && (
        <div>
          <h2 className="text-xl font-semibold">What is bothering you?</h2>
          <p className="mt-1 text-muted-foreground">Write in English or Bangla, or start with an example.</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {examples.map((example) => (
              <li key={example}>
                <button
                  type="button"
                  disabled={!loggedIn}
                  onClick={() => setText(example)}
                  className="rounded-md border border-input bg-card px-3 py-2 text-left text-sm transition-colors enabled:hover:bg-accent disabled:text-muted-foreground"
                >
                  {example}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {loggedIn ? (
        <form onSubmit={handleSubmit} className="mt-8 border-t pt-6">
          {error && (
            <div className="mb-4 space-y-2">
              <FormMessage>{error.message}</FormMessage>
              <p className="text-sm">
                {error.status === 401 ? (
                  <Link href="/login?next=%2Fassistant" className="font-semibold text-primary underline underline-offset-4">
                    Log in again
                  </Link>
                ) : (
                  <>
                    You can also{" "}
                    <Link href="/doctors" className="font-semibold text-primary underline underline-offset-4">
                      choose a doctor yourself
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>
          )}
          <TextAreaField
            label="Your symptoms"
            placeholder="What do you feel, where, and since when?"
            hint="Leave out names, phone numbers and addresses."
            rows={3}
            maxLength={MAX_MESSAGE_LENGTH}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={handleKeyDown}
            error={error?.fields.messages}
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <Button type="submit" size="lg" disabled={pending || text.trim().length < 2}>
              <SendHorizontal aria-hidden="true" />
              Ask the assistant
            </Button>
            {entries.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="lg"
                disabled={pending}
                onClick={() => {
                  setEntries([]);
                  setError(null);
                }}
              >
                <RotateCcw aria-hidden="true" />
                Start again
              </Button>
            )}
          </div>
        </form>
      ) : (
        <div className="mt-8 border-t pt-6">
          <p className="max-w-prose">Log in to ask the assistant. An account is free and keeps the service fair for everyone.</p>
          <Button asChild size="lg" className="mt-4">
            <Link href="/login?next=%2Fassistant">Log in to ask</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
