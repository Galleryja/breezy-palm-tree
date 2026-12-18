import type { Metadata } from "next";
import Link from "next/link";
import { WHY_TALLOW } from "@/data/products";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "What grass-fed tallow actually does for skin, what goes into every jar, and why the range stays small.",
};

/**
 * The approach page, built to the client's handoff checklist
 * (SIX_ABOUT_CHECKLIST.md) and the reference page shipped with it.
 *
 * Six bands: the claim over a full-bleed banner, a two-column intro, a
 * dark half-and-half Why Tallow, Why Botanicals over the ingredients
 * film, the saguaro, and the close.
 *
 * Two things this page does differently from the rest of the site, both
 * at the client's direction after being shown the measurements:
 *
 * - It carries its own palette. The checklist names #2B3440 / #5A6573 /
 *   #F5F7F9, which are a shade lighter and bluer than ink, ink-soft and
 *   paper. The tokens are declared on the article below rather than in
 *   globals.css, so nothing outside /about moves.
 * - #5A6573 on #F5F7F9 measures 5.52:1. That clears AA but not the 7:1
 *   the rest of the site holds to, and the site's own ink-soft is
 *   8.49:1. The client chose the checklist's value knowing this. Do not
 *   quietly raise it; raise it with them.
 *
 * The photographs this page used before (a jar on wet rock, the ocean
 * behind both "why" sections, a jar in sand) came off at the same
 * direction. They are recoverable from b1c1a15.
 */
export default function AboutPage() {
  return (
    <article
      /* The checklist's five colours, plus the four the reference uses
         inside the dark band, which the checklist does not name. */
      style={
        {
          "--ab-bg": "#F5F7F9",
          "--ab-card": "#ECEFF2",
          "--ab-ink": "#2B3440",
          "--ab-soft": "#5A6573",
          "--ab-line": "#DDE3E9",
          "--ab-on-dark": "#EEF1F4",
          "--ab-on-dark-soft": "#C7CFD8",
          "--ab-on-dark-label": "#A9B4C0",
          "--ab-dark-line": "#45505D",
        } as React.CSSProperties
      }
      className="bg-[var(--ab-bg)] text-[var(--ab-ink)]"
    >
      {/* ---- 1. The claim, and the banner under it ------------------
          The banner runs edge to edge: <main> carries no padding, so a
          figure at this level reaches the window on its own while the
          .wrap above it keeps the reading column. */}
      <section className="wrap pb-7 pt-8 lg:pb-9 lg:pt-12">
        <p className="label text-xs uppercase tracking-[0.14em] text-[var(--ab-soft)]">
          Our Approach
        </p>
        <h1 className="mt-3.5 max-w-[14ch] display text-[2.5rem] leading-[1.02] tracking-[-0.025em] text-[var(--ab-ink)] sm:text-6xl lg:text-[5.75rem]">
          Fewer ingredients. Each one chosen for what it does.
        </h1>
      </section>
      <figure className="m-0 bg-[var(--ab-card)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/banner.jpg"
          alt="Suede whipped tallow jar on a stone block, surrounded by the words: better ingredients, soaks in fast, barrier support, smoother texture, deep hydration, antioxidants and vitamins"
          width={1440}
          height={480}
          className="h-auto w-full"
        />
      </figure>

      {/* ---- 2. The intro, two columns from lg ---------------------- */}
      <section className="wrap grid gap-5 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:py-[7.5rem]">
        <p className="display text-2xl leading-[1.2] tracking-[-0.015em] text-[var(--ab-ink)] lg:text-[2.25rem]">
          Natural, everyday skincare, made to work.
        </p>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ab-soft)]">
          Most skincare leans on long lists of actives at amounts you never see.
          We go the other way: a few ingredients, in well-chosen amounts, made
          by hand in small batches in Cave Creek, Arizona.
        </p>
      </section>

      {/* ---- 3. Why tallow: the one dark band, split in half --------
          Full-bleed, and the picture fills its half rather than sitting
          in a card. Below lg the photograph takes the top and the
          argument runs under it. */}
      <section className="grid min-h-[40rem] bg-[var(--ab-ink)] text-[var(--ab-on-dark)] lg:grid-cols-2">
        <div className="relative h-[58vw] min-h-[17.5rem] overflow-hidden lg:h-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/about/whip-texture.jpg"
            alt="An open jar of whipped tallow."
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-[4.5rem] lg:py-[5.5rem]">
          <p className="label text-xs uppercase tracking-[0.14em] text-[var(--ab-on-dark-label)]">
            Why Tallow
          </p>
          <h2 className="mt-2.5 display text-[2.125rem] leading-[1.02] tracking-[-0.025em] text-[var(--ab-on-dark)] lg:text-[3.625rem]">
            An old ingredient, back for a reason.
          </h2>
          <dl className="mt-7 grid gap-5">
            {WHY_TALLOW.map((item, n) => (
              <div
                key={item.title}
                className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3.5 border-t border-[var(--ab-dark-line)] pt-4"
              >
                <dt className="label text-[0.9375rem] tabular-nums text-[var(--ab-on-dark-label)]">
                  {String(n + 1).padStart(2, "0")}
                </dt>
                <dd className="m-0">
                  <p className="display text-xl leading-snug tracking-[-0.02em] text-[var(--ab-on-dark)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--ab-on-dark-soft)]">
                    {item.body}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- 4. Why botanicals, over the ingredients film ----------- */}
      <section className="wrap py-16 lg:py-[7.5rem]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="label text-xs uppercase tracking-[0.14em] text-[var(--ab-soft)]">
              Why Botanicals?
            </p>
            <h2 className="mt-2.5 max-w-[14ch] display text-[2.125rem] leading-[1.02] tracking-[-0.025em] text-[var(--ab-ink)] lg:text-[3.625rem]">
              Plant-based ingredients where centuries of use meets science.
            </h2>
          </div>
          <p className="max-w-[34ch] text-[1.0625rem] leading-relaxed text-[var(--ab-soft)]">
            Every essential oil in our blends is certified organic. Never
            synthetic fragrance.
          </p>
        </div>
        {/* Decoration, so it carries no controls and no sound. The
            poster stands in until the file arrives, and on any browser
            that declines to autoplay it is what stays. */}
        <div className="overflow-hidden rounded-[1.375rem] bg-[var(--ab-card)]">
          <video
            src="/about/ingredients.mp4"
            poster="/about/ingredients-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Short video of the ingredients: tallow, mango butter, jojoba and olive"
            className="block aspect-video w-full object-cover"
          />
        </div>
      </section>

      {/* ---- 5. Cave Creek, full-bleed ------------------------------
          The type sits on the floor of the picture. The scrim is the
          checklist's 34%, measured rather than assumed: see the note in
          the commit. */}
      <section className="relative flex min-h-[min(90vh,51.25rem)] items-end overflow-hidden bg-[var(--ab-ink)] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/saguaro.jpg"
          alt="A saguaro cactus against a blue sky in Cave Creek, Arizona."
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[rgba(20,26,34,0.34)]"
        />
        {/* The checklist's 34% alone is for the picture; it is not
            enough for the type. White over the pale sky and the cirrus
            at the bottom left measured 2.06:1. This second scrim is
            weighted to the floor, where the words are, and fades out
            before the cactus tops, so the photograph keeps its light
            everywhere the type is not. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[82%] bg-[linear-gradient(to_top,rgba(16,21,28,0.8)_0%,rgba(16,21,28,0.6)_58%,rgba(16,21,28,0)_100%)]"
        />
        <div className="wrap relative z-10 w-full pb-10 lg:pb-[5.5rem]">
          <p className="label text-xs uppercase tracking-[0.14em] text-white">
            Cave Creek, Arizona
          </p>
          <h2 className="mt-3 max-w-[12ch] display text-[2.5rem] leading-[1.02] tracking-[-0.025em] text-white sm:text-6xl lg:text-[5.5rem]">
            Everyday proof.
          </h2>
          <p className="mt-4 max-w-[46ch] text-[1.1875rem] leading-relaxed text-white">
            Six Skincare Products is made in Cave Creek, Arizona, where the air
            is dry, the sun is strong and skin feels it. Every batch is small.
            Gentle enough for every day, and made to be reached for.
          </p>
        </div>
      </section>

      {/* ---- 6. The close. Centred, where the rest of the page sets
           left: it is the one place the page stops arguing and asks
           for something. */}
      <section className="wrap py-[4.5rem] text-center lg:py-[8.75rem]">
        <p className="label text-xs uppercase tracking-[0.14em] text-[var(--ab-soft)]">
          A Short List Is the Point
        </p>
        <h2 className="mx-auto mt-3.5 max-w-[14ch] display text-[2.5rem] leading-[1.02] tracking-[-0.025em] text-[var(--ab-ink)] sm:text-6xl lg:text-[5.5rem]">
          Your skin needs better, not more.
        </h2>
        <p className="mx-auto mt-5 max-w-[44ch] text-[1.1875rem] leading-relaxed text-[var(--ab-soft)]">
          Every ingredient we use earns its place.
        </p>

        {/* The outline link first and the solid one second, so the eye
            ends on the one that goes to the range. */}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/ingredients"
            className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-[var(--ab-ink)] px-6 py-3 label text-[0.9375rem] text-[var(--ab-ink)] transition-colors hover:bg-[var(--ab-ink)] hover:text-[var(--ab-bg)]"
          >
            See every ingredient
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center rounded-full bg-[var(--ab-ink)] px-[1.625rem] py-3.5 label text-[0.9375rem] text-[var(--ab-bg)] transition-colors hover:bg-accent"
          >
            Shop the range &rarr;
          </Link>
        </div>
      </section>
    </article>
  );
}
