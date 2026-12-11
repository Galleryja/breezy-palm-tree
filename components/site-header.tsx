"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { WordmarkLockup } from "@/components/wordmark-lockup";

// "All Products" is the products page itself; the other two jump to the
// two sections already on it, which is why they are anchors rather than
// routes of their own. /products/[slug] owns every path under /products,
// so /products/balm would collide with a product named "balm".
const SHOP = [
  { href: "/products", label: "All Products" },
  { href: "/products#balms", label: "Tallow Balm" },
  { href: "/products#rollers", label: "Roller" },
];

function ShopMenu({ active }: { active: boolean }) {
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
    className: `flex items-center gap-1.5 ${
      active
        ? "text-ink underline underline-offset-4"
        : "text-ink-soft transition-colors hover:text-ink"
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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-header/85 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-20 sm:gap-6">
        <Link href="/" aria-label="Six, home" className="text-ink">
          {/* The mark is a touch smaller than it was, h-10/h-16 down to
              h-9/h-14, to leave room for TALLOW under it inside the
              same 64/80px bar. */}
          <WordmarkLockup markClassName="h-9 w-auto sm:h-14" />
        </Link>

        <nav className="flex items-center gap-5 text-sm sm:gap-6">
          <ShopMenu active={pathname.startsWith("/products")} />

          <Link
            href="/about"
            aria-current={pathname.startsWith("/about") ? "page" : undefined}
            className={
              pathname.startsWith("/about")
                ? "text-ink underline underline-offset-4"
                : "text-ink-soft transition-colors hover:text-ink"
            }
          >
            Approach
          </Link>

          <Link
            href="/cart"
            className="text-ink-soft transition-colors hover:text-ink"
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
