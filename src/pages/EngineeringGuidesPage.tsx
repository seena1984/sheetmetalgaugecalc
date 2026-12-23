import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { RelatedTools } from '../components/RelatedTools';
import { usePageSeo } from '../hooks/usePageSeo';

export function EngineeringGuidesPage() {
  usePageSeo('/engineering-guides');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">Technical Documentation &amp; Fabrication Guides</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Sheet Metal Engineering Guides
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Practical technical explanations on sheet metal gauge standards, mill thickness tolerances, regional stock sheet sizes across the US, UK, Canada, and Australia, and accurate mass estimation.
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {/* Guide 1 */}
        <article className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-medium text-teal-700">Guide 01 · Standards &amp; Metrology</p>
          <h2 className="mt-1 text-2xl font-bold text-navy-900">
            Why Sheet Metal Gauge Numbers Differ Across Steel, Stainless, Galvanized &amp; Aluminium
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Unlike metric millimetre or decimal inch callouts, a &ldquo;gauge&rdquo; number does not represent a fixed physical length. Historically, sheet and wire gauges evolved independently across ferrous and non-ferrous rolling mills based on weight per unit area or drawing pass counts.
            </p>
            <p>
              In North American fabrication, <strong className="font-semibold text-navy-900">uncoated carbon steel</strong> uses Manufacturers’ Standard Gauge (MSG), <strong className="font-semibold text-navy-900">stainless steel</strong> traditionally references U.S. Standard Gauge (USSG), <strong className="font-semibold text-navy-900">galvanized sheet</strong> uses Galvanized Sheet Gauge (GSG, which adds ~0.0037 in for the zinc layer), and <strong className="font-semibold text-navy-900">aluminium, copper, and brass</strong> use Brown &amp; Sharpe (AWG).
            </p>
            <p>
              For example, specifying &ldquo;16 gauge&rdquo; without naming the material creates a 0.323 mm (0.0127 in) discrepancy between 16 ga Aluminium (1.290 mm) and 16 ga Galvanized Steel (1.613 mm)—enough to ruin press-brake bend allowances and laser focus heights.
            </p>
          </div>
          <div className="mt-5">
            <Link
              to="/sheet-metal-gauge-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
            >
              <span>Verify exact thicknesses in the Gauge Calculator</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Guide 2 */}
        <article className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-medium text-teal-700">Guide 02 · Mass Estimation &amp; Logistics</p>
          <h2 className="mt-1 text-2xl font-bold text-navy-900">
            How to Calculate Theoretical Sheet Metal Weight &amp; Account for Mill Tolerances
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              All theoretical sheet weight calculations convert dimensions to consistent SI units first:
            </p>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-navy-900">
              Weight (kg) = Area (m²) × Thickness (m) × Material Density (kg/m³) × Quantity
            </div>
            <p>
              However, rolling mills do not produce sheets at zero thickness variance. Under ASTM A568 (carbon steel) and ASTM A480 (stainless steel), a 1.50 mm cold-rolled sheet may lawfully ship anywhere from ~1.40 mm to 1.60 mm depending on sheet width. For high-quantity freight estimates or crane lift planning, verify the mill test report (MTR) or measure sample sheets with an outside micrometer.
            </p>
          </div>
          <div className="mt-5">
            <Link
              to="/sheet-metal-weight-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
            >
              <span>Calculate sheet &amp; batch weight</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        <AdSlot slotId="guides-mid" format="leaderboard" />

        {/* Guide 3 */}
        <article className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-medium text-teal-700">Guide 03 · Regional Stock Standards</p>
          <h2 className="mt-1 text-2xl font-bold text-navy-900">
            Standard Sheet Sizes Across the US, Canada, UK &amp; Australia
          </h2>
          <div className="mt-4 overflow-x-auto rounded-md border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
                <tr>
                  <th className="px-4 py-3">Region</th>
                  <th className="px-4 py-3">Common Stock Sheet Sizes</th>
                  <th className="px-4 py-3">Primary Thickness Convention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">United States &amp; Canada</td>
                  <td className="px-4 py-3 font-mono text-xs">4×8 ft (48×96 in), 4×10 ft, 5×10 ft</td>
                  <td className="px-4 py-3">MSG / USSG / GSG / B&amp;S Gauges &amp; Decimal Inches</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">United Kingdom</td>
                  <td className="px-4 py-3 font-mono text-xs">2000×1000 mm, 2500×1250 mm, 3000×1500 mm</td>
                  <td className="px-4 py-3">Metric mm (BS EN) &amp; legacy Imperial SWG</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy-900">Australia</td>
                  <td className="px-4 py-3 font-mono text-xs">2400×1200 mm, 3000×1500 mm</td>
                  <td className="px-4 py-3">Metric mm (AS/NZS) &amp; legacy SWG/BMT callouts</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </div>

      <RelatedTools
        paths={[
          '/sheet-metal-gauge-calculator',
          '/sheet-metal-weight-calculator',
          '/material-comparison',
          '/thickness-converter',
        ]}
      />

      <AffiliateSection toolKey="engineering-guides" maxItems={3} />
    </div>
  );
}
