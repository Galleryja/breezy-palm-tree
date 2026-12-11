"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Wordmark } from "@/components/wordmark";

// "All Products" is the products page itself; the other two jump to the
// two sections already on it, which is why they are anchors rather than
// routes of their own. /products/[slug] owns every path under /products,
// so /products/balm would collide with a product named "balm".
const SHOP = [
  { href: "/products", label: "All Products" },
  { href: "/products#balms", label: "Tallow Balm" },
  { href: "/products#rollers", label: "Roller" },
];

function ShopMenu({ active, onPhoto }: { active: boolean; onPhoto: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const menuId = useId();
  const pathname = usePathname();

  // Hover to open on a machine with a real pointer, tap to open on a
  // touch screen. The test is the pointer, not the screen width: a
  // touch laptop is wide but has no hover, and a hover menu is
  // unusable without one. It stays false until after mount, so the
  // server and the first client render agree.
  const [hoverable, setHoverable] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setHoverable(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Close whenever the route changes. Two of the three items point at the
  // page we may already be on, where clicking only moves the hash and
  // nothing else would close the panel.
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

  const chevron = (
    /* A drawn chevron rather than the \u25bc glyph, which renders as a
       heavy solid triangle and sits badly next to this typeface. */
    <svg
      aria-hidden="true"
      viewBox="0 0 10 6"
      className={`h-[0.4em] w-auto transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="M1 1l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const triggerProps = {
    ref: (node: HTMLElement | null) => {
      trigger.current = node;
    },
    "aria-expanded": open,
    "aria-haspopup": "menu" as const,
    "aria-controls": open ? menuId : undefined,
    "aria-current": active ? ("page" as const) : undefined,
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== "ArrowDown") return;
      event.preventDefault();
      setOpen(true);
    },
    className: `flex items-center gap-1.5 transition-colors ${
      onPhoto
        ? "text-white/90 hover:text-white"
        : active
          ? "text-ink underline underline-offset-4"
          : "text-ink-soft hover:text-ink"
    }`,
  };

  return (
    <div
      ref={wrap}
      className="relative"
      // mouseenter/mouseleave follow the DOM, not geometry, so hovering
      // the panel counts as still being inside this wrapper and the
      // menu stays open.
      onMouseEnter={hoverable ? () => setOpen(true) : undefined}
      onMouseLeave={hoverable ? () => setOpen(false) : undefined}
    >
      {/* Where there is a pointer, hovering opens the menu and Shop
          itself stays a link to the products page, the way it was
          before the menu existed. Where there is not, there is nothing
          to hover with, so Shop becomes the button that opens it and
          "All Products" is the first item. */}
      {hoverable ? (
        <Link href="/products" {...triggerProps}>
          Shop
          {chevron}
        </Link>
      ) : (
        <button
          type="button"
          {...triggerProps}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          Shop
          {chevron}
        </button>
      )}

      {open && (
        // The gap above the panel is padding on this positioned wrapper
        // rather than a margin on the card, so it belongs to the hover
        // target. As a margin it is dead space, and the pointer leaves
        // the menu on its way from the trigger to the first item.
        <div className="absolute right-0 top-full z-50 pt-3">
          <div
            id={menuId}
            role="menu"
            aria-label="Shop"
            // Right-aligned: at 390px a left-aligned panel would run
            // past the edge, since Shop sits in the right-hand group.
            className="w-48 overflow-hidden rounded-xl border border-line bg-header py-1 shadow-lg shadow-ink/5"
          >
            {SHOP.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink focus-visible:bg-paper-deep focus-visible:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const { count, ready } = useCart();
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);

  // The homepage merges the bar into the hero photograph: the header is
  // transparent and the picture runs up behind it. Everywhere else the
  // bar is the white surface it has always been.
  const overlay = pathname === "/";

  // ...but only while the photograph is actually behind it. White nav
  // links over the paper ground below the hero would be unreadable, so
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

  const onPhoto = overlay && !solid;

  return (
    <header
      ref={bar}
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        onPhoto
          ? "border-transparent bg-transparent"
          : "border-line bg-header/85 backdrop-blur"
      }`}
    >
      {/* The bar is taller than the usual 64/80 — 80/104 — because the
          plaque has to hold a larger mark and a wider white margin
          around it and still float inside the bar rather than fill it.
          Every page pays for that, not just the homepage, since the
          header is global. */}
      <div className="wrap flex h-20 items-center justify-between gap-2 min-[390px]:h-24 min-[390px]:gap-3 sm:h-[7.5rem] sm:gap-6">
        <Link href="/" aria-label="Six, home">
          {/* The mark sits on a white plaque at every width and on every
              page. Over the hero photograph the plaque is what makes it
              readable; on the white bar it is white on white and
              invisible, which is the point — the logo does not move or
              change size between the homepage and the rest of the site.

              h-12/h-16 inside py-3.5/py-5 of white. That is 76 of the
              96px bar on a phone and 104 of 120 at desktop, so the
              plaque keeps 8px or more of bar above and below it at
              both sizes.

              The side padding is px-5 on a phone against px-10 at
              desktop, and it is the nav that sets that ceiling, not
              the bar: at 390px the plaque and "Shop / Approach / Bag"
              have about 350px between them, and px-7 put the two 9px
              over it. The gap between them narrows on a phone for the
              same reason.

              Below 390px there is not enough room for even that, so
              the mark, the padding, the bar and the nav's own type all
              step down once more. 320px is the narrowest screen worth
              supporting and it has about 280px of content width; the
              plaque and the nav have to share it.

              The shadow is only there over the photograph. On the
              white bar it would be the one thing giving the plaque an
              outline, and the plaque would read as a card someone
              forgot to remove. */}
          <span
            className={`inline-flex rounded-2xl bg-header px-3 py-2.5 text-ink min-[390px]:rounded-3xl min-[390px]:px-5 min-[390px]:py-3.5 sm:rounded-[2rem] sm:px-10 sm:py-5 ${
              onPhoto ? "shadow-sm shadow-ink/10" : ""
            }`}
          >
            <Wordmark
              className="h-8 w-auto motion-safe:animate-mark-float min-[390px]:h-12 sm:h-16"
              title="Six"
            />
          </span>
        </Link>

        <nav className="flex items-center gap-3 text-[0.8125rem] min-[390px]:gap-4 min-[390px]:text-sm sm:gap-6">
          <ShopMenu
            active={pathname.startsWith("/products")}
            onPhoto={onPhoto}
          />

          <Link
            href="/about"
            aria-current={pathname.startsWith("/about") ? "page" : undefined}
            className={`transition-colors ${
              onPhoto
                ? "text-white/90 hover:text-white"
                : pathname.startsWith("/about")
                  ? "text-ink underline underline-offset-4"
                  : "text-ink-soft hover:text-ink"
            }`}
          >
            Approach
          </Link>

          <Link
            href="/cart"
            className={`transition-colors ${
              onPhoto
                ? "text-white/90 hover:text-white"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            Bag
            {/* Render the count only after hydration, or server and client
                markup disagree and React logs a mismatch. */}
            <span className="label tabular-nums">
              {ready && count > 0 ? ` (${count})` : ""}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
