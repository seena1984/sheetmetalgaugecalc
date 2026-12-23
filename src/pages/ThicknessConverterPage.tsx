import { useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { RelatedTools } from '../components/RelatedTools';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  findClosestGauge,
  formatNum,
  INCH_IN_MM,
  mmToUnit,
  nearestFraction64,
  thicknessToMm,
  ThicknessUnit,
} from '../lib/calculations';

const PRESETS_MM = [
  { label: '0.50 mm', mm: 0.5 },
  { label: '0.80 mm', mm: 0.8 },
  { label: '1.00 mm', mm: 1.0 },
  { label: '1.20 mm', mm: 1.2 },
  { label: '1.50 mm', mm: 1.5 },
  { label: '2.00 mm', mm: 2.0 },
  { label: '3.00 mm', mm: 3.0 },
  { label: '1/16 in (1.588 mm)', mm: 1.5875 },
  { label: '1/8 in (3.175 mm)', mm: 3.175 },
  { label: '3/16 in (4.763 mm)', mm: 4.7625 },
  { label: '1/4 in (6.350 mm)', mm: 6.35 },
];

export function ThicknessConverterPage() {
  usePageSeo('/thickness-converter');

  const [baseMm, setBaseMm] = useState<number>(1.5);
  const [activeField, setActiveField] = useState<ThicknessUnit>('mm');
  const [rawInput, setRawInput] = useState<string>('1.5');
  const [precision, setPrecision] = useState<number>(4);

  const handleFieldChange = (unit: ThicknessUnit, valStr: string) => {
    setActiveField(unit);
    setRawInput(valStr);
    const parsed = parseFloat(valStr);
    if (Number.isFinite(parsed) && parsed >= 0) {
      setBaseMm(thicknessToMm(parsed, unit));
    } else if (valStr === '') {
      setBaseMm(0);
    }
  };

  const getFieldValue = (unit: ThicknessUnit): string => {
    if (activeField === unit) return rawInput;
    const converted = mmToUnit(baseMm, unit);
    if (unit === 'um') return String(Number(converted.toFixed(Math.max(0, precision - 2))));
    return String(Number(converted.toFixed(precision)));
  };

  const inchesVal = baseMm / INCH_IN_MM;
  const closestMSG = baseMm > 0 ? findClosestGauge('MSG', baseMm, 'mm') : null;
  const closestUSSG = baseMm > 0 ? findClosestGauge('USSG', baseMm, 'mm') : null;
  const closestGSG = baseMm > 0 ? findClosestGauge('GSG', baseMm, 'mm') : null;
  const closestAWG = baseMm > 0 ? findClosestGauge('AWG_BS', baseMm, 'mm') : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">Exact Factor · 1 inch = 25.4 mm</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Sheet Metal Thickness Converter
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Convert millimetres, decimal inches, microns (µm), and mils (thousandths of an inch) bidirectionally with adjustable decimal precision and instant cross-standard gauge matching.
        </p>
      </header>

      <section aria-label="Thickness unit converter" className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-navy-900">Bidirectional Unit Inputs</h2>
            <p className="text-xs text-slate-500">Edit any field to update all units simultaneously.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-600">Decimal Precision:</span>
            <div className="flex rounded-md border border-slate-200 bg-slate-100 p-0.5">
              {[2, 3, 4, 5, 6].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPrecision(p)}
                  className={`min-h-[32px] rounded px-2.5 font-mono text-xs font-semibold ${
                    precision === p ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <label htmlFor="tc-mm" className="block text-xs font-semibold text-navy-900">
              Millimetres (mm)
            </label>
            <input
              id="tc-mm"
              type="number"
              min="0"
              step="any"
              value={getFieldValue('mm')}
              onChange={(e) => handleFieldChange('mm', e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-lg font-semibold text-navy-900 focus:border-teal-600 focus:outline-none"
            />
            <p className="mt-1.5 font-mono text-xs text-slate-500 tabular-nums">
              {formatNum(baseMm, precision)} mm
            </p>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <label htmlFor="tc-in" className="block text-xs font-semibold text-navy-900">
              Decimal Inches (in)
            </label>
            <input
              id="tc-in"
              type="number"
              min="0"
              step="any"
              value={getFieldValue('in')}
              onChange={(e) => handleFieldChange('in', e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-lg font-semibold text-navy-900 focus:border-teal-600 focus:outline-none"
            />
            <p className="mt-1.5 font-mono text-xs text-slate-500 tabular-nums">
              Nearest fraction: {nearestFraction64(inchesVal)}
            </p>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <label htmlFor="tc-um" className="block text-xs font-semibold text-navy-900">
              Microns / Micrometres (µm)
            </label>
            <input
              id="tc-um"
              type="number"
              min="0"
              step="any"
              value={getFieldValue('um')}
              onChange={(e) => handleFieldChange('um', e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-lg font-semibold text-navy-900 focus:border-teal-600 focus:outline-none"
            />
            <p className="mt-1.5 font-mono text-xs text-slate-500 tabular-nums">
              1 mm = 1,000 µm
            </p>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <label htmlFor="tc-mil" className="block text-xs font-semibold text-navy-900">
              Mils / Thou (0.001 in)
            </label>
            <input
              id="tc-mil"
              type="number"
              min="0"
              step="any"
              value={getFieldValue('mil')}
              onChange={(e) => handleFieldChange('mil', e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-lg font-semibold text-navy-900 focus:border-teal-600 focus:outline-none"
            />
            <p className="mt-1.5 font-mono text-xs text-slate-500 tabular-nums">
              1 in = 1,000 mil
            </p>
          </div>
        </div>

        {/* Presets */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="text-xs font-semibold text-navy-900">Quick Nominal Thickness Presets</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PRESETS_MM.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setActiveField('mm');
                  setRawInput(String(p.mm));
                  setBaseMm(p.mm);
                }}
                className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-700 hover:border-teal-600 hover:bg-teal-50/50 hover:text-navy-900"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Closest Standard Gauges Across Metals */}
      {baseMm > 0 && (
        <section aria-labelledby="closest-gauges-heading" className="mt-8">
          <h2 id="closest-gauges-heading" className="text-lg font-bold text-navy-900">
            Closest Standard Gauges for {formatNum(baseMm, precision)} mm ({formatNum(inchesVal, precision)} in)
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Mild Steel (MSG)', match: closestMSG },
              { title: 'Stainless Steel (USSG)', match: closestUSSG },
              { title: 'Galvanized Steel (GSG)', match: closestGSG },
              { title: 'Aluminium / Copper / Brass (B&S)', match: closestAWG },
            ].map(
              (item) =>
                item.match && (
                  <div
                    key={item.title}
                    className="rounded-lg border border-slate-200 bg-white p-4"
                  >
                    <p className="text-xs font-medium text-teal-700">{item.title}</p>
                    <p className="mt-1 font-mono text-2xl font-bold text-navy-900 tabular-nums">
                      {item.match.closest.gauge} ga
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-600 tabular-nums">
                      Nominal: {item.match.closest.mm.toFixed(3)} mm ({item.match.closest.inches.toFixed(4)} in)
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                      Diff: {item.match.deltaMm >= 0 ? '+' : ''}
                      {item.match.deltaMm.toFixed(3)} mm
                    </p>
                  </div>
                )
            )}
          </div>
        </section>
      )}

      <AdSlot slotId="thickness-converter-bottom" format="leaderboard" />

      <RelatedTools
        paths={[
          '/sheet-metal-gauge-calculator',
          '/sheet-metal-weight-calculator',
          '/gauge-to-mm-chart',
          '/gauge-to-inch-chart',
        ]}
      />

      <AffiliateSection toolKey="thickness-converter" maxItems={3} />
    </div>
  );
}
