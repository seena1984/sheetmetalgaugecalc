import { useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { RelatedTools } from '../components/RelatedTools';
import { COMMON_GAUGE_NUMBERS } from '../data/gaugeStandards';
import { usePageSeo } from '../hooks/usePageSeo';
import { compareMaterials, formatNum, INCH_IN_MM, LengthUnit } from '../lib/calculations';

export function MaterialComparisonPage() {
  usePageSeo('/material-comparison');

  const [mode, setMode] = useState<'equal-thickness' | 'equal-gauge'>('equal-thickness');
  const [thicknessValue, setThicknessValue] = useState<string>('1.50');
  const [thicknessUnit, setThicknessUnit] = useState<'mm' | 'in'>('mm');
  const [gaugeNumber, setGaugeNumber] = useState<number>(16);

  const [length, setLength] = useState<string>('2440');
  const [width, setWidth] = useState<string>('1220');
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>('mm');
  const [widthUnit, setWidthUnit] = useState<LengthUnit>('mm');
  const [quantity, setQuantity] = useState<string>('1');

  const parsedThick = Math.max(0.01, parseFloat(thicknessValue) || 1.5);
  const thicknessMm = thicknessUnit === 'mm' ? parsedThick : parsedThick * INCH_IN_MM;

  const rows = compareMaterials({
    mode,
    thicknessMm,
    gaugeNumber,
    length: Math.max(0, parseFloat(length) || 0),
    width: Math.max(0, parseFloat(width) || 0),
    lengthUnit,
    widthUnit,
    quantity: Math.max(1, Math.floor(parseFloat(quantity) || 1)),
  });

  const maxWeight = Math.max(...rows.map((r) => r.totalWeightKg), 0.001);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">6-Alloy Density &amp; Gauge Matrix</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Material Weight Comparison
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Compare theoretical sheet weights across Mild Steel, Stainless Steel, Galvanized Steel, Aluminium, Copper, and Brass at identical dimensions—either by equal nominal thickness or by equal gauge number using each metal&apos;s native gauge standard.
        </p>
      </header>

      {/* Controls */}
      <section aria-label="Comparison controls" className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="block text-xs font-semibold text-navy-900">Comparison Basis</span>
            <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-md border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setMode('equal-thickness')}
                className={`min-h-[38px] rounded px-2 text-xs font-semibold ${
                  mode === 'equal-thickness' ? 'bg-navy-900 text-white' : 'text-slate-600'
                }`}
              >
                Same Thickness
              </button>
              <button
                type="button"
                onClick={() => setMode('equal-gauge')}
                className={`min-h-[38px] rounded px-2 text-xs font-semibold ${
                  mode === 'equal-gauge' ? 'bg-navy-900 text-white' : 'text-slate-600'
                }`}
              >
                Same Gauge #
              </button>
            </div>
          </div>

          {mode === 'equal-thickness' ? (
            <div>
              <label htmlFor="mc-thick" className="block text-xs font-semibold text-navy-900">
                Nominal Thickness
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="mc-thick"
                  type="number"
                  min="0.01"
                  step="any"
                  value={thicknessValue}
                  onChange={(e) => setThicknessValue(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-slate-300 px-3 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                />
                <select
                  aria-label="Thickness unit"
                  value={thicknessUnit}
                  onChange={(e) => setThicknessUnit(e.target.value as 'mm' | 'in')}
                  className="min-h-[44px] rounded-md border border-slate-300 bg-slate-50 px-2.5 font-mono text-sm text-navy-900"
                >
                  <option value="mm">mm</option>
                  <option value="in">in</option>
                </select>
              </div>
            </div>
          ) : (
            <div>
              <label htmlFor="mc-gauge" className="block text-xs font-semibold text-navy-900">
                Gauge Number (Native Standard per Metal)
              </label>
              <select
                id="mc-gauge"
                value={gaugeNumber}
                onChange={(e) => setGaugeNumber(Number(e.target.value))}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              >
                {COMMON_GAUGE_NUMBERS.map((g) => (
                  <option key={g} value={g}>
                    {g} Gauge
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="mc-length" className="block text-xs font-semibold text-navy-900">
              Length × Width
            </label>
            <div className="mt-1.5 flex gap-1.5">
              <input
                id="mc-length"
                type="number"
                min="0"
                step="any"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                aria-label="Sheet length"
                className="min-h-[44px] min-w-0 flex-1 rounded-md border border-slate-300 px-2.5 font-mono text-sm text-navy-900"
              />
              <input
                type="number"
                min="0"
                step="any"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                aria-label="Sheet width"
                className="min-h-[44px] min-w-0 flex-1 rounded-md border border-slate-300 px-2.5 font-mono text-sm text-navy-900"
              />
              <select
                aria-label="Dimensions unit"
                value={lengthUnit}
                onChange={(e) => {
                  const u = e.target.value as LengthUnit;
                  setLengthUnit(u);
                  setWidthUnit(u);
                }}
                className="min-h-[44px] shrink-0 rounded-md border border-slate-300 bg-slate-50 px-2 font-mono text-sm text-navy-900"
              >
                <option value="mm">mm</option>
                <option value="cm">cm</option>
                <option value="m">m</option>
                <option value="in">in</option>
                <option value="ft">ft</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="mc-qty" className="block text-xs font-semibold text-navy-900">
              Quantity
            </label>
            <input
              id="mc-qty"
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 px-3 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Mobile & Tablet Responsive Stacked Material Cards */}
      <section
        aria-label="Material weight comparison cards"
        className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden"
      >
        {rows.map((row) => {
          const barPct = Math.max(3, (row.totalWeightKg / maxWeight) * 100);
          return (
            <article
              key={row.materialId}
              className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 shrink-0 rounded-sm border border-slate-300"
                      style={{ backgroundColor: row.swatchHex }}
                      aria-hidden="true"
                    />
                    <h2 className="text-base font-semibold text-navy-900">{row.materialName}</h2>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{row.standardUsed}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="block text-[11px] font-medium text-slate-500">
                    vs Mild Steel
                  </span>
                  <span className="font-mono text-sm font-semibold tabular-nums text-navy-900">
                    {formatNum(row.relativeToMildSteelPct, 1)}%
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 rounded-md bg-slate-50 p-3">
                <div>
                  <span className="block text-[11px] font-medium text-slate-500">
                    Total Weight (kg)
                  </span>
                  <span className="mt-0.5 block font-mono text-lg font-bold tabular-nums text-teal-700">
                    {formatNum(row.totalWeightKg, 2)} kg
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-slate-500">
                    Total Weight (lb)
                  </span>
                  <span className="mt-0.5 block font-mono text-lg font-semibold tabular-nums text-navy-900">
                    {formatNum(row.totalWeightLb, 2)} lb
                  </span>
                </div>
              </div>

              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Weight per Sheet</dt>
                  <dd className="text-right font-mono font-semibold tabular-nums text-navy-900">
                    {formatNum(row.weightPerSheetKg, 2)} kg ({formatNum(row.weightPerSheetLb, 2)} lb)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Thickness Applied</dt>
                  <dd className="text-right font-mono tabular-nums text-slate-700">
                    {formatNum(row.thicknessMm, 3)} mm ({formatNum(row.thicknessInches, 4)} in)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Density</dt>
                  <dd className="text-right font-mono tabular-nums text-slate-700">
                    {row.densityKgM3.toLocaleString()} kg/m³
                  </dd>
                </div>
              </dl>

              <div className="mt-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Relative Weight</span>
                  <span className="font-mono tabular-nums text-slate-700">
                    {formatNum(row.relativeToMildSteelPct, 1)}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded bg-slate-100">
                  <div
                    className="h-full rounded-sm transition-all duration-150"
                    style={{
                      width: `${barPct}%`,
                      backgroundColor: row.swatchHex,
                    }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Desktop Full-Width Comparison Table (Preserved) */}
      <section aria-label="Material weight comparison results" className="mt-6 hidden overflow-x-auto rounded-lg border border-slate-200 bg-white lg:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
            <tr>
              <th className="px-4 py-3.5">Material</th>
              <th className="px-4 py-3.5">Thickness Applied</th>
              <th className="px-4 py-3.5 text-right">Density</th>
              <th className="px-4 py-3.5 text-right">Per Sheet (kg)</th>
              <th className="px-4 py-3.5 text-right">Total (kg)</th>
              <th className="px-4 py-3.5 text-right">Total (lb)</th>
              <th className="px-4 py-3.5 min-w-[170px]">Relative Weight vs Mild Steel</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const barPct = Math.max(3, (row.totalWeightKg / maxWeight) * 100);
              return (
                <tr key={row.materialId} className="hover:bg-slate-50">
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-navy-900">{row.materialName}</div>
                    <div className="text-xs text-slate-500">{row.standardUsed}</div>
                  </td>
                  <td className="px-4 py-3.5 font-mono tabular-nums text-slate-700">
                    {formatNum(row.thicknessMm, 3)} mm ({formatNum(row.thicknessInches, 4)} in)
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-600">
                    {row.densityKgM3.toLocaleString()} kg/m³
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-navy-900">
                    {formatNum(row.weightPerSheetKg, 2)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-teal-700">
                    {formatNum(row.totalWeightKg, 2)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                    {formatNum(row.totalWeightLb, 2)}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 flex-1 overflow-hidden rounded bg-slate-100">
                        <div
                          className="h-full rounded-sm transition-all duration-150"
                          style={{
                            width: `${barPct}%`,
                            backgroundColor: row.swatchHex,
                          }}
                        />
                      </div>
                      <span className="w-14 text-right font-mono text-xs tabular-nums text-slate-700">
                        {formatNum(row.relativeToMildSteelPct, 1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <AdSlot slotId="comparison-bottom" format="leaderboard" />

      <RelatedTools
        paths={[
          '/sheet-metal-weight-calculator',
          '/sheet-metal-gauge-calculator',
          '/sheet-metal-weight-reference',
        ]}
      />

      <AffiliateSection toolKey="material-comparison" maxItems={3} />
    </div>
  );
}
