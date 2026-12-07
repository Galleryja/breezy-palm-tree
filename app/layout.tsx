import type { Metadata } from "next";
import { UnifrakturMaguntia, Manrope, Inter, EB_Garamond } from "next/font/google";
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
 * Candidate faces, loaded for /preview only.
 *
 * Nothing on the live site references these three: the site's type still
 * comes from --font-serif and --font-sans in globals.css, which are system
 * stacks. They are here so the comparison page can show real webfonts
 * rather than an approximation. If a direction is chosen, the winner moves
 * into globals.css and the other two come out.
 */
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", display: "swap" });
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Six — whipped tallow balm & perfume oil",
    template: "%s — Six",
  },
  description:
    "Three organic essential oil blends, each as a whipped grass-fed tallow balm and as a perfume roller. Made in small batches.",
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
      className={`${blackletter.variable} ${manrope.variable} ${inter.variable} ${garamond.variable}`}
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
