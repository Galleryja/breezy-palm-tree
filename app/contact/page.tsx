import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { CONTACT_EMAIL } from "@/data/policies";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Ask us anything about the whips, the rollers, an order, or what we are making next. A real person reads every message.",
};

/**
 * The subject the form arrives with.
 *
 * A link elsewhere on the site may choose it — Tell Me When It's Ready
 * sends people here with ?subject=Tell me when it's ready — and anything
 * else falls back to a plain inquiry. The value is read as text and put
 * into a mailto, never rendered as markup, and it is capped so a long
 * query string cannot make an unusable subject line.
 */
const DEFAULT_SUBJECT = "Inquiry from sixskincareproducts.com";

function subjectFrom(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const clean = (value ?? "").replace(/[\r\n]+/g, " ").trim();
  return clean ? clean.slice(0, 120) : DEFAULT_SUBJECT;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const subject = subjectFrom((await searchParams).subject);

  return (
    <div className="wrap py-16">
      <article className="measure">
        <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
          Six
        </p>
        <h1 className="mt-4 display text-4xl leading-tight text-ink">
          Contact Us
        </h1>
        <p className="font-marker mt-5 text-base leading-relaxed text-ink">
          A real person reads every message.
        </p>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">
          An order, an ingredient, a reaction, or something you wish we made.
          Write to us and we will write back.
        </p>

        {/* The subject is shown rather than hidden in the markup: a
            visitor sent here by a button should be able to see what
            they are about to send, and change it if it is not what they
            meant. It is a plain row, not a field, because the one case
            that needs editing is rare enough that a second input would
            cost every other visitor more than it saves. */}
        <dl className="mt-8 rounded-xl border border-line bg-header px-4 py-3">
          <dt className="label text-xs uppercase tracking-[0.18em] text-ink-faint">
            Subject
          </dt>
          <dd className="mt-1 text-base text-ink">{subject}</dd>
        </dl>

        <ContactForm to={CONTACT_EMAIL} subject={subject} className="mt-8" />

        <p className="mt-10 border-t border-line pt-6 text-sm text-ink-soft">
          Or write to us directly at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-ink underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
