import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { POLICIES } from "@/data/policies";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-header">
      {/* Four columns from sm, two from the smallest width up: the
          wordmark block, Shop, Company and the policies. The policies
          used to run as a full-width row of links under all three
          columns, above the copyright; as a column beside Company they
          sit with the other navigation instead of reading as fine
          print, and the band between the columns and the copyright
          goes away with them.

          Everything in this grid is set in Permanent Marker, a felt-tip
          hand: the line under the wordmark and the three navigation
          columns. The wordmark itself keeps its blackletter, and the
          copyright row below the rule stays in Inter, so the hand is
          the footer's navigation voice and not the whole footer.

          Permanent Marker runs small for its point size and has no
          bold, so each column steps up to 15px for the links and 17px
          for the heading, where the grid gave 14px flat in Manrope and
          Inter. */}
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-14 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          {/* The wordmark goes home, at the client's direction, the
              way the one in the header already does. inline-block so
              the link is the mark's own box and not the width of the
              column, and the title on the Wordmark gives it its
              accessible name, so the link needs no label of its own. */}
          <Link href="/" className="inline-block">
            <Wordmark
              className="mark-bold h-12 w-auto text-ink transition-opacity hover:opacity-70"
              title="Six"
            />
          </Link>
          <p className="font-marker mt-3 max-w-xs text-[15px] leading-relaxed text-ink-soft">
            Made properly, from natural elements.
          </p>
        </div>

        <div className="font-marker text-[15px]">
          <p className="mb-3 text-[17px] text-ink">Shop</p>
          <ul className="space-y-2 text-ink-soft">
            <li>
              <Link href="/products" className="hover:text-ink">
                The Full Range
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-ink">
                Your Bag
              </Link>
            </li>
          </ul>
        </div>

        <div className="font-marker text-[15px]">
          <p className="mb-3 text-[17px] text-ink">Company</p>
          <ul className="space-y-2 text-ink-soft">
            <li>
              <Link href="/about" className="hover:text-ink">
                Our Approach
              </Link>
            </li>
            <li>
              <Link href="/talk-with-six" className="hover:text-ink">
                Talk with Six
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-ink">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="font-marker text-[15px]">
          <p className="mb-3 text-[17px] text-ink">Method</p>
          {/* Shipping, Returns, Privacy and Terms, in the order
              data/policies.ts lists them, so the footer and the
              /policies pages never disagree about it. */}
          <ul className="space-y-2 text-ink-soft">
            {POLICIES.map((policy) => (
              <li key={policy.slug}>
                <Link
                  href={`/policies/${policy.slug}`}
                  className="transition-colors hover:text-ink"
                >
                  {policy.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-faint sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Six Skincare Products LLC.</p>
        <p>
          Cosmetic products. Not intended to diagnose or treat any condition.
        </p>
      </div>
    </footer>
  );
}
