import { Download, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GAUGE_STANDARDS } from '../data/gaugeStandards';
import { MaterialId, MATERIALS } from '../data/materials';
import { usePageSeo } from '../hooks/usePageSeo';
import { calculateSheetWeight, formatNum } from '../lib/calculations';
import { AdSlot } from './AdSlot';
import { AffiliateSection } from './AffiliateSection';
import { RelatedTools } from './RelatedTools';

interface GaugeChartTemplateProps {
  seoPath: string;
  materialId: MaterialId;
  pageTitle: string;
  subtitle: string;
  explanationParagraphs: string[];
  examples: Array<{ title: string; detail: string }>;
  faqs: Array<{ question: string; answer: string }>;
  toolKey: string;
}

export function GaugeChartTemplate({
  seoPath,
  materialId,
  pageTitle,
  subtitle,
  explanationParagraphs,
  examples,
  faqs,
  toolKey,
}: GaugeChartTemplateProps) {
  usePageSeo(seoPath, faqs);

  const [filterText, setFilterText] = useState('');
  const mat = MATERIALS[materialId];
  const std = GAUGE_STANDARDS[mat.defaultStandard];

  const rows = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return std.entries
      .map((entry) => {
        const w4x8 = calculateSheetWeight({
          materialId,
          thicknessMm: entry.mm,
          length: 8,
          width: 4,
          lengthUnit: 'ft',
          widthUnit: 'ft',
          quantity: 1,
        });
        return {
          ...entry,
          kgPerSqM: w4x8.weightPerSqMeterKg,
          lbPerSqFt: w4x8.weightPerSqFootLb,
          sheet4x8Kg: w4x8.weightPerSheetKg,
          sheet4x8Lb: w4x8.weightPerSheetLb,
        };
      })
      .filter(
        (r) =>
          !q ||
          String(r.gauge).includes(q) ||
          r.mm.toFixed(3).includes(q) ||
          r.inches.toFixed(4).includes(q)
      );
  }, [std.entries, materialId, filterText]);

  const handleDownloadCsv = () => {
    const headers = [
      'Gauge',
      'Standard',
      'Thickness_mm',
      'Thickness_in',
      'Weight_kg_per_m2',
      'Weight_lb_per_ft2',
      'Sheet_4x8ft_kg',
      'Sheet_4x8ft_lb',
    ];
    const csvRows = [
      headers.join(','),
      ...rows.map((r) =>
        [
          r.gauge,
          `"${std.shortName}"`,
          r.mm.toFixed(4),
          r.inches.toFixed(4),
          r.kgPerSqM.toFixed(3),
          r.lbPerSqFt.toFixed(3),
          r.sheet4x8Kg.toFixed(2),
          r.sheet4x8Lb.toFixed(2),
        ].join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${materialId}-gauge-chart-${std.id.toLowerCase()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">
          {std.name} · {std.authority}
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          {pageTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{subtitle}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to={`/sheet-metal-gauge-calculator`}
            className="inline-flex min-h-[40px] items-center rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
          >
            Open Gauge Calculator
          </Link>
          <Link
            to={`/sheet-metal-weight-calculator?material=${materialId}`}
            className="inline-flex min-h-[40px] items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50"
          >
            Calculate {mat.shortName} Weight
          </Link>
        </div>
      </header>

      {/* Filter & Export Bar */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-xs flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter gauge, mm, or inch..."
            aria-label="Filter gauge table rows"
            className="min-h-[42px] w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:border-teal-600 hover:bg-slate-50 self-start sm:self-auto"
        >
          <Download className="h-4 w-4 text-teal-700" aria-hidden="true" />
          <span>Export CSV Table</span>
        </button>
      </div>

      {/* Main Chart Table */}
      <section aria-label={`${pageTitle} data table`} className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
            <tr>
              <th className="px-4 py-3">Gauge</th>
              <th className="px-4 py-3 text-right">Thickness (mm)</th>
              <th className="px-4 py-3 text-right">Thickness (in)</th>
              <th className="px-4 py-3 text-right">Weight (kg/m²)</th>
              <th className="px-4 py-3 text-right">Weight (lb/ft²)</th>
              <th className="px-4 py-3 text-right">4×8 ft Sheet (kg)</th>
              <th className="px-4 py-3 text-right">4×8 ft Sheet (lb)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.gauge} className="hover:bg-slate-50">
                <td className="px-4 py-2.5 font-mono font-semibold text-navy-900 tabular-nums">
                  {r.gauge} ga
                </td>
                <td className="px-4 py-2.5 text-right font-mono tabular-nums text-navy-900">
                  {r.mm.toFixed(3)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                  {r.inches.toFixed(4)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                  {formatNum(r.kgPerSqM, 2)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600">
                  {formatNum(r.lbPerSqFt, 2)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono tabular-nums text-teal-700">
                  {formatNum(r.sheet4x8Kg, 2)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                  {formatNum(r.sheet4x8Lb, 2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <p className="mt-3 text-xs text-slate-500">
        Calculated using theoretical density {mat.defaultDensityKgM3.toLocaleString()} kg/m³ ({mat.densityRangeNote}). Actual mill sheets vary within ASTM/BS rolling tolerances.
      </p>

      <AdSlot slotId={`${toolKey}-mid`} format="leaderboard" />

      {/* Engineering Explanations & Examples */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="text-xl font-bold text-navy-900">Engineering Background &amp; Standard Scope</h2>
          {explanationParagraphs.map((para, i) => (
            <p key={i} className="text-sm leading-relaxed text-slate-600">
              {para}
            </p>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-navy-900">Worked Conversion Examples</h2>
          <div className="mt-4 space-y-4">
            {examples.map((ex) => (
              <div key={ex.title} className="rounded-md border border-slate-200 bg-white p-4">
                <h3 className="text-sm font-semibold text-navy-900">{ex.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{ex.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy-900">Frequently Asked Questions</h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {faqs.map((f) => (
            <div key={f.question} className="p-5">
              <h3 className="text-base font-semibold text-navy-900">{f.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools
        paths={[
          '/sheet-metal-gauge-calculator',
          '/sheet-metal-weight-calculator',
          '/gauge-to-mm-chart',
          '/gauge-to-inch-chart',
          '/sheet-metal-weight-reference',
        ]}
      />

      <AffiliateSection toolKey={toolKey} maxItems={3} />
    </div>
  );
}
