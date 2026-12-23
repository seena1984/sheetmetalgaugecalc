import { Info, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { RelatedTools } from '../components/RelatedTools';
import { SheetBlueprintSvg } from '../components/SheetBlueprintSvg';
import { GAUGE_STANDARDS } from '../data/gaugeStandards';
import { MaterialId, MATERIALS, MATERIAL_LIST } from '../data/materials';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  calculateSheetWeight,
  formatNum,
  INCH_IN_MM,
  LengthUnit,
} from '../lib/calculations';

const SHEET_PRESETS: Array<{
  label: string;
  length: number;
  width: number;
  unit: LengthUnit;
}> = [
  { label: '4 × 8 ft (US/CA Standard)', length: 8, width: 4, unit: 'ft' },
  { label: '4 × 10 ft', length: 10, width: 4, unit: 'ft' },
  { label: '5 × 10 ft', length: 10, width: 5, unit: 'ft' },
  { label: '1220 × 2440 mm', length: 2440, width: 1220, unit: 'mm' },
  { label: '1250 × 2500 mm (UK/EU)', length: 2500, width: 1250, unit: 'mm' },
  { label: '1200 × 2400 mm (AU Standard)', length: 2400, width: 1200, unit: 'mm' },
];

export function WeightCalculatorPage() {
  usePageSeo('/sheet-metal-weight-calculator');
  const [searchParams] = useSearchParams();

  const initialMat = (searchParams.get('material') as MaterialId) || 'mild-steel';
  const validInitialMat: MaterialId = initialMat in MATERIALS ? initialMat : 'mild-steel';

  const [materialId, setMaterialId] = useState<MaterialId>(validInitialMat);
  const [alloyId, setAlloyId] = useState<string>(MATERIALS[validInitialMat].alloyPresets[0].id);
  const [customDensity, setCustomDensity] = useState<string>(
    String(MATERIALS[validInitialMat].defaultDensityKgM3)
  );

  const [thicknessMode, setThicknessMode] = useState<'gauge' | 'direct'>('gauge');
  const [gaugeNumber, setGaugeNumber] = useState<number>(() => {
    const qGauge = Number(searchParams.get('gauge'));
    return Number.isFinite(qGauge) && qGauge > 0 ? qGauge : 16;
  });
  const [directThickness, setDirectThickness] = useState<string>('1.50');
  const [directThicknessUnit, setDirectThicknessUnit] = useState<'mm' | 'in'>('mm');

  const [length, setLength] = useState<string>(() => searchParams.get('length') || '2440');
  const [width, setWidth] = useState<string>(() => searchParams.get('width') || '1220');
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>(
    () => (searchParams.get('lu') as LengthUnit) || 'mm'
  );
  const [widthUnit, setWidthUnit] = useState<LengthUnit>(
    () => (searchParams.get('wu') as LengthUnit) || 'mm'
  );
  const [quantity, setQuantity] = useState<string>(() => searchParams.get('qty') || '1');

  const mat = MATERIALS[materialId];
  const std = GAUGE_STANDARDS[mat.defaultStandard];

  useEffect(() => {
    const valid = std.entries.some((e) => e.gauge === gaugeNumber);
    if (!valid && std.entries.length > 0) {
      setGaugeNumber(std.entries[Math.floor(std.entries.length / 2)].gauge);
    }
  }, [materialId, std.entries, gaugeNumber]);

  const handleMaterialChange = (nextMatId: MaterialId) => {
    setMaterialId(nextMatId);
    const nextMat = MATERIALS[nextMatId];
    setAlloyId(nextMat.alloyPresets[0].id);
    setCustomDensity(String(nextMat.defaultDensityKgM3));
  };

  const handleAlloyChange = (nextAlloyId: string) => {
    setAlloyId(nextAlloyId);
    const preset = mat.alloyPresets.find((a) => a.id === nextAlloyId);
    if (preset) {
      setCustomDensity(String(preset.densityKgM3));
    }
  };

  const activeGaugeEntry =
    std.entries.find((e) => e.gauge === gaugeNumber) || std.entries[0];

  const effectiveThicknessMm =
    thicknessMode === 'gauge'
      ? activeGaugeEntry.mm
      : (() => {
          const val = parseFloat(directThickness);
          if (!Number.isFinite(val) || val <= 0) return 0;
          return directThicknessUnit === 'mm' ? val : val * INCH_IN_MM;
        })();

  const parsedLength = Math.max(0, parseFloat(length) || 0);
  const parsedWidth = Math.max(0, parseFloat(width) || 0);
  const parsedQty = Math.max(1, Math.floor(parseFloat(quantity) || 1));
  const parsedDensity = parseFloat(customDensity) || mat.defaultDensityKgM3;

  const result = calculateSheetWeight({
    materialId,
    densityKgM3: parsedDensity,
    thicknessMm: effectiveThicknessMm,
    length: parsedLength,
    width: parsedWidth,
    lengthUnit,
    widthUnit,
    quantity: parsedQty,
  });

  const handleReset = () => {
    handleMaterialChange('mild-steel');
    setThicknessMode('gauge');
    setGaugeNumber(16);
    setLength('2440');
    setWidth('1220');
    setLengthUnit('mm');
    setWidthUnit('mm');
    setQuantity('1');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">
          SI Formula Engine · Weight = Area × Thickness × Density × Quantity
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Sheet Metal Weight Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Calculate single-sheet mass, total batch weight in kilograms and pounds, and areal weight (kg/m² and lb/ft²) using verified alloy densities and material-specific gauge standards.
        </p>
      </header>

      <section aria-label="Sheet metal weight calculator" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Input Controls */}
        <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-navy-900">Sheet Specifications</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-navy-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wc-material" className="block text-xs font-semibold text-navy-900">
                Material
              </label>
              <select
                id="wc-material"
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
              <label htmlFor="wc-alloy" className="block text-xs font-semibold text-navy-900">
                Alloy / Grade Preset
              </label>
              <select
                id="wc-alloy"
                value={alloyId}
                onChange={(e) => handleAlloyChange(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              >
                {mat.alloyPresets.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="wc-density" className="block text-xs font-semibold text-navy-900">
                Material Density (kg/m³)
              </label>
              <span className="font-mono text-xs text-slate-500">
                Default: {mat.defaultDensityKgM3} kg/m³
              </span>
            </div>
            <input
              id="wc-density"
              type="number"
              min="100"
              step="1"
              value={customDensity}
              onChange={(e) => setCustomDensity(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
            />
          </div>

          {/* Thickness Selection */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-navy-900">Thickness Input</span>
              <div className="flex rounded-md border border-slate-200 bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => setThicknessMode('gauge')}
                  className={`rounded px-2.5 py-1 text-xs font-medium ${
                    thicknessMode === 'gauge'
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  By Gauge
                </button>
                <button
                  type="button"
                  onClick={() => setThicknessMode('direct')}
                  className={`rounded px-2.5 py-1 text-xs font-medium ${
                    thicknessMode === 'direct'
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  Direct mm / in
                </button>
              </div>
            </div>

            {thicknessMode === 'gauge' ? (
              <div className="mt-1.5">
                <select
                  aria-label="Select gauge thickness"
                  value={activeGaugeEntry.gauge}
                  onChange={(e) => setGaugeNumber(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                >
                  {std.entries.map((entry) => (
                    <option key={entry.gauge} value={entry.gauge}>
                      {entry.gauge} ga — {entry.mm.toFixed(3)} mm ({entry.inches.toFixed(4)} in)
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-slate-500">Standard: {std.name}</p>
              </div>
            ) : (
              <div className="mt-1.5 flex gap-2">
                <input
                  type="number"
                  aria-label="Direct sheet thickness"
                  min="0.01"
                  step="any"
                  value={directThickness}
                  onChange={(e) => setDirectThickness(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                />
                <select
                  aria-label="Direct thickness unit"
                  value={directThicknessUnit}
                  onChange={(e) => setDirectThicknessUnit(e.target.value as 'mm' | 'in')}
                  className="min-h-[44px] rounded-md border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-navy-900"
                >
                  <option value="mm">mm</option>
                  <option value="in">in</option>
                </select>
              </div>
            )}
          </div>

          {/* Sheet Size Presets */}
          <div>
            <span className="block text-xs font-semibold text-navy-900">
              Standard Sheet Size Presets
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SHEET_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setLength(String(preset.length));
                    setWidth(String(preset.width));
                    setLengthUnit(preset.unit);
                    setWidthUnit(preset.unit);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-600 hover:bg-teal-50/60 hover:text-navy-900"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Length, Width, Quantity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wc-length" className="block text-xs font-semibold text-navy-900">
                Length
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="wc-length"
                  type="number"
                  min="0"
                  step="any"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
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
              <label htmlFor="wc-width" className="block text-xs font-semibold text-navy-900">
                Width
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="wc-width"
                  type="number"
                  min="0"
                  step="any"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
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
            <label htmlFor="wc-qty" className="block text-xs font-semibold text-navy-900">
              Quantity (Number of Sheets)
            </label>
            <input
              id="wc-qty"
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Outputs & Blueprint */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="rounded-lg border border-slate-200 bg-navy-950 p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-800 pb-4">
              <div>
                <p className="text-xs font-medium text-teal-400">
                  {mat.name} · {formatNum(result.thicknessMm, 3)} mm ({formatNum(result.thicknessInches, 4)} in)
                </p>
                <h2 className="mt-1 text-xl font-bold text-white">
                  Calculated Sheet Weight
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-300 tabular-nums">
                Qty: {result.quantity.toLocaleString()}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">Weight per Sheet (kg)</p>
                <p className="mt-1.5 font-mono text-3xl font-bold text-white tabular-nums">
                  {formatNum(result.weightPerSheetKg, 2)}
                  <span className="ml-1.5 text-sm font-normal text-slate-400">kg</span>
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                  {formatNum(result.weightPerSheetLb, 2)} lb per sheet
                </p>
              </div>

              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">Total Weight ({result.quantity} {result.quantity === 1 ? 'sheet' : 'sheets'})</p>
                <p className="mt-1.5 font-mono text-3xl font-bold text-teal-400 tabular-nums">
                  {formatNum(result.totalWeightKg, 2)}
                  <span className="ml-1.5 text-sm font-normal text-slate-400">kg</span>
                </p>
                <p className="mt-1 font-mono text-xs text-teal-300 tabular-nums">
                  {formatNum(result.totalWeightLb, 2)} lb total
                </p>
              </div>

              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">Weight per Square Metre</p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-white tabular-nums">
                  {formatNum(result.weightPerSqMeterKg, 3)}
                  <span className="ml-1.5 text-xs font-normal text-slate-400">kg/m²</span>
                </p>
              </div>

              <div className="rounded-md border border-navy-800 bg-navy-900 p-4">
                <p className="text-xs text-slate-400">Weight per Square Foot</p>
                <p className="mt-1.5 font-mono text-xl font-semibold text-white tabular-nums">
                  {formatNum(result.weightPerSqFootLb, 3)}
                  <span className="ml-1.5 text-xs font-normal text-slate-400">lb/ft²</span>
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-md border border-navy-800 bg-navy-900 p-4 text-xs">
              <div className="flex flex-wrap justify-between gap-2 text-slate-300">
                <span>Single Sheet Area:</span>
                <span className="font-mono tabular-nums text-white">
                  {formatNum(result.areaSqMeters, 4)} m² ({formatNum(result.areaSqFeet, 3)} ft²)
                </span>
              </div>
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-slate-300">
                <span>Formula Applied:</span>
                <span className="font-mono tabular-nums text-teal-300">
                  {formatNum(result.areaSqMeters, 3)} m² × {formatNum(result.thicknessMm / 1000, 5)} m × {result.densityKgM3} kg/m³ × {result.quantity}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 text-xs text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
              <p>
                Theoretical estimate only. Actual sheet weight varies with rolling mill thickness tolerances, surface coatings (zinc/galvanizing), and alloy composition.{' '}
                <Link to="/disclaimer" className="text-teal-400 underline">
                  Read engineering disclaimer
                </Link>
                .
              </p>
            </div>
          </div>

          <SheetBlueprintSvg
            lengthLabel={`${parsedLength} ${lengthUnit}`}
            widthLabel={`${parsedWidth} ${widthUnit}`}
            thicknessMm={result.thicknessMm}
            materialName={mat.shortName}
            swatchHex={mat.swatchHex}
          />
        </div>
      </section>

      <AdSlot slotId="weight-calc-bottom" format="leaderboard" />

      <RelatedTools
        paths={[
          '/material-comparison',
          '/sheet-metal-gauge-calculator',
          '/area-calculator',
          '/sheet-metal-weight-reference',
        ]}
      />

      <AffiliateSection toolKey="weight-calculator" maxItems={3} />
    </div>
  );
}
