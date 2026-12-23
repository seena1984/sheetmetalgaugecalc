import { ArrowRightLeft, CheckCircle2, Info } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { RelatedTools } from '../components/RelatedTools';
import { GAUGE_STANDARDS } from '../data/gaugeStandards';
import { GaugeStandardId, MaterialId, MATERIALS, MATERIAL_LIST } from '../data/materials';
import { usePageSeo } from '../hooks/usePageSeo';
import { findClosestGauge, formatNum, lookupGauge } from '../lib/calculations';

const FAQS = [
  {
    question: 'Why does 16 gauge steel differ from 16 gauge aluminium?',
    answer:
      'Carbon steel follows Manufacturers’ Standard Gauge (MSG), where 16 ga equals 0.0598 in (1.519 mm). Aluminium follows the Brown & Sharpe (AWG) system, where 16 ga equals 0.0508 in (1.290 mm).',
  },
  {
    question: 'Which standard does galvanized steel use?',
    answer:
      'Galvanized steel sheet uses Galvanized Sheet Gauge (GSG) per ASTM A653, which adds a nominal ~0.0037 in (0.094 mm) coating allowance over uncoated MSG steel.',
  },
  {
    question: 'How does reverse thickness-to-gauge matching work?',
    answer:
      'Enter a measured micrometer or caliper thickness in millimetres or inches, select the material and standard, and the calculator finds the gauge entry with the smallest absolute thickness difference along with adjacent thicker and thinner options.',
  },
];

export function GaugeCalculatorPage() {
  usePageSeo('/sheet-metal-gauge-calculator', FAQS);

  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');
  const [materialId, setMaterialId] = useState<MaterialId>('mild-steel');
  const [standardId, setStandardId] = useState<GaugeStandardId>('MSG');
  const [gaugeNum, setGaugeNum] = useState<number>(16);

  const [reverseValue, setReverseValue] = useState<string>('1.50');
  const [reverseUnit, setReverseUnit] = useState<'mm' | 'in'>('mm');

  const mat = MATERIALS[materialId];
  const dataset = GAUGE_STANDARDS[standardId];

  const handleMaterialChange = (nextMatId: MaterialId) => {
    setMaterialId(nextMatId);
    const nextMat = MATERIALS[nextMatId];
    setStandardId(nextMat.defaultStandard);
    const nextEntries = GAUGE_STANDARDS[nextMat.defaultStandard].entries;
    if (!nextEntries.some((e) => e.gauge === gaugeNum)) {
      setGaugeNum(nextEntries[Math.floor(nextEntries.length / 2)].gauge);
    }
  };

  const handleStandardChange = (nextStd: GaugeStandardId) => {
    setStandardId(nextStd);
    const nextEntries = GAUGE_STANDARDS[nextStd].entries;
    if (!nextEntries.some((e) => e.gauge === gaugeNum)) {
      setGaugeNum(nextEntries[Math.floor(nextEntries.length / 2)].gauge);
    }
  };

  const validGauge = dataset.entries.some((e) => e.gauge === gaugeNum)
    ? gaugeNum
    : dataset.entries[0].gauge;

  const forwardResult = lookupGauge(standardId, validGauge);
  const parsedReverse = parseFloat(reverseValue);
  const reverseResult =
    Number.isFinite(parsedReverse) && parsedReverse > 0
      ? findClosestGauge(standardId, parsedReverse, reverseUnit)
      : null;

  const activeHighlightGauge =
    mode === 'forward' ? validGauge : reverseResult?.closest.gauge ?? -1;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">
          Verified Standard Lookup · {dataset.shortName}
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Sheet Metal Gauge Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Convert gauge numbers into millimetres, decimal inches, and microns using material-specific ASTM and British standards, or reverse-lookup a measured thickness to find the closest standard gauge.
        </p>
      </header>

      {/* Calculator Panel */}
      <section aria-label="Sheet metal gauge calculator" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-5">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode('forward')}
              className={`min-h-[40px] rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'forward'
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Gauge to Thickness
            </button>
            <button
              type="button"
              onClick={() => setMode('reverse')}
              className={`min-h-[40px] rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'reverse'
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Thickness to Gauge
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="gc-material" className="block text-xs font-semibold text-navy-900">
                1. Select Material
              </label>
              <select
                id="gc-material"
                value={materialId}
                onChange={(e) => handleMaterialChange(e.target.value as MaterialId)}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              >
                {MATERIAL_LIST.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="gc-standard" className="block text-xs font-semibold text-navy-900">
                2. Gauge Standard
              </label>
              <select
                id="gc-standard"
                value={standardId}
                onChange={(e) => handleStandardChange(e.target.value as GaugeStandardId)}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              >
                {mat.supportedStandards.map((sId) => (
                  <option key={sId} value={sId}>
                    {GAUGE_STANDARDS[sId].name}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-slate-500">{dataset.authority}</p>
            </div>

            {mode === 'forward' ? (
              <div>
                <label htmlFor="gc-gauge" className="block text-xs font-semibold text-navy-900">
                  3. Select Gauge Number
                </label>
                <select
                  id="gc-gauge"
                  value={validGauge}
                  onChange={(e) => setGaugeNum(Number(e.target.value))}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                >
                  {dataset.entries.map((entry) => (
                    <option key={entry.gauge} value={entry.gauge}>
                      {entry.gauge} Gauge ({entry.mm.toFixed(3)} mm · {entry.inches.toFixed(4)} in)
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label htmlFor="gc-thickness-input" className="block text-xs font-semibold text-navy-900">
                  3. Enter Measured Thickness
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="gc-thickness-input"
                    type="number"
                    min="0.01"
                    step="any"
                    value={reverseValue}
                    onChange={(e) => setReverseValue(e.target.value)}
                    placeholder="e.g. 1.50"
                    className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                  />
                  <div className="flex rounded-md border border-slate-300 bg-slate-50 p-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setReverseUnit('mm')}
                      className={`min-h-[34px] rounded px-3 text-xs font-semibold ${
                        reverseUnit === 'mm' ? 'bg-navy-900 text-white' : 'text-slate-600'
                      }`}
                    >
                      mm
                    </button>
                    <button
                      type="button"
                      onClick={() => setReverseUnit('in')}
                      className={`min-h-[34px] rounded px-3 text-xs font-semibold ${
                        reverseUnit === 'in' ? 'bg-navy-900 text-white' : 'text-slate-600'
                      }`}
                    >
                      in
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-md border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
            <span className="font-semibold text-navy-900">Material Note:</span> {mat.engineeringNote}
          </div>
        </div>

        {/* Results Column */}
        <div className="rounded-lg border border-slate-200 bg-navy-950 p-6 text-white lg:col-span-7">
          {mode === 'forward' && forwardResult ? (
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-800 pb-4">
                  <div>
                    <p className="text-xs font-medium text-teal-400">
                      {mat.name} · {forwardResult.standardName}
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-white">
                      {forwardResult.entry.gauge} Gauge Nominal Thickness
                    </h2>
                  </div>
                  <Link
                    to={`/sheet-metal-weight-calculator?material=${materialId}&gauge=${forwardResult.entry.gauge}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-500 whitespace-nowrap"
                  >
                    <span>Calculate Weight</span>
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                    <p className="text-xs text-slate-400">Thickness (Millimetres)</p>
                    <p className="mt-1.5 font-mono text-3xl font-bold text-white tabular-nums">
                      {formatNum(forwardResult.entry.mm, 3)}
                      <span className="ml-1.5 text-sm font-normal text-slate-400">mm</span>
                    </p>
                  </div>
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                    <p className="text-xs text-slate-400">Thickness (Decimal Inches)</p>
                    <p className="mt-1.5 font-mono text-3xl font-bold text-teal-400 tabular-nums">
                      {formatNum(forwardResult.entry.inches, 4)}
                      <span className="ml-1.5 text-sm font-normal text-slate-400">in</span>
                    </p>
                  </div>
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                    <p className="text-xs text-slate-400">Microns / Mils (Thou)</p>
                    <p className="mt-1.5 font-mono text-xl font-semibold text-white tabular-nums">
                      {forwardResult.microns.toLocaleString()} µm
                      <span className="mx-2 text-slate-500">/</span>
                      {formatNum(forwardResult.mils, 1)} mil
                    </p>
                  </div>
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                    <p className="text-xs text-slate-400">Nearest Fractional Inch</p>
                    <p className="mt-1.5 font-mono text-xl font-semibold text-white tabular-nums">
                      {forwardResult.nearestFraction}
                    </p>
                  </div>
                </div>

                {/* Scaled Visual Thickness Bar */}
                <div className="mt-6 rounded-md border border-navy-800 bg-navy-900 p-4">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>Cross-Section Scale (Relative to 6.5 mm / 0.256&quot; max)</span>
                    <span className="font-mono tabular-nums">
                      {formatNum(forwardResult.entry.mm, 3)} mm
                    </span>
                  </div>
                  <div className="mt-3 h-5 w-full overflow-hidden rounded bg-navy-950 p-1">
                    <div
                      className="h-full rounded-sm bg-teal-500 transition-all duration-150"
                      style={{
                        width: `${Math.min(100, Math.max(2, (forwardResult.entry.mm / 6.5) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2 border-t border-navy-800 pt-4 text-xs text-slate-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <p>
                  Reference Authority: {forwardResult.authority}. Nominal gauge thicknesses are theoretical references; verify commercial mill tolerances before fabrication.
                </p>
              </div>
            </div>
          ) : reverseResult ? (
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-800 pb-4">
                  <div>
                    <p className="text-xs font-medium text-teal-400">
                      Reverse Thickness Match · {dataset.shortName}
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-white">
                      Closest Match: {reverseResult.closest.gauge} Gauge
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-400">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Matched in {dataset.shortName}</span>
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                    <p className="text-xs text-slate-400">Closest Gauge Nominal</p>
                    <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                      {reverseResult.closest.gauge} ga
                    </p>
                    <p className="mt-1 font-mono text-xs text-teal-400 tabular-nums">
                      {formatNum(reverseResult.closest.mm, 3)} mm · {formatNum(reverseResult.closest.inches, 4)} in
                    </p>
                  </div>
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                    <p className="text-xs text-slate-400">Variance from Nominal</p>
                    <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                      {reverseResult.deltaMm >= 0 ? '+' : ''}
                      {formatNum(reverseResult.deltaMm, 3)} mm
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                      {reverseResult.deltaPercent >= 0 ? '+' : ''}
                      {formatNum(reverseResult.deltaPercent, 2)}% ({reverseResult.deltaInches >= 0 ? '+' : ''}
                      {formatNum(reverseResult.deltaInches, 4)} in)
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-3.5">
                    <p className="text-xs text-slate-400">Next Thicker Gauge</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                      {reverseResult.thickerNeighbor
                        ? `${reverseResult.thickerNeighbor.gauge} ga (${formatNum(reverseResult.thickerNeighbor.mm, 3)} mm / ${formatNum(reverseResult.thickerNeighbor.inches, 4)} in)`
                        : 'Heaviest gauge in table'}
                    </p>
                  </div>
                  <div className="rounded-md border border-navy-800 bg-navy-900 p-3.5">
                    <p className="text-xs text-slate-400">Next Thinner Gauge</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                      {reverseResult.thinnerNeighbor
                        ? `${reverseResult.thinnerNeighbor.gauge} ga (${formatNum(reverseResult.thinnerNeighbor.mm, 3)} mm / ${formatNum(reverseResult.thinnerNeighbor.inches, 4)} in)`
                        : 'Thinnest gauge in table'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-navy-800 pt-4 text-xs text-slate-400">
                <span>
                  Input: {formatNum(reverseResult.inputMm, 3)} mm ({formatNum(reverseResult.inputInches, 4)} in)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setGaugeNum(reverseResult.closest.gauge);
                    setMode('forward');
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-teal-400 hover:text-teal-300"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect {reverseResult.closest.gauge} ga details</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[260px] items-center justify-center text-center text-sm text-slate-400">
              Enter a positive thickness value in millimetres or inches to match the closest gauge in {dataset.shortName}.
            </div>
          )}
        </div>
      </section>

      {/* Complete Active Standard Table */}
      <section aria-labelledby="active-std-table-heading" className="mt-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="active-std-table-heading" className="text-xl font-bold text-navy-900">
              {dataset.name} Reference Table
            </h2>
            <p className="mt-1 text-sm text-slate-600">{dataset.description}</p>
          </div>
          <span className="font-mono text-xs text-slate-500 shrink-0">
            Click any row to load into calculator
          </span>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
              <tr>
                <th className="px-4 py-3">Gauge</th>
                <th className="px-4 py-3 text-right">Thickness (mm)</th>
                <th className="px-4 py-3 text-right">Thickness (in)</th>
                <th className="px-4 py-3 text-right">Microns (µm)</th>
                <th className="px-4 py-3 text-right">Areal Weight ({mat.shortName})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dataset.entries.map((entry) => {
                const isSelected = entry.gauge === activeHighlightGauge;
                const arealKgM2 = (entry.mm / 1000) * mat.defaultDensityKgM3;
                return (
                  <tr
                    key={entry.gauge}
                    onClick={() => {
                      setGaugeNum(entry.gauge);
                      setMode('forward');
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-teal-50/80 font-semibold' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-4 py-2.5 font-mono text-navy-900 tabular-nums">
                      {entry.gauge} ga
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-navy-900">
                      {entry.mm.toFixed(3)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                      {entry.inches.toFixed(4)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600">
                      {Math.round(entry.mm * 1000).toLocaleString()}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600">
                      {arealKgM2.toFixed(2)} kg/m²
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <AdSlot slotId="gauge-calc-bottom" format="leaderboard" />

      {/* FAQ Section */}
      <section aria-labelledby="gc-faq-heading" className="mt-10">
        <h2 id="gc-faq-heading" className="text-xl font-bold text-navy-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {FAQS.map((faq) => (
            <div key={faq.question} className="p-5">
              <h3 className="text-base font-semibold text-navy-900">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools
        paths={[
          '/sheet-metal-weight-calculator',
          '/thickness-converter',
          '/gauge-to-mm-chart',
          '/steel-gauge-chart',
          '/stainless-steel-gauge-chart',
          '/aluminium-gauge-chart',
        ]}
      />

      <AffiliateSection toolKey="gauge-calculator" maxItems={3} />
    </div>
  );
}
