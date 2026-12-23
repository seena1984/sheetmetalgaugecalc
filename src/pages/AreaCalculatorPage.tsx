import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { RelatedTools } from '../components/RelatedTools';
import { SheetBlueprintSvg } from '../components/SheetBlueprintSvg';
import { usePageSeo } from '../hooks/usePageSeo';
import { calculateSheetArea, formatNum, LengthUnit } from '../lib/calculations';

const AREA_PRESETS: Array<{ label: string; length: number; width: number; unit: LengthUnit }> = [
  { label: '4 × 8 ft (US/CA)', length: 8, width: 4, unit: 'ft' },
  { label: '4 × 10 ft', length: 10, width: 4, unit: 'ft' },
  { label: '5 × 10 ft', length: 10, width: 5, unit: 'ft' },
  { label: '1220 × 2440 mm', length: 2440, width: 1220, unit: 'mm' },
  { label: '1250 × 2500 mm (UK)', length: 2500, width: 1250, unit: 'mm' },
  { label: '1200 × 2400 mm (AU)', length: 2400, width: 1200, unit: 'mm' },
  { label: '1500 × 3000 mm', length: 3000, width: 1500, unit: 'mm' },
];

export function AreaCalculatorPage() {
  usePageSeo('/area-calculator');

  const [length, setLength] = useState<string>('2440');
  const [width, setWidth] = useState<string>('1220');
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>('mm');
  const [widthUnit, setWidthUnit] = useState<LengthUnit>('mm');
  const [quantity, setQuantity] = useState<string>('1');

  const parsedL = Math.max(0, parseFloat(length) || 0);
  const parsedW = Math.max(0, parseFloat(width) || 0);
  const parsedQty = Math.max(1, Math.floor(parseFloat(quantity) || 1));

  const area = calculateSheetArea({
    length: parsedL,
    width: parsedW,
    lengthUnit,
    widthUnit,
    quantity: parsedQty,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">Metric &amp; Imperial Surface Area</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Sheet Metal Area Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Calculate single-sheet and multi-sheet surface area in square metres, square feet, square centimetres, and square inches for estimating material yield, powder coating, or sheet weight.
        </p>
      </header>

      <section aria-label="Sheet metal area calculator" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-6 lg:col-span-6">
          <div>
            <span className="block text-xs font-semibold text-navy-900">
              Standard Sheet Size Presets
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {AREA_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setLength(String(preset.length));
                    setWidth(String(preset.width));
                    setLengthUnit(preset.unit);
                    setWidthUnit(preset.unit);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-600 hover:bg-teal-50/50 hover:text-navy-900"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ac-length" className="block text-xs font-semibold text-navy-900">
                Length
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="ac-length"
                  type="number"
                  min="0"
                  step="any"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                />
                <select
                  aria-label="Length unit"
                  value={lengthUnit}
                  onChange={(e) => setLengthUnit(e.target.value as LengthUnit)}
                  className="min-h-[44px] rounded-md border border-slate-300 bg-slate-50 px-2.5 font-mono text-sm text-navy-900"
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
              <label htmlFor="ac-width" className="block text-xs font-semibold text-navy-900">
                Width
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="ac-width"
                  type="number"
                  min="0"
                  step="any"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                />
                <select
                  aria-label="Width unit"
                  value={widthUnit}
                  onChange={(e) => setWidthUnit(e.target.value as LengthUnit)}
                  className="min-h-[44px] rounded-md border border-slate-300 bg-slate-50 px-2.5 font-mono text-sm text-navy-900"
                >
                  <option value="mm">mm</option>
                  <option value="cm">cm</option>
                  <option value="m">m</option>
                  <option value="in">in</option>
                  <option value="ft">ft</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="ac-qty" className="block text-xs font-semibold text-navy-900">
              Quantity (Number of Sheets)
            </label>
            <input
              id="ac-qty"
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
            />
          </div>

          <div className="pt-2">
            <Link
              to={`/sheet-metal-weight-calculator?length=${parsedL}&width=${parsedW}&lu=${lengthUnit}&wu=${widthUnit}&qty=${parsedQty}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-600"
            >
              <span>Calculate Weight for This Sheet Size</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="rounded-lg border border-slate-200 bg-navy-950 p-6 text-white">
            <h2 className="text-lg font-bold text-white">Calculated Surface Area</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">Single Sheet (m²)</p>
                <p className="mt-1.5 font-mono text-3xl font-bold text-white tabular-nums">
                  {formatNum(area.singleSheetSqMeters, 4)}
                  <span className="ml-1.5 text-sm font-normal text-slate-400">m²</span>
                </p>
              </div>
              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">Single Sheet (ft²)</p>
                <p className="mt-1.5 font-mono text-3xl font-bold text-teal-400 tabular-nums">
                  {formatNum(area.singleSheetSqFeet, 3)}
                  <span className="ml-1.5 text-sm font-normal text-slate-400">ft²</span>
                </p>
              </div>
              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">
                  Total Area ({area.quantity} {area.quantity === 1 ? 'sheet' : 'sheets'})
                </p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-white tabular-nums">
                  {formatNum(area.totalSqMeters, 3)} m²
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                  {formatNum(area.totalSqFeet, 2)} ft² total
                </p>
              </div>
              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">Secondary Units (Single Sheet)</p>
                <p className="mt-1.5 font-mono text-sm font-semibold text-white tabular-nums">
                  {formatNum(area.singleSheetSqInches, 1)} in²
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                  {formatNum(area.singleSheetSqCm, 0)} cm²
                </p>
              </div>
            </div>
          </div>

          <SheetBlueprintSvg
            lengthLabel={`${parsedL} ${lengthUnit}`}
            widthLabel={`${parsedW} ${widthUnit}`}
            thicknessMm={1.5}
            materialName="Sheet Surface"
            swatchHex="#0D9488"
          />
        </div>
      </section>

      <AdSlot slotId="area-calc-bottom" format="leaderboard" />

      <RelatedTools
        paths={[
          '/sheet-metal-weight-calculator',
          '/material-comparison',
          '/sheet-metal-gauge-calculator',
        ]}
      />

      <AffiliateSection toolKey="area-calculator" maxItems={3} />
    </div>
  );
}
