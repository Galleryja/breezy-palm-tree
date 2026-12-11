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
          goes away with them. */}
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-14 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <Wordmark className="mark-bold h-12 w-auto text-ink" title="Six" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
            Made properly, from natural elements.
          </p>
        </div>

        <div className="text-sm">
          <p className="mb-3 font-medium text-ink">Shop</p>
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

        <div className="text-sm">
          <p className="mb-3 font-medium text-ink">Company</p>
          <ul className="space-y-2 text-ink-soft">
            <li>
              <Link href="/about" className="hover:text-ink">
                Our Approach
              </Link>
            </li>
            <li>
              <Link href="/ingredients" className="hover:text-ink">
                Ingredients
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-sm">
          <p className="mb-3 font-medium text-ink">Policies</p>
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
