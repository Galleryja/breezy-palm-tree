"use client";

import type { FormEvent } from "react";

/**
 * The Chime In to the Boardroom form on /next-batch.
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

/**
 * Radio buttons drawn as pills. The input stays in the page (sr-only,
 * not display:none), so Tab, the arrow keys and a screen reader all
 * treat each group as the radio group it is; the pill is its label.
 */
function Choice({
  legend,
  name,
  options,
}: {
  legend: string;
  name: string;
  options: string[];
}) {
  return (
    <fieldset>
      <legend className="font-medium text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-11 items-center rounded-full border border-line bg-header px-4 text-sm text-ink-soft transition-colors hover:border-ink-faint peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const field =
  "mt-2 block w-full rounded-xl border border-line bg-header px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none";

export function NextBatchQuestions({ email }: { email: string }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const lines = [
      `What my skin needs most: ${get("skin") || "(skipped)"}`,
      `The scent I reach for: ${get("scent") || "(skipped)"}`,
      "",
      "What I'm hoping for:",
      get("wish") || "(skipped)",
    ];
    const reply = get("reply");
    if (reply) lines.push("", `Reply to: ${reply}`);
    openEmail(email, "The Next Batch: my answers", lines.join("\n"));
  }

  return (
    <form
      onSubmit={submit}
      className="mt-10 space-y-8 rounded-2xl border border-line bg-paper-deep p-6 sm:p-10"
    >
      <Choice legend="What does your skin need most?" name="skin" options={SKIN} />
      <Choice legend="What kind of scent do you reach for?" name="scent" options={SCENT} />

      <div>
        <label htmlFor="wish" className="font-medium text-ink">
          Tell us what you&apos;re hoping for!
        </label>
        <textarea
          id="wish"
          name="wish"
          rows={4}
          placeholder="A product, a scent, a size. Anything."
          className={field}
        />
      </div>

      <div>
        <label htmlFor="reply" className="font-medium text-ink">
          Your email{" "}
          <span className="font-normal text-ink-faint">
            (only if you&apos;d like a reply)
          </span>
        </label>
        <input
          id="reply"
          name="reply"
          type="email"
          autoComplete="email"
          className={field}
        />
      </div>

      <div>
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-colors hover:bg-accent"
        >
          Send It to Us
        </button>
        <p className="mt-3 text-sm text-ink-faint">
          Opens your email app with your answers filled in. Nothing is sent
          until you press send.
        </p>
      </div>
    </form>
  );
}

