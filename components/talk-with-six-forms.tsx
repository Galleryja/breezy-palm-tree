"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

/**
 * The Quick Skin Quiz form on /talk-with-six.
 *
 * One question at a time in a small card: tap an answer and the next
 * question slides in, with a bar along the top that fills as you go.
 * Skip and Back are always there, so nothing is forced.
 *
 * It does not post anywhere. The site has no form handler, so it builds
 * an email to the shop with the answers filled in and opens it in the
 * visitor's own mail app. Nothing is sent until they press send there,
 * which the note under the button says.
 */

function openEmail(to: string, subject: string, body: string) {
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

const SKIN = [
  "Dry or tight",
  "Sensitive",
  "Thinner or drier with age",
  "Rough, working hands",
  "Just staying soft",
];

const SCENT = [
  "Bright and fresh",
  "Warm and grounding",
  "Soft and floral",
  "Barely there",
];

/** The three questions, then the thank-you. */
const QUESTION_COUNT = 3;
const DONE = QUESTION_COUNT;

/** Long enough to see the tick land before the next question comes in. */
const ADVANCE_MS = 380;

const field =
  "mt-2 block w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-faint transition-colors focus:border-ink focus:bg-header focus:outline-none";

const textButton =
  "inline-flex min-h-11 items-center text-sm text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline";

function Tick({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * Answers as buttons rather than radios: a radio changes on every arrow
 * key press, which would jump a keyboard user to the next question
 * before they had chosen. Here Tab moves between answers and Enter or
 * Space picks one. aria-pressed tells a screen reader which is chosen.
 */
function Choices({
  labelledBy,
  options,
  value,
  onPick,
}: {
  labelledBy: string;
  options: string[];
  value: string;
  onPick: (option: string) => void;
}) {
  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      className="mt-5 flex flex-wrap gap-2"
    >
      {options.map((option, i) => {
        const on = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(option)}
            style={{ animationDelay: `${80 + i * 45}ms` }}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-[background-color,border-color,color,transform] duration-200 motion-safe:animate-chip-in motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${
              on
                ? "border-ink bg-ink text-paper"
                : "border-line bg-paper text-ink-soft hover:border-ink-faint hover:text-ink"
            }`}
          >
            {on ? <Tick className="h-4 w-4 motion-safe:animate-pop" /> : null}
            {option}
          </button>
        );
      })}
    </div>
  );
}

/** The form's own card, used when the page gives it no box of its own. */
const CARD =
  "mt-8 flex max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-header p-6 sm:p-8";

export function TalkQuestions({
  email,
  className = CARD,
}: {
  email: string;
  className?: string;
}) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"next" | "back">("next");
  const [skin, setSkin] = useState("");
  const [scent, setScent] = useState("");
  const [wish, setWish] = useState("");
  const [reply, setReply] = useState("");

  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  /* After a move, put focus on the new question, so keyboard and
     screen-reader users land on it. Never on first load: the page
     should not jump to the form by itself. */
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function go(to: number) {
    window.clearTimeout(timer.current);
    moved.current = true;
    setDirection(to > step ? "next" : "back");
    setStep(to);
  }

  function pick(set: (value: string) => void, value: string) {
    set(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => go(step + 1), ADVANCE_MS);
  }

  function send() {
    const lines = [
      `What my skin needs most: ${skin || "(skipped)"}`,
      `The scent I reach for: ${scent || "(skipped)"}`,
      "",
      "What I'm hoping for:",
      wish.trim() || "(skipped)",
    ];
    if (reply.trim()) lines.push("", `Reply to: ${reply.trim()}`);
    openEmail(email, "Talk with Six: my answers", lines.join("\n"));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send();
    go(DONE);
  }

  function startOver() {
    setSkin("");
    setScent("");
    setWish("");
    setReply("");
    go(0);
  }

  const headingId = "talk-step-title";
  const headingClass = "display text-xl leading-snug text-ink focus:outline-none";
  const progress = `${((step + 1) / (QUESTION_COUNT + 1)) * 100}%`;

  return (
    <form
      onSubmit={submit}
      className={className}
    >
      {/* min-h-11 holds the row at Back's height whether or not Back is
          showing, so the bar below never shifts between questions. */}
      <div className="flex min-h-11 items-center justify-between gap-4">
        <p className="label text-xs uppercase tracking-[0.22em] text-ink-soft">
          {step < DONE
            ? `Question ${step + 1} of ${QUESTION_COUNT}`
            : "All done"}
        </p>
        {step > 0 && step < DONE ? (
          <button type="button" onClick={() => go(step - 1)} className={textButton}>
            &larr; Back
          </button>
        ) : null}
      </div>
      <div aria-hidden="true" className="mt-2 h-1 overflow-hidden rounded-full bg-paper-deep">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: progress }}
        />
      </div>

      {/* Keyed by step, so each question mounts fresh and plays its
          entrance: from the right going forward, from the left going
          back. */}
      {/* flex-1 and the mt-auto on Skip: when the card is stretched to
          match On the Horizon beside it, Skip sits at the bottom of the
          card rather than floating in the middle. */}
      <div
        key={step}
        className={`mt-6 flex flex-1 flex-col ${
          direction === "next"
            ? "motion-safe:animate-step-next"
            : "motion-safe:animate-step-back"
        }`}
      >
        {step === 0 || step === 1 ? (
          <>
            <h3 id={headingId} ref={heading} tabIndex={-1} className={headingClass}>
              {step === 0
                ? "What does your skin need most?"
                : "What kind of scent do you reach for?"}
            </h3>
            <Choices
              labelledBy={headingId}
              options={step === 0 ? SKIN : SCENT}
              value={step === 0 ? skin : scent}
              onPick={(option) => pick(step === 0 ? setSkin : setScent, option)}
            />
            <div className="mt-auto flex justify-end pt-4">
              <button type="button" onClick={() => go(step + 1)} className={textButton}>
                Skip &rarr;
              </button>
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <h3 ref={heading} tabIndex={-1} className={headingClass}>
              <label htmlFor="wish">Tell us what you&apos;re hoping for!</label>
            </h3>
            <textarea
              id="wish"
              name="wish"
              rows={3}
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="A product, a scent, a size. Anything."
              className={`${field} mt-4`}
            />
            <label htmlFor="reply" className="mt-5 block text-sm font-medium text-ink">
              Your email{" "}
              <span className="font-normal text-ink-soft">
                (only if you&apos;d like a reply)
              </span>
            </label>
            <input
              id="reply"
              name="reply"
              type="email"
              autoComplete="email"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              className={field}
            />
            <button
              type="submit"
              className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-[background-color,transform] hover:bg-accent motion-safe:active:scale-95"
            >
              Send It to Us <span aria-hidden="true">&rarr;</span>
            </button>
            <p className="mt-3 text-sm text-ink-soft">
              Opens your email app with your answers filled in. Nothing is
              sent until you press send.
            </p>
          </>
        ) : null}

        {step === DONE ? (
          <div className="flex items-start gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper motion-safe:animate-pop">
              <Tick className="h-5 w-5" />
            </span>
            <div>
              <h3 ref={heading} tabIndex={-1} className={headingClass}>
                Thank you!
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Your email app should be open with your answers filled in.
                Nothing is sent until you press send there.
              </p>
              <div className="mt-2 flex flex-wrap gap-x-6">
                <button type="button" onClick={send} className={`${textButton} underline`}>
                  Didn&apos;t open? Try again
                </button>
                <button type="button" onClick={startOver} className={`${textButton} underline`}>
                  Start over
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
