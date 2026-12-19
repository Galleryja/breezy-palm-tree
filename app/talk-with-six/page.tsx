import type { Metadata } from "next";
import { BenefitsBand } from "@/components/benefits-band";
import Link from "next/link";
import type { ReactNode } from "react";
import { TalkQuestions } from "@/components/talk-with-six-forms";
import { Wordmark } from "@/components/wordmark";
import { CONTACT_EMAIL } from "@/data/policies";

export const metadata: Metadata = {
  title: "Talk with Six",
  description:
    "Help decide what Six makes next: what is in the works, three quick questions about your skin, and the answers people ask us for most.",
};

/**
 * One address for the whole site now. This used to be the FAQ's own,
 * because CONTACT_EMAIL was hello@sixskincareproducts.com, which was
 * never created: everything sent there bounced. CONTACT_EMAIL is this
 * address now, so the alias stays only to keep the FAQ reading as the
 * client wrote it.
 */
const FAQ_EMAIL = CONTACT_EMAIL;

/**
 * The address stays in the body face even where the sentence around it
 * is set in the felt-tip hand. It is the one string on the page someone
 * may read character by character rather than click, and a marker face
 * makes that harder: its o and 0, its l and I, are far closer than
 * Inter's. font-sans is explicit because the paragraph that holds it
 * sets font-marker, which the link would otherwise inherit.
 */
function Email() {
  return (
    <a
      href={`mailto:${FAQ_EMAIL}`}
      className="font-sans text-ink underline underline-offset-4"
    >
      {FAQ_EMAIL}
    </a>
  );
}

/** Client-written, word for word. */
const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Isn't tallow gross?",
    a: "We get it. But tallow is one of the oldest skincare ingredients there is, used for generations before modern lotions came along. Ours is grass-fed beef tallow, rendered from high-quality suet and carefully purified until it's clean, smooth and nearly scentless. Then we whip it light with mango butter, jojoba and squalane. In the jar, it looks and feels like a soft, cloud-like cream. It also puts to use a part of the animal that would otherwise go to waste. Try it once. You'll understand.",
  },
  {
    q: "Something other than tallow?",
    a: "Yes, we're formulating a plant-based whip for those who are tallow averse.",
  },
  {
    q: "How do I use it?",
    a: "A little goes a long way. Scoop a small amount, warm it between your fingertips and press it gently into your skin. It works best on clean, slightly damp skin. Use it on your face, hands, elbows, heels, anywhere that feels dry. We use it at all hours and after every activity. Massage it in and let your skin soak it up.",
  },
  {
    q: "Will it clog my pores?",
    a: "Tallow is bio-compatible: a rich moisturizer packed with fatty acids similar to those found naturally in your skin, plus trace amounts of vitamins A, D, E and K. It melts in and works with your skin instead of sitting on top. Most people find it comfortable every day. If your skin is oily or breakout-prone, start with a small amount and see how it responds over a week or two.",
  },
  {
    q: "What if I don't like the scent?",
    a: (
      <>
        Scent is personal, and we get it. Each blend is soft by design.
        It&apos;s strongest in the jar and settles into a quiet, skin-close
        scent once it warms on you, so give it a day or two before you decide.
        If it&apos;s still not for you, try Clean, our whipped tallow made with
        no added scent at all. It&apos;s coming soon. And if you&apos;re still
        unsure, reach out at <Email />. We&apos;ll make it right.
      </>
    ),
  },
  {
    q: "Are essential oils safe?",
    a: "We take this seriously. Every oil we use is chosen for its gentle scent and its natural properties, inspired by fine perfumery and the nature we live in. We leave out oils commonly linked to skin irritation or sun sensitivity, and we keep our blends low: 1% or less in our whips and 1–2% in our rollers. You won't find synthetic fragrance in anything we make, so there are no phthalates and nothing we can't name on our label. As with any skincare, patch test before first use.",
  },
  {
    q: "Is it okay for sensitive skin?",
    a: "Yes. Our scented whips are made with sensitive skin in mind, with short, 100% natural ingredient lists. If your skin reacts to everything, try Clean when it arrives: whipped tallow with nothing added. As always, patch test before first use.",
  },
  {
    q: "What if it arrives warm or melted?",
    a: (
      <>
        Our whips are made with no harsh additives. Heat can soften them. First,
        move the jar somewhere cool and keep it upright with the lid on. A soft
        jar usually firms up within a few hours. Warmth changes the texture, not
        the quality. If it arrived fully melted, deflated or grainy, email us at{" "}
        <Email /> with your order number and a photo, and we&apos;ll replace it.
        To keep it at its best, store it with the lid on and out of direct sun.
      </>
    ),
  },
];

/**
 * On the Horizon: Clean, the balm with no added scent. It has no product
 * entry in data/products.ts yet, so its words live here, taken from the
 * FAQ above. The picture is the plain jar drawing, which names no scent.
 * When Clean goes on sale, delete this and the On the Horizon section.
 */
const CLEAN = {
  name: "Clean",
  tagline: "Whipped tallow, nothing added",
  blurb:
    "Our whipped tallow with no added scent at all, for skin that reacts to everything.",
  image: "/products/balanced-balm-1.png",
};

const START_HERE = [
  {
    href: "/about",
    title: "Why Tallow",
    body: "What it does for skin, and why the list stays short.",
  },
  {
    href: "/ingredients",
    title: "What's In It",
    body: "Every ingredient we use: what it is and what it does.",
  },
  {
    href: "/products",
    title: "The Range",
    body: "Every blend, as a whipped tallow or a roller.",
  },
];


/**
 * Where Clean is in the making, as three steps. "now" is the step under
 * way; steps before it read as done. Move it along as Clean progresses.
 */
const CLEAN_STEPS = ["Formulating", "Pouring & testing", "Ready for you"];
const CLEAN_NOW = 1;

/** The band under the wave. Duration ~ track width / 44, as BenefitsBand asks. */
const BAND = [
  "Small batches",
  "Cave Creek, Arizona",
  "Real people reply",
  "Skip any question",
  "We like getting mail",
  "Sinks in, never sits",
];

/**
 * The two cards over the wave.
 *
 * Frosted white at 78%, a step clearer than the 84% this page used
 * before, at the client's direction so more of the wave shows through.
 * backdrop-brightness-125 stays: it is what keeps the cards white where
 * the dark water under the barrel crosses them. ink-faint is mapped to
 * ink-soft on the cards, as before, so nothing faint lands on the glass.
 */
const GLASS =
  "rounded-3xl border border-white/70 bg-white/78 shadow-2xl shadow-ink/20 backdrop-blur-xl backdrop-brightness-125 [--color-ink-faint:var(--color-ink-soft)]";

export default function TalkWithSixPage() {
  return (
    <article>
      {/* The wave: hero and the two cards sit on the client's wave,
          edge to edge. public/talk/wave.mp4 is the clip followed by
          itself reversed, so the loop has no seam. A reader who has
          asked for less motion gets the poster as a still instead.

          The scrim is darkest at the top left, under the white
          headline, and eases off toward the cards, which carry their
          own frosted ground. */}
      <div className="relative overflow-hidden bg-[#2b3440]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <video
            src="/talk/wave.mp4"
            poster="/talk/wave-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/talk/wave-poster.jpg"
            alt=""
            decoding="async"
            className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,24,27,0.66)_0%,rgba(22,24,27,0.42)_38%,rgba(22,24,27,0.22)_70%,rgba(22,24,27,0.38)_100%)]" />
        </div>

        <div className="wrap relative">
          <header className="grid gap-10 pt-16 pb-12 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-14 lg:pt-24">
            <div className="text-white">
              <p className="font-marker text-lg text-accent-soft sm:text-xl">
                psst, we read everything
              </p>
              <h1 className="mt-3 display text-5xl leading-none sm:text-6xl lg:text-7xl">
                Talk with{" "}
                <span className="font-cloister font-normal tracking-normal">
                  Six
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#eef1f4]">
                We make everything fresh, in small batches. We also love to chat - feel free to make suggestions.
              </p>
              <nav
                aria-label="On this page"
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#have-your-say"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 label text-[15px] text-ink transition-colors hover:bg-accent-soft"
                >
                  Take the Skin Quiz <span aria-hidden="true">&rarr;</span>
                </a>
                <a
                  href="#questions"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/75 px-7 label text-[15px] text-white transition-colors hover:bg-white/10"
                >
                  Read the FAQ
                </a>
                <a
                  href="#in-the-works"
                  className="inline-flex min-h-12 items-center px-3 label text-[15px] text-white underline-offset-4 hover:underline"
                >
                  What&apos;s next &rarr;
                </a>
              </nav>
            </div>

            {/* The maker's note. The whole card is the link, to the
                quiz: the quote is the invitation. Frosted, flat and
                see-through at the client's direction, so the wave shows
                behind it; the type stays full ink. */}
            <a
              href="#have-your-say"
              aria-label="Tell us what your skin needs — take the skin quiz"
              className="group block max-w-sm rounded-3xl border border-white/60 bg-white/65 p-8 shadow-2xl shadow-ink/30 backdrop-blur-lg backdrop-brightness-125 transition-colors hover:bg-white/80 motion-safe:animate-note-float sm:p-9"
            >
              <figure>
                <blockquote className="font-marker text-2xl leading-snug text-ink sm:text-[28px]">
                  Tell us what your skin needs, and what you&apos;d change!
                </blockquote>
                <figcaption className="mt-5 font-cloister text-2xl text-ink">
                  &mdash; Six
                </figcaption>
              </figure>
            </a>
          </header>

          {/* On the Horizon and Skin Quiz, side by side from lg. */}
          <div className="grid gap-5 pb-20 sm:gap-6 lg:grid-cols-2 lg:pb-24">
            <section
              id="in-the-works"
              aria-labelledby="in-the-works-title"
              className={`flex scroll-mt-28 flex-col gap-6 p-7 sm:p-10 ${GLASS}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="in-the-works-title"
                  className="display text-3xl leading-tight text-ink sm:text-[34px]"
                >
                  On the Horizon
                </h2>
                <span className="rounded-full bg-ink px-3.5 py-2 label text-[11px] uppercase tracking-[0.16em] text-paper">
                  Coming soon
                </span>
              </div>
              <div className="flex items-center gap-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CLEAN.image}
                  alt="A jar of Six whipped tallow"
                  loading="lazy"
                  className="h-28 w-28 shrink-0 rounded-2xl bg-paper-deep object-cover sm:h-32 sm:w-32"
                />
                <div>
                  <h3 className="font-cloister text-5xl leading-none text-ink">
                    {CLEAN.name}
                  </h3>
                  <p className="mt-2 text-base text-ink-soft">{CLEAN.tagline}</p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-ink-soft sm:text-[17px]">
                {CLEAN.blurb}
              </p>
              <div className="rounded-2xl bg-paper/80 px-5 py-4">
                <p className="label text-[11px] uppercase tracking-[0.16em] text-ink-soft">
                  Where it&apos;s at
                </p>
                <ol className="mt-3 grid grid-cols-3 gap-2">
                  {CLEAN_STEPS.map((step, i) => (
                    <li key={step} className="flex flex-col gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 rounded-full ${
                          i < CLEAN_NOW
                            ? "bg-accent"
                            : i === CLEAN_NOW
                              ? "bg-[linear-gradient(90deg,var(--color-accent)_55%,var(--color-line)_55%)]"
                              : "bg-line"
                        }`}
                      />
                      <span
                        className={`text-sm leading-snug ${
                          i === CLEAN_NOW
                            ? "font-semibold text-accent"
                            : i < CLEAN_NOW
                              ? "font-semibold text-ink"
                              : "text-ink-soft"
                        }`}
                      >
                        {step}
                        {i === CLEAN_NOW ? (
                          <span className="sr-only"> (in progress)</span>
                        ) : i < CLEAN_NOW ? (
                          <span className="sr-only"> (done)</span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-auto">
                {/* To /contact rather than a bare mailto: the page asks
                    for an address and shows the subject it will send. */}
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Tell me when ${CLEAN.name} is ready`,
                  )}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 label text-[15px] text-paper transition-colors hover:bg-accent"
                >
                  Tell Me When It&apos;s Ready{" "}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </section>

            <section
              id="have-your-say"
              aria-labelledby="have-your-say-title"
              className={`flex scroll-mt-28 flex-col p-7 sm:p-10 ${GLASS}`}
            >
              <h2
                id="have-your-say-title"
                className="display text-3xl leading-tight text-ink sm:text-[34px]"
              >
                Skin Quiz
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Three quick questions. Skip any you like. Your answers come
                straight to us.
              </p>
              <TalkQuestions
                email={CONTACT_EMAIL}
                className="mt-5 flex flex-1 flex-col"
              />
            </section>
          </div>
        </div>
      </div>

      <BenefitsBand
        flush
        items={BAND}
        seconds={30}
        summary="Small batches, made in Cave Creek, Arizona. Real people reply, you can skip any question, and we like getting mail."
      />

      <div className="wrap">
        {/* FAQ. Each question opens on its own; they share name="faq",
            so opening one closes the last. Questions in the felt-tip
            hand, answers in the body face, which has to be read. */}
        <section
          id="questions"
          aria-labelledby="questions-title"
          className="scroll-mt-28 pt-20 sm:pt-28"
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-xs uppercase tracking-[0.18em] text-ink-faint">
                The things people ask us
              </p>
              <h2
                id="questions-title"
                className="mt-3 display text-5xl leading-none text-ink sm:text-6xl"
              >
                FAQ
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-ink-soft">
              Honest answers, short as we can make them. Tap any question to
              open it.
            </p>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-2 md:items-start md:gap-x-4">
            {QUESTIONS.map((item) => (
              <details
                key={item.q}
                name="faq"
                className="group rounded-2xl border border-line bg-header transition-colors hover:border-ink-faint open:border-accent"
              >
                <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-marker text-lg leading-snug text-ink sm:text-xl">
                    {item.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent transition-colors group-open:bg-ink group-open:text-paper"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    >
                      <path d="M5 12h14" />
                      <path
                        d="M12 5v14"
                        className="transition-opacity group-open:opacity-0"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="px-5 pb-5 text-base leading-relaxed text-ink-soft sm:px-6 sm:pb-6">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Write to us, and the story. */}
        <div className="grid gap-5 pt-10 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-6">
          <div className="flex flex-col gap-4 rounded-3xl bg-accent p-8 text-white sm:p-10">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <p className="font-marker text-2xl leading-snug sm:text-[28px]">
              Questions we didn&apos;t answer?
            </p>
            <p className="text-base leading-relaxed text-accent-soft">
              Write to us. We like getting mail.
            </p>
            {/* The address in the body face: someone may read it
                character by character rather than click it. */}
            <a
              href={`mailto:${FAQ_EMAIL}`}
              className="mt-auto inline-flex min-h-12 items-center self-start rounded-full bg-white px-4 py-2 font-sans text-[13px] font-semibold text-ink transition-colors [overflow-wrap:anywhere] hover:bg-accent-soft sm:px-5 sm:text-sm lg:px-4 lg:text-[13px]"
            >
              {FAQ_EMAIL}
            </a>
          </div>

          <section
            aria-labelledby="six-story-title"
            className="flex flex-col gap-6 rounded-3xl border border-line bg-header p-8 sm:p-11"
          >
            <h2
              id="six-story-title"
              className="label text-xs uppercase tracking-[0.18em] text-ink-faint"
            >
              Why we started Six
            </h2>
            <ul className="flex flex-wrap gap-2" aria-label="The short version">
              {["Grew up in the PNW", "Hawaii", "Cave Creek, AZ"].map(
                (place, i) => (
                  <li
                    key={place}
                    className="rounded-full bg-accent-soft px-3.5 py-2 text-sm font-semibold text-accent"
                  >
                    {i > 0 ? (
                      <span aria-hidden="true">&rarr; </span>
                    ) : null}
                    {place}
                  </li>
                ),
              )}
              <li className="rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-paper">
                + six children
              </li>
            </ul>
            <p className="display-soft text-lg leading-relaxed text-ink sm:text-[21px]">
              I grew up in the PNW. Then moved to Hawaii. I found my skin
              preferred natural hydration. We moved to Cave Creek, AZ with our
              six children. We wanted that ease back: something we could use
              every day that left skin hydrated rather than coated and filled
              with additives just piling up. We, like you, care about what goes
              on our bodies! So, we made our whip &mdash; and use it daily.
            </p>
            <p className="flex items-center gap-3 text-accent">
              <span aria-hidden="true" className="text-2xl">
                &mdash;
              </span>
              <Wordmark className="mark-bold h-9 w-auto" />
            </p>
          </section>
        </div>
      </div>

      {/* Start Here, on the deeper paper, run down to meet the footer.
          The footer carries mt-24; -mb-24 takes it back so there is no
          strip of bare paper between this band and the footer's rule. */}
      <section
        id="start-here"
        aria-labelledby="start-here-title"
        className="-mb-24 scroll-mt-28 border-t border-line bg-paper-deep"
      >
        <div className="wrap py-20 sm:py-28">
          <p className="font-marker text-lg text-accent sm:text-xl">new here?</p>
          <h2
            id="start-here-title"
            className="mt-2 display text-5xl leading-none text-ink sm:text-6xl"
          >
            Start Here
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {START_HERE.map((card, n) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="flex h-full flex-col gap-3 rounded-3xl bg-header p-7 transition-[transform,box-shadow] duration-200 hover:shadow-xl hover:shadow-ink/10 motion-safe:hover:-translate-y-1 sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="font-cloister text-4xl leading-none text-accent"
                  >
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-2xl leading-snug text-ink">
                    {card.title} &rarr;
                  </span>
                  <span className="text-[15px] leading-relaxed text-ink-soft">
                    {card.body}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
