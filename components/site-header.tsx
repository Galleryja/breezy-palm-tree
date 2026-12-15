"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Wordmark } from "@/components/wordmark";

/**
 * The whole nav, in the order it appears in the panel.
 *
 * Shop is a link to the products page in its own right as well as the
 * heading for the two under it, the way it was when it was a hover
 * menu in the bar. Those two are the page's own sections rather than
 * routes: /products/[slug] owns every path under /products, so
 * /products/tallow would collide with a product named "tallow".
 */
const SHOP = [
  { href: "/products#balms", label: "Tallow" },
  { href: "/products#rollers", label: "Roller" },
];

export function SiteHeader() {
  const { count, ready } = useCart();
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const [open, setOpen] = useState(false);

  // The homepage merges the bar into the hero photograph: the header is
  // transparent and the picture runs up behind it. Everywhere else the
  // bar is the white surface it has always been.
  const overlay = pathname === "/";

  // ...but only while the photograph is actually behind it. A white
  // nav over the paper ground below the hero would be unreadable, so
  // the bar turns solid the moment the bottom of the hero passes under
  // it. The hero marks its own bottom edge with data-hero-end; with no
  // such element on the page the bar stays solid, which is the safe way
  // to be wrong.
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    if (!overlay) {
      setSolid(false);
      return;
    }

    const end = document.querySelector("[data-hero-end]");

    function check() {
      if (!end) {
        setSolid(true);
        return;
      }
      const height = bar.current?.offsetHeight ?? 0;
      setSolid(end.getBoundingClientRect().top <= height);
    }

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [overlay, pathname]);

  // Close whenever the route changes. Two of the five items point at a
  // page we may already be on, where following them only moves the hash
  // and nothing else would close the panel.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent | TouchEvent) {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    }
    // Capture, so a click lands here before anything inside the page can
    // stop it from bubbling.
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const onPhoto = overlay && !solid;

  /**
   * One row of the panel.
   *
   * Set in the site's own label voice — Manrope 700, small, uppercase,
   * tracked — which is what the product cards, the range chips and the
   * section eyebrows already use. At body size in the body face the
   * menu was the one piece of the site in nobody's handwriting, which
   * is what made it read as unfinished.
   *
   * min-h-11 is the 44px tap target, so the rows keep their height
   * while the type inside them gets smaller and the panel tightens.
   *
   * An indented row sits under the row above it and is set in the
   * softer ink: the indent and the colour carry the hierarchy on their
   * own. justify-between puts anything passed as `after`, which is the
   * bag count, at the right edge rather than trailing the label.
   */
  function Item({
    href,
    label,
    indent = false,
    active = false,
    after = null,
  }: {
    href: string;
    label: string;
    indent?: boolean;
    active?: boolean;
    after?: React.ReactNode;
  }) {
    return (
      <Link
        href={href}
        role="menuitem"
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={`label flex min-h-11 items-center justify-between gap-3 pr-4 text-[11px] uppercase tracking-[0.16em] transition-colors hover:bg-paper-deep focus-visible:bg-paper-deep ${
          indent ? "pl-8 text-ink-soft" : "pl-4 text-ink"
        } ${active ? "underline underline-offset-4" : ""}`}
      >
        <span>{label}</span>
        {after}
      </Link>
    );
  }

  return (
    <header
      ref={bar}
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        onPhoto
          ? "border-transparent bg-transparent"
          : "border-line bg-header/85 backdrop-blur"
      }`}
    >
      {/* The bar is taller than a usual one — 96/120 — because the
          plaque has to hold the mark and a wide white margin around it
          and still float inside the bar rather than fill it. Every page
          pays for that, not just the homepage, since the header is
          global. */}
      <div className="wrap flex h-24 items-center justify-between gap-3 sm:h-[7.5rem] sm:gap-6">
        <Link href="/" aria-label="Six, home">
          {/* The mark sits straight on whatever is behind it. Over the
              hero photograph that means reversing it to white — the
              hero's own scrim is what keeps it legible, the same thing
              that carries the button in the middle of the picture —
              and ink everywhere else. The colour crosses over with the
              bar, on the same transition. */}
          <Wordmark
            className={`mark-bold h-12 w-auto transition-colors duration-300 motion-safe:animate-mark-float sm:h-16 ${
              onPhoto ? "text-white" : "text-ink"
            }`}
            title="Six"
          />
        </Link>

        <div ref={wrap} className="relative">
          {/* One control for the whole nav. Click rather than hover, at
              every width: a plus is a thing you press, and a hover menu
              needs a pointer that half the visitors do not have.

              The plus turns 45 degrees into a cross while the panel is
              open, so the button says what it will do next. The label
              changes with it, because a screen reader gets no benefit
              from a rotation. */}
          <button
            ref={trigger}
            type="button"
            aria-expanded={open}
            aria-controls={open ? menuId : undefined}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((isOpen) => !isOpen)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown") return;
              event.preventDefault();
              setOpen(true);
            }}
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
              onPhoto
                ? "border-white/60 text-white hover:bg-white/15"
                : "border-line text-ink hover:bg-paper-deep"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className={`h-5 w-5 transition-transform duration-200 ${
                open ? "rotate-45" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>

          {open && (
            // The gap above the panel is padding on this positioned
            // wrapper rather than a margin on the card, so it belongs to
            // the click-outside target rather than being dead space.
            <div className="absolute right-0 top-full z-50 pt-3">
              <div
                id={menuId}
                role="menu"
                aria-label="Menu"
                // Right-aligned: the button sits in the right-hand
                // corner, and at 320px a left-aligned panel would run
                // off the edge.
                // w-52 rather than w-56: the labels are shorter set in
                // the label face, and the old width left the right-hand
                // half of every row empty.
                className="w-52 overflow-hidden rounded-2xl border border-line bg-header py-1.5 shadow-xl shadow-ink/10"
              >
                <Item
                  href="/products"
                  label="Shop"
                  active={pathname.startsWith("/products")}
                />
                {SHOP.map((item) => (
                  <Item key={item.href} {...item} indent />
                ))}

                <div className="my-1.5 border-t border-line" />

                <Item
                  href="/about"
                  label="Approach"
                  active={pathname.startsWith("/about")}
                />
                <Item
                  href="/talk-with-six"
                  label="Talk with Six"
                  active={pathname.startsWith("/talk-with-six")}
                />
                <Item
                  href="/cart"
                  label="Bag"
                  active={pathname.startsWith("/cart")}
                  after={
                    // Render the count only after hydration, or server
                    // and client markup disagree and React logs a
                    // mismatch.
                    <span className="tabular-nums text-ink-faint">
                      {ready && count > 0 ? count : ""}
                    </span>
                  }
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
