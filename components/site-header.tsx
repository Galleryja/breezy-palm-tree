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

function ShopMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const pathname = usePathname();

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
      button.current?.focus();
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

  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? menuId : undefined}
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={`flex items-center gap-1.5 ${
          active
            ? "text-ink underline underline-offset-4"
            : "text-ink-soft transition-colors hover:text-ink"
        }`}
      >
        Shop
        {/* A drawn chevron rather than the \u25bc glyph, which renders as a
            heavy solid triangle and sits badly next to this typeface. */}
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
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Shop"
          // Right-aligned: at 390px a left-aligned panel would run past
          // the edge, since Shop sits in the right-hand group.
          className="absolute right-0 top-full z-50 mt-3 w-48 overflow-hidden rounded-xl border border-line bg-header py-1 shadow-lg shadow-ink/5"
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
          <Wordmark className="h-10 w-auto sm:h-16" title="Six" />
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
