import type { Metadata } from "next";
import {
  UnifrakturMaguntia,
  Manrope,
  Inter,
  Permanent_Marker,
} from "next/font/google";
import "./globals.css";

/**
 * Fallback for the brand wordmark face.
 *
 * Cloister Black is declared as an @font-face in globals.css and loaded from
 * public/fonts. This open-license blackletter sits behind it in the stack and
 * renders only while that file is missing, so the mark degrades to something
 * of the right character rather than to a plain serif.
 */
const blackletter = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-blackletter",
  display: "swap",
});

/**
 * The site's two faces.
 *
 * Manrope carries the headlines, labels, prices and buttons; Inter carries
 * body copy. Both are self-hosted by next/font, which means no request to
 * Google at render time and no layout shift from a late swap.
 *
 * These replaced the ui-serif / ui-sans-serif system stacks the site used
 * before. Those resolved to a different typeface on every operating
 * system — New York on a Mac, Georgia on Windows, Liberation Serif on
 * Linux — so the brand looked like three different brands depending on
 * who was looking. globals.css maps them onto --font-display and
 * --font-sans.
 */
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * The footer's navigation face.
 *
 * Permanent Marker, a felt-tip hand, carries the Shop, Company and
 * Policies columns at the foot of every page. It is a display face and
 * is used nowhere else: the wordmark block beside it stays in the
 * brand's own faces, and nothing above the footer changes.
 *
 * One weight only (400), which is the whole family — a bold or a medium
 * would silently fall back to a synthesised face, so the headings in
 * these columns carry their weight through size, not font-weight.
 */
const marker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker-face",
  display: "swap",
});
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Six — whipped tallow & perfume roller",
    template: "%s — Six",
  },
  description:
    "Organic essential oil blends, each as a whipped grass-fed tallow balm and as a perfume roller. Made in small batches.",
  openGraph: {
    type: "website",
    siteName: "Six Skincare Products",
    url: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${blackletter.variable} ${manrope.variable} ${inter.variable} ${marker.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </CartProvider>
        {/* Vercel Web Analytics. Page counts only — no cookies, no cross-site
            tracking, no visitor identified. Described on the privacy page,
            which would otherwise be wrong. */}
        <Analytics />
      </body>
    </html>
  );
}
