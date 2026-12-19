import type { Metadata } from "next";
import { SprayMist, SprayWave } from "@/components/sea-spray";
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

const SECTIONS = [
  { id: "in-the-works", label: "On the Horizon" },
  { id: "have-your-say", label: "Skin Quiz" },
  { id: "questions", label: "FAQ" },
  { id: "start-here", label: "Start Here" },
];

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

/**
 * On the Horizon and Skin Quiz.
 *
 * Frosted glass over the sea spray: the client's wave runs behind
 * these two cards (components/sea-spray.tsx).
 *
 * backdrop-brightness-125 stays. The wave has dark water under the
 * barrel, and without the lift the cards go grey wherever they cross
 * it. With it they stay white, and the site's own text colours carry
 * them: the normal grey/ink hierarchy, no forcing everything to the
 * darkest ink.
 *
 * bg-white/84, up from /68. The painted spray this replaced bottomed
 * out at 6.0:1 against ink-soft, which was already under the 7:1 the
 * site holds to; the wave is darker again, so the cards were firmed
 * until it cleared. Measured on the rendered page at 390 and 1280,
 * over every glyph on both cards, at ten moments spanning the whole
 * video loop: the worst is 7.17:1 at 1280 and 7.27:1 at 390, both
 * ink-soft. Firming the cards rather than thickening the veil is what
 * keeps the wave visible around them.
 *
 * ink-faint would still fail, and nothing on these cards uses it. The
 * override below keeps it that way: faint text put on a card renders
 * as ink-soft rather than failing quietly.
 */
const CARD =
  "flex scroll-mt-28 flex-col rounded-2xl border border-white/60 bg-white/84 p-6 shadow-xl shadow-[#2a6076]/10 backdrop-blur-xl backdrop-brightness-125 sm:p-8 [--color-ink-faint:var(--color-ink-soft)]";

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

export default function TalkWithSixPage() {
  /* The page container is full width and no longer carries .wrap: the
     spray has to reach both edges, so the cap moves inward, onto the
     header and onto the content sitting in the spray. Nothing here uses
     100vw, which would reach under a vertical scrollbar and put a
     horizontal one on the page. */
  return (
    <article className="pt-16">
      <div className="wrap">
        {/* Text left, the maker's note right, from lg. The note is the
            page's one long run of Permanent Marker: it is meant to read
            as something written by a person, which is the whole promise
            of the page. Everything else keeps Manrope and Inter. */}
        <header className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="measure">
            <p className="label text-xs uppercase tracking-[0.22em] text-ink-faint">
              Six
            </p>
            <h1 className="mt-4 display text-4xl leading-tight text-ink">
              Talk with Six
            </h1>
            {/* The strapline that sat here is gone; the felt-tip hand it
                was set in moves onto the paragraph below, which now opens
                the page. Two paragraphs rather than one: the first is
                what we are, the second is why Six exists. Run together
                they make a block long enough that the eye loses its
                place, and the chips below still say what is on the page.

                Set bold in the body face rather than in the felt-tip
                hand. Inter is loaded as a variable font with its whole
                weight axis, so 700 here is a real weight and not a
                synthesised one. The story under it stays at the regular
                weight in the softer ink, which is what gives this line
                the lead. */}
            <p className="mt-5 text-base font-bold leading-relaxed text-ink">
              Everything we make is made in small batches in Cave Creek,
              Arizona. We have flexibility and a welcoming ear.
            </p>

            <nav
              aria-label="On this page"
              className="mt-8 flex flex-wrap gap-2"
            >
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-header px-4 label text-xs uppercase tracking-[0.14em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </div>

          {/* The whole bubble is the link, not a word inside it: the
              quote is the invitation, so the invitation is what you
              press. It jumps to the Skin Quiz, which carries
              scroll-mt-28 so the sticky header does not land on its
              heading. The border and the dash darken on hover and on
              focus so the card reads as pressable, and the aria-label
              names the destination, which the quote alone does not. */}
          <a
            href="#have-your-say"
            aria-label="Tell us what your skin needs — take the skin quiz"
            className="group block rounded-2xl border border-line bg-header p-8 transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-10"
          >
            <figure>
              <blockquote className="font-marker text-2xl leading-relaxed text-ink">
                Tell us what your skin needs, and what you&apos;d change!
              </blockquote>
              <figcaption className="font-marker mt-6 text-lg text-accent transition-colors group-hover:text-ink">
                &mdash; SIX
              </figcaption>
            </figure>
          </a>
        </header>
      </div>

      {/* Everything from here to the foot of the page sits in sea
          spray, edge to edge (components/sea-spray.tsx). Two layers:

            SprayMist  absolute inset-0 inside this relative, full-width
                       block, so it spans the viewport across and runs
                       from the top of this block to the bottom of the
                       page: the mist the wave throws, lightening toward
                       the footer.
            SprayWave  inside the card row's own full-width wrapper, so
                       it is sized to that row on every screen: the
                       client's wave on a loop, fading in from the
                       paper above and out into the mist below.

          The wave was a painted picture before this, water drawn in
          CSS before that, and a surf photograph before that.
          public/talk/surf-1000.jpg and surf-1600.jpg are still not
          referenced by anything.

          The cap comes back inside each, so the spray is full width
          while the reading column is not.

          pb-24 and -mb-24 are a pair, and they are what carries the
          mist the last stretch to the footer. The footer is a global
          component with mt-24 on it, which left 96px of bare paper
          between the end of the backdrop and the footer's rule. The
          padding grows the backdrop by exactly that 96px and the
          negative margin takes the same 96px back off the page's
          height, so the footer does not move and the mist runs to meet
          it. If the footer's top margin ever changes, these two change
          with it. */}
      <div className="relative mt-6 -mb-24 overflow-hidden pb-24">
        <SprayMist />
        {/* The wave sits behind the card row alone, full width, so it
            is sized to the row on every screen. */}
        <div className="relative">
          <SprayWave />
          <div className="wrap relative">
            {/* On the Horizon and Skin Quiz, side by side from lg
                and stacked below it. Both stretch to the taller one, so
                they always match. The padding is vertical only now: the
                horizontal inset is .wrap's. */}
            <div className="grid gap-5 py-4 sm:gap-8 sm:py-6 lg:grid-cols-2 lg:py-8">
              <section
                id="in-the-works"
                aria-labelledby="in-the-works-title"
                className={CARD}
              >
                <h2
                  id="in-the-works-title"
                  className="display text-3xl leading-tight text-ink"
                >
                  On the Horizon
                </h2>
                <div className="mt-6 flex items-center gap-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CLEAN.image}
                    alt="A jar of Six whipped tallow"
                    loading="lazy"
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <p className="label text-xs uppercase tracking-[0.22em] text-ink">
                      Coming soon
                    </p>
                    <h3 className="mt-1.5 display text-2xl text-ink">
                      {CLEAN.name}
                    </h3>
                    <p className="mt-0.5 display-soft text-base text-ink-soft">
                      {CLEAN.tagline}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-base leading-relaxed text-ink-soft">
                  {CLEAN.blurb}
                </p>
                <p className="mt-4 text-sm text-ink-soft">
                  <span className="font-medium text-ink">In the making:</span>{" "}
                  pouring and testing.
                </p>
                <div className="mt-auto pt-6">
                  {/* Goes to /contact rather than straight into a
                      mailto. A mailto drops the visitor into their own
                      mail app with an empty window and no idea what we
                      wanted; the page asks for an address, shows the
                      subject it is about to send, and lets them add a
                      line first. The subject rides along in the query
                      string. */}
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `Tell me when ${CLEAN.name} is ready`,
                    )}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-ink px-7 py-3.5 label text-sm text-paper transition-colors hover:bg-accent"
                  >
                    Tell Me When It&apos;s Ready
                  </Link>
                </div>
              </section>

              <section
                id="have-your-say"
                aria-labelledby="have-your-say-title"
                className={CARD}
              >
                <h2
                  id="have-your-say-title"
                  className="display text-3xl leading-tight text-ink"
                >
                  Skin Quiz
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  Three quick questions. Skip any you like. Your answers come
                  straight to us.
                </p>
                <TalkQuestions
                  email={CONTACT_EMAIL}
                  className="mt-4 flex flex-1 flex-col"
                />
              </section>
            </div>
          </div>
        </div>

        <div className="wrap relative">
          <Section id="questions" title="FAQ" size="compact">
            {/* Each question is its own tab: a white box with a round +
              that fills dark and turns to a − when the answer is open.
              They share name="faq", so opening one closes whichever was
              open; a browser without that support simply lets several
              stay open, which does no harm.

              Two columns from md, which halves the height of eight
              rows. The questions are set in the felt-tip hand, which
              suits a short phrase; the answers stay in the body face,
              because a marker script loses its counters at this size
              and these are lines people actually have to read.

              The list comes off .measure to do it: the reading
              measure is one column wide by definition, and the answers
              are short enough that half the page is still a comfortable
              line. items-start stops an open answer stretching the row
              its neighbour sits in. */}
            <div className="mt-6 grid gap-2 md:grid-cols-2 md:items-start md:gap-x-4">
              {QUESTIONS.map((item) => (
                <details
                  key={item.q}
                  name="faq"
                  className="group rounded-xl border border-line bg-header transition-colors hover:border-ink-faint open:border-ink-faint"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                    <h3 className="font-marker text-[15px] leading-snug text-ink">
                      {item.q}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors group-open:border-ink group-open:bg-ink group-open:text-paper"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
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
                  <p className="px-4 pb-4 text-sm leading-relaxed text-ink-soft">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
            {/* Client-written close, signed in the same felt-tip hand as
              the note at the top of the page. */}
            {/* The FAQ sign-off sits on the same frosted surface as the
              cards above, so it reads clearly wherever the mist is
              darkest. Measured on that surface: ink 15.7:1, accent
              6.5:1, both clear of AA's 4.5 without changing either
              colour. */}
            <div className="measure mt-5 rounded-2xl border border-white/60 bg-white/68 px-5 py-4 backdrop-blur-xl">
              {/* The felt-tip hand, so the note and the signature under
                  it read as one thing written by a person. In full ink,
                  not ink-soft: Permanent Marker has a single weight, so
                  colour is the only emphasis it has, and the softer ink
                  left it looking faded against the signature. */}
              <p className="font-marker text-sm leading-relaxed text-ink">
                Questions we didn&apos;t answer? Write to us at <Email />. We
                like getting mail.
              </p>
              <p className="font-marker mt-3 text-sm text-accent">
                &mdash; SIX
              </p>
            </div>
          </Section>

          {/* The story, between the FAQ and Start Here.
              Headed by the mark itself: the wordmark is frozen vector
              artwork traced from CloisterBlack.ttf, so this is the real
              Cloister Black and cannot fall back to another face. Its
              own aria-label gives the heading its accessible name, so a
              screen reader reads this as a heading called Six.

              On a frosted surface, like the FAQ sign-off just above
              it: this is the longest read on the page, so it gets the
              steadiest ground under it. Measured there, ink-soft runs
              8.4:1. */}
          <section
            aria-labelledby="six-story-title"
            className="measure mt-14 rounded-2xl border border-white/60 bg-white/68 px-6 py-7 backdrop-blur-xl sm:px-8 sm:py-9"
          >
            <h2 id="six-story-title">
              <Wordmark className="mark-bold h-10 w-auto text-ink" />
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              I grew up in the PNW. Then moved to Hawaii. I found my skin
              preferred natural hydration. We moved to Cave Creek, AZ with our
              six children. We wanted that ease back: something we could use
              every day that left skin hydrated rather than coated and filled
              with additives just piling up. We, like you, care about what goes
              on our bodies! So, we made our whip &mdash; and use it daily.
            </p>
          </section>

          {/* Every line of the card goes up one step with the
              heading: the number from xs to sm, the title from sm to
              lg, the sentence under it from xs to sm. Raising the
              heading alone would have left three cards of fine print
              under a large title. The padding follows, p-5 to p-6, so
              the type does not end up crowding the border. */}
          <Section id="start-here" title="New Here? Start Here" size="mid">
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {START_HERE.map((card, n) => (
                <li key={card.href}>
                  <Link
                    href={card.href}
                    className="flex h-full flex-col rounded-xl border border-line bg-paper-deep p-6 transition-colors hover:border-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="label text-sm tabular-nums text-accent"
                    >
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-4 text-lg font-medium leading-snug text-ink">
                      {card.title} &rarr;
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {card.body}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </article>
  );
}

function Section({
  id,
  title,
  size = "full",
  children,
}: {
  id: string;
  title: string;
  /**
   * How loud the heading is.
   *
   * "full" is the page's own h1 size. "compact" is for a section that
   * is a list rather than a statement: the FAQ is eight rows and a
   * sign-off, and at the full 4xl its heading competed with the h1 and
   * made the list below it look longer than it is.
   *
   * "mid" sits between the two. New Here? Start Here was compact and
   * is now a step up at the client's direction: it is the last thing
   * on the page and the one that sends a first-time reader onward, so
   * it earns more than a list heading without matching the h1.
   */
  size?: "full" | "mid" | "compact";
  children: ReactNode;
}) {
  const sizeClass =
    size === "compact" ? "text-xl" : size === "mid" ? "text-3xl" : "text-4xl";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
      <div className="measure">
        <h2
          id={`${id}-title`}
          className={`rule mt-10 pt-7 display leading-tight text-ink ${sizeClass}`}
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
