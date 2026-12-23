import {
  ArrowRight,
  Calculator,
  FileSpreadsheet,
  Layers,
  Maximize2,
  Ruler,
  Scale,
  SlidersHorizontal,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { GAUGE_STANDARDS } from '../data/gaugeStandards';
import { MaterialId, MATERIALS, MATERIAL_LIST } from '../data/materials';
import { usePageSeo } from '../hooks/usePageSeo';
import { calculateSheetWeight, formatNum, lookupGauge } from '../lib/calculations';

export function HomePage() {
  usePageSeo('/');

  const [quickMaterial, setQuickMaterial] = useState<MaterialId>('mild-steel');
  const [quickGauge, setQuickGauge] = useState<number>(16);

  const mat = MATERIALS[quickMaterial];
  const std = GAUGE_STANDARDS[mat.defaultStandard];
  const validGaugeEntry =
    std.entries.find((e) => e.gauge === quickGauge) || std.entries[Math.floor(std.entries.length / 2)];
  const lookup = lookupGauge(mat.defaultStandard, validGaugeEntry.gauge);
  const sample4x8Weight = calculateSheetWeight({
    materialId: quickMaterial,
    thicknessMm: validGaugeEntry.mm,
    length: 8,
    width: 4,
    lengthUnit: 'ft',
    widthUnit: 'ft',
    quantity: 1,
  });

  const calculatorCards = [
    {
      title: 'Sheet Metal Gauge Calculator',
      description:
        'Convert gauge numbers to mm and inches or reverse-match measured micrometer readings to the closest standard gauge.',
      path: '/sheet-metal-gauge-calculator',
      icon: Ruler,
      meta: 'MSG · USSG · GSG · B&S · SWG',
    },
    {
      title: 'Sheet Metal Weight Calculator',
      description:
        'Compute single-sheet and batch weights in kilograms and pounds using documented material densities and custom sheet sizes.',
      path: '/sheet-metal-weight-calculator',
      icon: Scale,
      meta: 'kg · lb · kg/m² · lb/ft²',
    },
    {
      title: 'Thickness Converter',
      description:
        'Convert millimetres, decimal inches, microns, mils (thou), and fractional inches with configurable decimal precision.',
      path: '/thickness-converter',
      icon: SlidersHorizontal,
      meta: 'mm · in · µm · mils',
    },
    {
      title: 'Sheet Metal Area Calculator',
      description:
        'Calculate single and multi-sheet surface area in square metres, square feet, and square inches with standard sheet presets.',
      path: '/area-calculator',
      icon: Maximize2,
      meta: 'm² · ft² · Stock Presets',
    },
    {
      title: 'Material Weight Comparison',
      description:
        'Compare mild steel, stainless steel, galvanized, aluminium, copper, and brass side-by-side at identical dimensions.',
      path: '/material-comparison',
      icon: Layers,
      meta: '6 Metals Side-by-Side',
    },
  ];

  const chartLinks = [
    {
      title: 'Mild / Carbon Steel Gauge Chart',
      standard: 'Manufacturers’ Standard Gauge (MSG)',
      path: '/steel-gauge-chart',
    },
    {
      title: 'Stainless Steel Gauge Chart',
      standard: 'U.S. Standard Gauge (USSG)',
      path: '/stainless-steel-gauge-chart',
    },
    {
      title: 'Aluminium Gauge Chart',
      standard: 'Brown & Sharpe / AWG (ASTM B209)',
      path: '/aluminium-gauge-chart',
    },
    {
      title: 'Galvanized Steel Gauge Chart',
      standard: 'Galvanized Sheet Gauge (GSG)',
      path: '/galvanized-steel-gauge-chart',
    },
    {
      title: 'Gauge-to-mm Conversion Chart',
      standard: 'Cross-Standard Metric Matrix',
      path: '/gauge-to-mm-chart',
    },
    {
      title: 'Gauge-to-Inch Conversion Chart',
      standard: 'Cross-Standard Imperial Matrix',
      path: '/gauge-to-inch-chart',
    },
    {
      title: 'Sheet Metal Weight Reference',
      standard: 'Areal Weight & 4×8 ft Sheet Tables',
      path: '/sheet-metal-weight-reference',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-navy-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-wide text-teal-400">
                  ASTM &amp; BS Engineering Reference · US · UK · Canada · Australia
                </p>
                <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                  Precision Sheet Metal Gauge, Weight &amp; Thickness Calculators
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                  Convert sheet metal gauges across verified material-specific standards, estimate theoretical sheet weights in kilograms and pounds, and verify metric-to-imperial thicknesses without mixing incompatible gauge tables.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/sheet-metal-gauge-calculator"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500 whitespace-nowrap"
                  >
                    <Calculator className="h-4 w-4" aria-hidden="true" />
                    <span>Open Gauge Calculator</span>
                  </Link>
                  <Link
                    to="/sheet-metal-weight-calculator"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-navy-700 bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-teal-500 hover:bg-navy-800 whitespace-nowrap"
                  >
                    <Scale className="h-4 w-4" aria-hidden="true" />
                    <span>Calculate Sheet Weight</span>
                  </Link>
                </div>
              </div>

              {/* Hero Studio Visual */}
              <div className="mt-8 overflow-hidden rounded-lg border border-navy-800 bg-navy-900">
                <img
                  src="/src/assets/images/hero_sheet_metal_bench_1797083986682.jpg"
                  alt="Brushed stainless steel, aluminium, copper, and brass sheet metal samples measured beside a precision digital micrometer"
                  referrerPolicy="no-referrer"
                  className="h-48 w-full object-cover sm:h-56"
                />
              </div>
            </div>

            {/* Interactive Quick Gauge & Weight Lookup Panel */}
            <div className="flex flex-col justify-between rounded-lg border border-navy-800 bg-navy-900 p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-navy-800 pb-3">
                  <h2 className="text-base font-semibold text-white">
                    Quick Gauge &amp; Weight Lookup
                  </h2>
                  <span className="font-mono text-xs text-teal-400">{std.shortName}</span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="quick-material"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Material
                    </label>
                    <select
                      id="quick-material"
                      value={quickMaterial}
                      onChange={(e) => {
                        const nextMat = e.target.value as MaterialId;
                        setQuickMaterial(nextMat);
                        const nextEntries =
                          GAUGE_STANDARDS[MATERIALS[nextMat].defaultStandard].entries;
                        if (!nextEntries.some((entry) => entry.gauge === quickGauge)) {
                          setQuickGauge(nextEntries[Math.floor(nextEntries.length / 2)].gauge);
                        }
                      }}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-navy-700 bg-navy-950 px-3 py-2 text-sm text-white focus:border-teal-500 focus:outline-none"
                    >
                      {MATERIAL_LIST.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quick-gauge"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Gauge Number ({std.name})
                    </label>
                    <select
                      id="quick-gauge"
                      value={validGaugeEntry.gauge}
                      onChange={(e) => setQuickGauge(Number(e.target.value))}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-navy-700 bg-navy-950 px-3 py-2 font-mono text-sm text-white focus:border-teal-500 focus:outline-none"
                    >
                      {std.entries.map((entry) => (
                        <option key={entry.gauge} value={entry.gauge}>
                          {entry.gauge} ga ({entry.mm.toFixed(3)} mm / {entry.inches.toFixed(4)} in)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-navy-800 pt-5">
                  <div className="rounded-md bg-navy-950 p-3.5">
                    <p className="text-xs text-slate-400">Thickness (mm)</p>
                    <p className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                      {formatNum(validGaugeEntry.mm, 3)}
                      <span className="ml-1 text-xs font-normal text-slate-400">mm</span>
                    </p>
                  </div>
                  <div className="rounded-md bg-navy-950 p-3.5">
                    <p className="text-xs text-slate-400">Thickness (in)</p>
                    <p className="mt-1 font-mono text-2xl font-semibold text-teal-400 tabular-nums">
                      {formatNum(validGaugeEntry.inches, 4)}
                      <span className="ml-1 text-xs font-normal text-slate-400">in</span>
                    </p>
                  </div>
                  <div className="rounded-md bg-navy-950 p-3.5">
                    <p className="text-xs text-slate-400">Areal Weight</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                      {formatNum(sample4x8Weight.weightPerSqMeterKg, 2)}
                      <span className="ml-1 text-xs font-normal text-slate-400">kg/m²</span>
                    </p>
                  </div>
                  <div className="rounded-md bg-navy-950 p-3.5">
                    <p className="text-xs text-slate-400">4 × 8 ft Sheet</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                      {formatNum(sample4x8Weight.weightPerSheetKg, 2)}
                      <span className="ml-1 text-xs font-normal text-slate-400">kg</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-navy-800 pt-4">
                <p className="text-xs leading-relaxed text-slate-400">
                  Standard: <span className="text-slate-200">{lookup?.standardName}</span> · Density:{' '}
                  <span className="font-mono text-slate-200">{mat.defaultDensityKgM3.toLocaleString()} kg/m³</span>
                </p>
                <Link
                  to={`/sheet-metal-weight-calculator?material=${quickMaterial}&gauge=${validGaugeEntry.gauge}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300"
                >
                  <span>Customize dimensions &amp; quantity in Weight Calculator</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Core Calculators Grid */}
        <section aria-labelledby="calculators-hub-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-teal-700">Engineering Suite</p>
              <h2
                id="calculators-hub-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-navy-900"
              >
                Core Sheet Metal Calculators
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              SI-verified calculations for US, UK, Canadian, and Australian standards.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {calculatorCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.path}
                  to={card.path}
                  className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-navy-900 group-hover:border-teal-200 group-hover:bg-teal-50 group-hover:text-teal-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-slate-500">{card.meta}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-navy-900 group-hover:text-teal-700">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-teal-700">
                    <span>Launch calculator</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot slotId="home-mid-leaderboard" format="leaderboard" />

        {/* Material Standards Matrix */}
        <section
          aria-labelledby="standards-matrix-heading"
          className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-teal-700">Why Gauge Tables Differ</p>
              <h2
                id="standards-matrix-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-navy-900"
              >
                Never Use One Gauge Chart for Every Metal
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Sheet metal gauge numbers are not universal linear dimensions. A 16-gauge carbon steel sheet measures <strong className="font-semibold text-navy-900">1.519 mm (0.0598 in)</strong> under Manufacturers’ Standard Gauge, whereas 16-gauge aluminium measures <strong className="font-semibold text-navy-900">1.290 mm (0.0508 in)</strong> under Brown &amp; Sharpe, and 16-gauge galvanized steel measures <strong className="font-semibold text-navy-900">1.613 mm (0.0635 in)</strong>.
              </p>
              <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
                <img
                  src="/src/assets/images/fabrication_press_brake_1797083988615.jpg"
                  alt="Stacked galvanized steel and aluminium sheets beside an industrial CNC press brake"
                  referrerPolicy="no-referrer"
                  className="h-44 w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
                    <tr>
                      <th className="px-4 py-3">Material</th>
                      <th className="px-4 py-3">Standard</th>
                      <th className="px-4 py-3 text-right">16 ga (mm)</th>
                      <th className="px-4 py-3 text-right">16 ga (in)</th>
                      <th className="px-4 py-3 text-right">Density</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MATERIAL_LIST.map((m) => {
                      const entry = GAUGE_STANDARDS[m.defaultStandard].entries.find(
                        (e) => e.gauge === 16
                      );
                      return (
                        <tr key={m.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-medium text-navy-900">{m.shortName}</td>
                          <td className="px-4 py-3 text-xs text-slate-600">
                            {GAUGE_STANDARDS[m.defaultStandard].shortName}
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums text-navy-900">
                            {entry ? entry.mm.toFixed(3) : '—'}
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700">
                            {entry ? entry.inches.toFixed(4) : '—'}
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-600">
                            {m.defaultDensityKgM3.toLocaleString()} kg/m³
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {chartLinks.map((chart) => (
                  <Link
                    key={chart.path}
                    to={chart.path}
                    className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-teal-600"
                  >
                    <div>
                      <p className="text-sm font-semibold text-navy-900">{chart.title}</p>
                      <p className="text-xs text-slate-500">{chart.standard}</p>
                    </div>
                    <FileSpreadsheet className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Metrology Showcase & Recommended Tools */}
        <section className="mt-12 grid grid-cols-1 items-center gap-8 rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src="/src/assets/images/metrology_caliper_micrometer_1797083987223.jpg"
              alt="Digital stainless vernier caliper and 0-25 mm precision micrometer on drafting surface"
              referrerPolicy="no-referrer"
              className="h-56 w-full rounded-md border border-slate-200 object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-teal-700">Shop-Floor Verification</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy-900">
              Measuring Real Sheet Tolerances
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Published gauge tables list nominal decimal thickness. Under ASTM A568, A480, and B209, commercial cold-rolled and hot-rolled sheets carry mill thickness tolerances—often ±0.002 to ±0.008 in depending on width and thickness. Always verify incoming stock with a calibrated 0.001 mm micrometer before precision laser cutting or press-brake tooling setup.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/engineering-guides"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
              >
                <span>Read Engineering Guides</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/disclaimer"
                className="inline-flex min-h-[42px] items-center rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                View Tolerance Disclaimer
              </Link>
            </div>
          </div>
        </section>

        <AffiliateSection maxItems={3} />
      </div>
    </div>
  );
}
