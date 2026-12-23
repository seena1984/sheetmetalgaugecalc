import { ExternalLink, Info, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRegion } from '../context/RegionContext';
import {
  CountryCode,
  RECOMMENDED_PRODUCTS,
  RecommendedProduct,
  SUPPORTED_COUNTRIES,
} from '../data/affiliates';

interface AffiliateSectionProps {
  toolKey?: string;
  title?: string;
  subtitle?: string;
  maxItems?: number;
}

export function AffiliateSection({
  toolKey,
  title = 'Recommended Metrology & Fabrication Tools',
  subtitle = 'Practical measuring instruments and workshop equipment for verifying sheet thickness and tolerances.',
  maxItems = 3,
}: AffiliateSectionProps) {
  const { country, setCountry } = useRegion();
  const [selectedSlot, setSelectedSlot] = useState<RecommendedProduct | null>(null);

  const filtered = toolKey
    ? RECOMMENDED_PRODUCTS.filter((p) => p.relevantTools.includes(toolKey))
    : RECOMMENDED_PRODUCTS;

  const products = (filtered.length > 0 ? filtered : RECOMMENDED_PRODUCTS).slice(0, maxItems);
  const countryInfo = SUPPORTED_COUNTRIES[country];

  return (
    <section
      aria-labelledby="recommended-tools-heading"
      className="mt-12 border-t border-slate-200 pt-10"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-teal-700">
            Workshop Equipment · {countryInfo.label} Region
          </p>
          <h2
            id="recommended-tools-heading"
            className="mt-1 text-xl font-semibold tracking-tight text-navy-900 sm:text-2xl"
          >
            {title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">{subtitle}</p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 self-start sm:self-auto">
          {(Object.keys(SUPPORTED_COUNTRIES) as CountryCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCountry(code)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                country === code
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:bg-white hover:text-navy-900'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {products.map((product) => {
          const link = product.linksByCountry[country];
          return (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-teal-700">{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{link.program}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold leading-snug text-navy-900">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{product.specSummary}</p>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  {product.whyEngineersUseIt}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                {link.configured ? (
                  <a
                    href={link.placeholderUrl}
                    rel="sponsored noopener noreferrer"
                    target="_blank"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800 whitespace-nowrap"
                  >
                    <span>View on {link.program}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedSlot(product)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-medium text-navy-900 transition-colors hover:border-teal-600 hover:bg-teal-50/50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                  >
                    <span>{link.ctaLabel}</span>
                    <Info className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
          <span>
            Affiliate Disclosure: Links above are configurable partner placeholders ({countryInfo.amazonProgramLabel}). No fabricated pricing or ratings are shown.
          </span>
        </p>
        <Link
          to="/affiliate-disclosure"
          className="font-medium text-teal-700 hover:underline whitespace-nowrap shrink-0"
        >
          Read Affiliate Disclosure
        </Link>
      </div>

      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="affiliate-slot-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4"
        >
          <div className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-teal-700">
                  Affiliate Integration Slot · {countryInfo.label} ({country})
                </p>
                <h3
                  id="affiliate-slot-modal-title"
                  className="mt-1 text-lg font-semibold text-navy-900"
                >
                  {selectedSlot.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                aria-label="Close partner configuration details"
                className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-navy-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <p>
                This slot is reserved for your verified{' '}
                <strong className="font-semibold text-navy-900">
                  {selectedSlot.linksByCountry[country].program}
                </strong>{' '}
                partner link for the <strong className="font-semibold text-navy-900">{countryInfo.label}</strong> market.
              </p>
              <p className="font-mono text-xs text-slate-600 break-all">
                Slot Key: {selectedSlot.id} · Country: {country} · Placeholder:{' '}
                {selectedSlot.linksByCountry[country].placeholderUrl}
              </p>
              <p className="text-xs text-slate-500">
                To activate live affiliate tracking, replace the placeholder URL and set{' '}
                <code className="font-mono text-navy-900">configured: true</code> in{' '}
                <code className="font-mono text-navy-900">src/data/affiliates.ts</code>.
              </p>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <Link
                to="/affiliate-disclosure"
                onClick={() => setSelectedSlot(null)}
                className="inline-flex min-h-[40px] items-center rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Affiliate Policy
              </Link>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                className="inline-flex min-h-[40px] items-center rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
