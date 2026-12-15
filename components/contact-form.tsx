"use client";

import { useState, type FormEvent } from "react";

/**
 * The inquiry form on /contact.
 *
 * It does not post anywhere. The site has no form handler and no mail
 * service — only Stripe — so the form composes the message and opens it
 * in the visitor's own mail app, the same way the Quick Skin Quiz on
 * /talk-with-six does. Nothing is sent until they press send there,
 * which the note under the button says plainly rather than leaving them
 * to guess.
 *
 * Their address is asked for and written into the body even though the
 * mail arrives from whatever account their mail app uses. The two are
 * often not the same, and the one they type is the one they want a
 * reply at.
 *
 * `subject` is passed in by the page from the query string, so a button
 * elsewhere on the site can send someone here with the subject already
 * chosen — which is what Tell Me When It's Ready does.
 */

const field =
  "mt-2 block w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-faint transition-colors focus:border-ink focus:bg-header focus:outline-none";

export function ContactForm({
  to,
  subject,
  className = "",
}: {
  to: string;
  subject: string;
  className?: string;
}) {
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [handedOff, setHandedOff] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const body = [
      message.trim(),
      "",
      `Reply to: ${from.trim() || "(not given)"}`,
    ].join("\n");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setHandedOff(true);
  }

  return (
    <form onSubmit={submit} className={className}>
      <label htmlFor="from" className="block text-sm font-medium text-ink">
        Your email
      </label>
      <input
        id="from"
        name="from"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        className={field}
      />

      <label
        htmlFor="message"
        className="mt-5 block text-sm font-medium text-ink"
      >
        Your message{" "}
        <span className="font-normal text-ink-soft">(optional)</span>
      </label>
      <textarea
        id="message"
        name="message"
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Anything you would like us to know."
        className={field}
      />

      <button
        type="submit"
        className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-[background-color,transform] hover:bg-accent motion-safe:active:scale-95"
      >
        Send It to Us <span aria-hidden="true">&rarr;</span>
      </button>

      {/* aria-live, so the handover is announced rather than only seen:
          the mail app opening in another window is not something a
          screen reader will report on its own. */}
      <p aria-live="polite" className="mt-4 text-sm text-ink-soft">
        {handedOff
          ? "Your mail app should have opened with this ready to go. It is not sent until you press send there."
          : "This opens your own mail app with the message ready. Nothing is sent until you press send there."}
      </p>
    </form>
  );
}
