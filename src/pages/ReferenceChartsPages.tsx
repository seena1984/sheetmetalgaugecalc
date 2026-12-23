import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AffiliateSection } from '../components/AffiliateSection';
import { GaugeChartTemplate } from '../components/GaugeChartTemplate';
import { RelatedTools } from '../components/RelatedTools';
import { COMMON_GAUGE_NUMBERS, GAUGE_STANDARDS } from '../data/gaugeStandards';
import { MATERIALS } from '../data/materials';
import { usePageSeo } from '../hooks/usePageSeo';
import { calculateSheetWeight, formatNum } from '../lib/calculations';

export function SteelGaugeChartPage() {
  return (
    <GaugeChartTemplate
      seoPath="/steel-gauge-chart"
      materialId="mild-steel"
      toolKey="steel-chart"
      pageTitle="Mild & Carbon Steel Gauge Chart (MSG)"
      subtitle="Verified Manufacturers’ Standard Gauge (MSG) thickness table for uncoated hot-rolled and cold-rolled carbon steel sheets in millimetres, inches, and theoretical sheet weights."
      explanationParagraphs={[
        'Uncoated carbon and mild steel sheet in North America follows the Manufacturers’ Standard Gauge (MSG), established by the American Iron and Steel Institute (AISI) and referenced alongside ASTM A568, ASTM A1008 (cold-rolled), and ASTM A1011 (hot-rolled) specifications.',
        'MSG was historically defined by unit weight per unit area—41.820 pounds per square foot per inch of thickness—using a steel density slightly higher than pure iron to reflect rolled sheet tolerances. For example, 16 gauge uncoated steel corresponds to 0.0598 inches (1.519 mm) and a theoretical areal weight of 11.92 kg/m² (2.44 lb/ft²).',
        'Engineers in the UK and Australia generally specify carbon steel sheet directly in millimetres (such as 1.2 mm, 1.5 mm, 2.0 mm, and 3.0 mm under BS EN 10130 or AS/NZS 1594), though legacy drawings and North American imported equipment frequently still call out MSG gauge numbers.',
      ]}
      examples={[
        {
          title: 'Example 1: 16 Gauge Mild Steel Enclosure Panel',
          detail:
            '16 ga MSG = 1.519 mm (0.0598 in). A standard 4 × 8 ft (1219 × 2438 mm, 2.973 m²) sheet weighs 2.973 × 0.001519 × 7850 = 35.45 kg (78.16 lb).',
        },
        {
          title: 'Example 2: 11 Gauge Structural Bracket Plate',
          detail:
            '11 ga MSG = 3.038 mm (0.1196 in). A 1250 × 2500 mm sheet (3.125 m²) weighs 3.125 × 0.003038 × 7850 = 74.53 kg (164.30 lb).',
        },
      ]}
      faqs={[
        {
          question: 'How thick is 16 gauge mild steel in mm and inches?',
          answer:
            'Under the Manufacturers’ Standard Gauge (MSG), 16 gauge mild steel is 1.519 mm (0.0598 inches) thick.',
        },
        {
          question: 'Is mild steel gauge the same as galvanized steel gauge?',
          answer:
            'No. Galvanized steel uses Galvanized Sheet Gauge (GSG), which is roughly 0.0037 in (0.094 mm) thicker at each gauge number to account for the protective zinc coating.',
        },
        {
          question: 'When does sheet metal become plate?',
          answer:
            'In North American practice, carbon steel under 3 gauge (~0.2391 in / 6 mm) is generally classified as sheet or strip, while 0.250 in (6.35 mm) and thicker is classified as steel plate.',
        },
      ]}
    />
  );
}

export function StainlessGaugeChartPage() {
  return (
    <GaugeChartTemplate
      seoPath="/stainless-steel-gauge-chart"
      materialId="stainless-steel"
      toolKey="stainless-chart"
      pageTitle="Stainless Steel Gauge Chart (USSG)"
      subtitle="U.S. Standard Gauge (USSG) reference chart for 304, 316, and 430 stainless steel sheets in millimetres, decimal inches, and theoretical sheet weights."
      explanationParagraphs={[
        'Stainless steel sheet gauge callouts in the United States and Canada are traditionally referenced to the United States Standard Gauge (USSG), enacted by Congress in 1893 based on 40 pounds per square foot per inch of thickness (480 lb/ft³ wrought iron baseline).',
        'Because USSG and Carbon Steel MSG have different baselines, stainless steel gauges are slightly thicker than mild steel at the same gauge number. For example, 14 gauge stainless steel (USSG) is 0.0781 in (1.984 mm), whereas 14 gauge mild steel (MSG) is 0.0747 in (1.897 mm).',
        'Modern ASTM A480 / A240 procurement encourages ordering by exact decimal thickness in inches or millimetres rather than gauge numbers. Note that austenitic 304 stainless has a nominal density of 7,930 kg/m³ and 316 stainless is approximately 8,000 kg/m³.',
      ]}
      examples={[
        {
          title: 'Example 1: 18 Gauge 304 Stainless Countertop',
          detail:
            '18 ga USSG = 1.270 mm (0.0500 in). At 7,930 kg/m³ density, areal weight is 10.07 kg/m² (2.06 lb/ft²). A 4 × 8 ft sheet weighs ~29.94 kg (66.0 lb).',
        },
        {
          title: 'Example 2: 11 Gauge Heavy Kitchen Hood Bracket',
          detail:
            '11 ga USSG = 3.175 mm (0.1250 in, exactly 1/8 inch). Areal weight is 25.18 kg/m² (5.16 lb/ft²).',
        },
      ]}
      faqs={[
        {
          question: 'How thick is 18 gauge stainless steel?',
          answer:
            'Under the U.S. Standard Gauge (USSG), 18 gauge stainless steel is 0.0500 inches (1.270 mm) thick.',
        },
        {
          question: 'Does 316 stainless steel weigh more than 304 stainless steel?',
          answer:
            'Yes, slightly. Grade 316 has a density of ~8,000 kg/m³ compared to ~7,930 kg/m³ for Grade 304—a difference of roughly 0.9%.',
        },
        {
          question: 'Why do some suppliers list 14 gauge stainless as 0.075 in instead of 0.0781 in?',
          answer:
            'Some North American distributors stock stainless rolled to Manufacturers’ Standard Gauge (0.0747–0.075 in) tolerances rather than strict historical USSG (0.0781 in). Always verify decimal thickness on mill test certificates.',
        },
      ]}
    />
  );
}

export function AluminiumGaugeChartPage() {
  return (
    <GaugeChartTemplate
      seoPath="/aluminium-gauge-chart"
      materialId="aluminium"
      toolKey="aluminium-chart"
      pageTitle="Aluminium Sheet Gauge Chart (Brown & Sharpe / AWG)"
      subtitle="Verified Brown & Sharpe (American Wire Gauge) thickness chart for 5052, 6061, and 3003 aluminium sheet in millimetres, inches, and sheet weights."
      explanationParagraphs={[
        'Aluminium, copper, and brass sheets in North America follow the Brown & Sharpe (B&S) gauge system—also known as American Wire Gauge (AWG). Unlike ferrous steel gauges, B&S uses a constant geometric ratio between consecutive gauge steps.',
        'As a result, aluminium sheet is noticeably thinner than carbon steel at the same gauge number. For instance, 16 gauge aluminium is 0.0508 in (1.290 mm), compared to 0.0598 in (1.519 mm) for 16 gauge mild steel.',
        'At roughly 2,700 kg/m³ (2,680 kg/m³ for 5052-H32 forming sheet), aluminium weighs approximately 34% as much as steel of identical thickness, making it the primary choice for aerospace panels, transport bodies, and weight-sensitive enclosures.',
      ]}
      examples={[
        {
          title: 'Example 1: 0.063" / 14 Gauge Aluminium Sign Blank',
          detail:
            '14 ga B&S = 1.628 mm (0.0641 in), often stocked commercially as 0.063" nominal sheet. A 4 × 8 ft (2.973 m²) 6061 sheet weighs 2.973 × 0.001628 × 2700 = 13.07 kg (28.8 lb).',
        },
        {
          title: 'Example 2: 20 Gauge Aluminium Flashing',
          detail:
            '20 ga B&S = 0.813 mm (0.0320 in). Areal weight is 2.19 kg/m² (0.45 lb/ft²).',
        },
      ]}
      faqs={[
        {
          question: 'How thick is 16 gauge aluminium in mm?',
          answer:
            '16 gauge aluminium under the Brown & Sharpe (AWG) standard is 1.290 mm (0.0508 inches) thick.',
        },
        {
          question: 'Why is 0.063" or 0.080" used instead of gauge numbers for aluminium?',
          answer:
            'ASTM B209 standardizes aluminium sheet by exact decimal inch or millimetre thicknesses (such as 0.032", 0.040", 0.050", 0.063", 0.080", 0.125"), which closely track even-numbered B&S gauges.',
        },
        {
          question: 'How much lighter is aluminium than steel?',
          answer:
            'At equal thickness and dimensions, aluminium (2,700 kg/m³) weighs about 34.4% as much as mild steel (7,850 kg/m³)—nearly two-thirds lighter.',
        },
      ]}
    />
  );
}

export function GalvanizedGaugeChartPage() {
  return (
    <GaugeChartTemplate
      seoPath="/galvanized-steel-gauge-chart"
      materialId="galvanized-steel"
      toolKey="galvanized-chart"
      pageTitle="Galvanized Steel Gauge Chart (GSG)"
      subtitle="ASTM A653 Galvanized Sheet Gauge (GSG) thickness chart for zinc-coated carbon steel sheet, widely used in HVAC ductwork, roofing, and outdoor enclosures."
      explanationParagraphs={[
        'Galvanized Sheet Gauge (GSG) per ASTM A653 / A924 applies to hot-dip zinc-coated carbon steel sheet. Because the zinc coating adds thickness on both faces, GSG values are approximately 0.0037 inches (0.094 mm) thicker than uncoated Manufacturers’ Standard Gauge (MSG) steel.',
        'For example, 24 gauge galvanized steel (common in residential HVAC trunk lines) has a nominal total thickness of 0.0276 in (0.701 mm), compared to 0.0239 in (0.607 mm) for uncoated 24 gauge mild steel.',
        'Coating weight designations such as G60 (0.60 oz/ft² total both sides), G90 (0.90 oz/ft²), or metric Z275 (275 g/m²) specify the zinc mass rather than the base steel gauge. Standard theoretical sheet weight calculations use 7,850 kg/m³ across the GSG thickness.',
      ]}
      examples={[
        {
          title: 'Example 1: 22 Gauge HVAC Rectangular Ductwork',
          detail:
            '22 ga GSG = 0.853 mm (0.0336 in). Areal weight is 6.70 kg/m² (1.37 lb/ft²).',
        },
        {
          title: 'Example 2: 16 Gauge Exterior Electrical Cabinet',
          detail:
            '16 ga GSG = 1.613 mm (0.0635 in). A 4 × 8 ft sheet weighs ~37.65 kg (83.0 lb).',
        },
      ]}
      faqs={[
        {
          question: 'How thick is 24 gauge galvanized steel?',
          answer:
            'Under Galvanized Sheet Gauge (GSG), 24 gauge galvanized steel is 0.0276 inches (0.701 mm) thick.',
        },
        {
          question: 'Does G90 coating change the gauge number?',
          answer:
            'No. G60 and G90 describe the zinc coating mass per square foot, while the GSG table provides the standardized total coated sheet thickness reference.',
        },
      ]}
    />
  );
}

export function GaugeToMmChartPage() {
  usePageSeo('/gauge-to-mm-chart');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">Cross-Standard Metric Comparison</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Gauge-to-mm Conversion Chart
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Side-by-side millimetre thickness table comparing Mild Steel (MSG), Stainless Steel (USSG), Galvanized Steel (GSG), Aluminium/Copper/Brass (Brown &amp; Sharpe), and British Imperial Standard Wire Gauge (SWG).
        </p>
      </header>

      <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
            <tr>
              <th className="px-4 py-3">Gauge</th>
              <th className="px-4 py-3 text-right">Mild Steel MSG (mm)</th>
              <th className="px-4 py-3 text-right">Stainless USSG (mm)</th>
              <th className="px-4 py-3 text-right">Galvanized GSG (mm)</th>
              <th className="px-4 py-3 text-right">Aluminium B&amp;S (mm)</th>
              <th className="px-4 py-3 text-right">UK SWG (mm)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COMMON_GAUGE_NUMBERS.map((g) => {
              const msg = GAUGE_STANDARDS.MSG.entries.find((e) => e.gauge === g);
              const ussg = GAUGE_STANDARDS.USSG.entries.find((e) => e.gauge === g);
              const gsg = GAUGE_STANDARDS.GSG.entries.find((e) => e.gauge === g);
              const awg = GAUGE_STANDARDS.AWG_BS.entries.find((e) => e.gauge === g);
              const swg = GAUGE_STANDARDS.SWG.entries.find((e) => e.gauge === g);
              return (
                <tr key={g} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono font-semibold text-navy-900 tabular-nums">
                    {g} ga
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-navy-900">
                    {msg ? msg.mm.toFixed(3) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                    {ussg ? ussg.mm.toFixed(3) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                    {gsg ? gsg.mm.toFixed(3) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-teal-700">
                    {awg ? awg.mm.toFixed(3) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600">
                    {swg ? swg.mm.toFixed(3) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AdSlot slotId="gauge-mm-bottom" format="leaderboard" />

      <RelatedTools
        paths={[
          '/gauge-to-inch-chart',
          '/sheet-metal-gauge-calculator',
          '/thickness-converter',
          '/steel-gauge-chart',
        ]}
      />
      <AffiliateSection toolKey="gauge-calculator" maxItems={3} />
    </div>
  );
}

export function GaugeToInchChartPage() {
  usePageSeo('/gauge-to-inch-chart');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-teal-700">Cross-Standard Imperial Comparison</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Gauge-to-Inch Conversion Chart
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Side-by-side decimal inch thickness chart comparing Carbon Steel (MSG), Stainless Steel (USSG), Galvanized Steel (GSG), Non-Ferrous Aluminium/Copper/Brass (B&amp;S), and British SWG.
        </p>
      </header>

      <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
            <tr>
              <th className="px-4 py-3">Gauge</th>
              <th className="px-4 py-3 text-right">Mild Steel MSG (in)</th>
              <th className="px-4 py-3 text-right">Stainless USSG (in)</th>
              <th className="px-4 py-3 text-right">Galvanized GSG (in)</th>
              <th className="px-4 py-3 text-right">Aluminium B&amp;S (in)</th>
              <th className="px-4 py-3 text-right">UK SWG (in)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COMMON_GAUGE_NUMBERS.map((g) => {
              const msg = GAUGE_STANDARDS.MSG.entries.find((e) => e.gauge === g);
              const ussg = GAUGE_STANDARDS.USSG.entries.find((e) => e.gauge === g);
              const gsg = GAUGE_STANDARDS.GSG.entries.find((e) => e.gauge === g);
              const awg = GAUGE_STANDARDS.AWG_BS.entries.find((e) => e.gauge === g);
              const swg = GAUGE_STANDARDS.SWG.entries.find((e) => e.gauge === g);
              return (
                <tr key={g} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono font-semibold text-navy-900 tabular-nums">
                    {g} ga
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-navy-900">
                    {msg ? msg.inches.toFixed(4) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                    {ussg ? ussg.inches.toFixed(4) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                    {gsg ? gsg.inches.toFixed(4) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-teal-700">
                    {awg ? awg.inches.toFixed(4) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600">
                    {swg ? swg.inches.toFixed(4) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AdSlot slotId="gauge-in-bottom" format="leaderboard" />

      <RelatedTools
        paths={[
          '/gauge-to-mm-chart',
          '/sheet-metal-gauge-calculator',
          '/thickness-converter',
          '/aluminium-gauge-chart',
        ]}
      />
      <AffiliateSection toolKey="gauge-calculator" maxItems={3} />
    </div>
  );
}

export function SheetWeightReferencePage() {
  usePageSeo('/sheet-metal-weight-reference');
  const [sheetSize, setSheetSize] = useState<'4x8' | '1250x2500'>('4x8');

  const dims =
    sheetSize === '4x8'
      ? { length: 8, width: 4, unit: 'ft' as const, label: '4 × 8 ft (1219 × 2438 mm)' }
      : { length: 2500, width: 1250, unit: 'mm' as const, label: '1250 × 2500 mm' };

  const gauges = [10, 11, 12, 14, 16, 18, 20, 22, 24, 26];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-teal-700">Theoretical Areal &amp; Full-Sheet Weights</p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Sheet Metal Weight Reference
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Quick lookup table of theoretical kg/m², lb/ft², and full-sheet weights across common gauges for Mild Steel (MSG), Stainless 304 (USSG), Galvanized (GSG), and Aluminium 6061 (B&amp;S).
          </p>
        </div>

        <div className="flex rounded-md border border-slate-200 bg-slate-100 p-1 self-start">
          <button
            type="button"
            onClick={() => setSheetSize('4x8')}
            className={`min-h-[38px] rounded px-3 text-xs font-semibold ${
              sheetSize === '4x8' ? 'bg-navy-900 text-white' : 'text-slate-600'
            }`}
          >
            4 × 8 ft
          </button>
          <button
            type="button"
            onClick={() => setSheetSize('1250x2500')}
            className={`min-h-[38px] rounded px-3 text-xs font-semibold ${
              sheetSize === '1250x2500' ? 'bg-navy-900 text-white' : 'text-slate-600'
            }`}
          >
            1250 × 2500 mm
          </button>
        </div>
      </header>

      <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-navy-900">
            <tr>
              <th className="px-4 py-3">Gauge</th>
              <th className="px-4 py-3 text-right">Mild Steel (kg)</th>
              <th className="px-4 py-3 text-right">Stainless 304 (kg)</th>
              <th className="px-4 py-3 text-right">Galvanized (kg)</th>
              <th className="px-4 py-3 text-right">Aluminium 6061 (kg)</th>
              <th className="px-4 py-3 text-right">Mild Steel (lb/ft²)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {gauges.map((g) => {
              const msEntry = GAUGE_STANDARDS.MSG.entries.find((e) => e.gauge === g)!;
              const ssEntry = GAUGE_STANDARDS.USSG.entries.find((e) => e.gauge === g)!;
              const gsEntry = GAUGE_STANDARDS.GSG.entries.find((e) => e.gauge === g)!;
              const alEntry = GAUGE_STANDARDS.AWG_BS.entries.find((e) => e.gauge === g)!;

              const msW = calculateSheetWeight({
                materialId: 'mild-steel',
                thicknessMm: msEntry.mm,
                length: dims.length,
                width: dims.width,
                lengthUnit: dims.unit,
                widthUnit: dims.unit,
                quantity: 1,
              });
              const ssW = calculateSheetWeight({
                materialId: 'stainless-steel',
                thicknessMm: ssEntry.mm,
                length: dims.length,
                width: dims.width,
                lengthUnit: dims.unit,
                widthUnit: dims.unit,
                quantity: 1,
              });
              const gsW = calculateSheetWeight({
                materialId: 'galvanized-steel',
                thicknessMm: gsEntry.mm,
                length: dims.length,
                width: dims.width,
                lengthUnit: dims.unit,
                widthUnit: dims.unit,
                quantity: 1,
              });
              const alW = calculateSheetWeight({
                materialId: 'aluminium',
                thicknessMm: alEntry.mm,
                length: dims.length,
                width: dims.width,
                lengthUnit: dims.unit,
                widthUnit: dims.unit,
                quantity: 1,
              });

              return (
                <tr key={g} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono font-semibold text-navy-900 tabular-nums">
                    {g} ga
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-navy-900">
                    {formatNum(msW.weightPerSheetKg, 2)} kg
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                    {formatNum(ssW.weightPerSheetKg, 2)} kg
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                    {formatNum(gsW.weightPerSheetKg, 2)} kg
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-teal-700">
                    {formatNum(alW.weightPerSheetKg, 2)} kg
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600">
                    {formatNum(msW.weightPerSqFootLb, 2)} lb/ft²
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Sheet size active: {dims.label}. Uses native gauge standards (MSG, USSG, GSG, B&amp;S) and densities ({MATERIALS['mild-steel'].defaultDensityKgM3} / {MATERIALS['stainless-steel'].defaultDensityKgM3} / {MATERIALS['galvanized-steel'].defaultDensityKgM3} / {MATERIALS['aluminium'].defaultDensityKgM3} kg/m³).{' '}
        <Link to="/sheet-metal-weight-calculator" className="font-medium text-teal-700 underline">
          Customize dimensions in Weight Calculator
        </Link>
        .
      </p>

      <AdSlot slotId="weight-ref-bottom" format="leaderboard" />
      <RelatedTools
        paths={[
          '/sheet-metal-weight-calculator',
          '/material-comparison',
          '/steel-gauge-chart',
          '/stainless-steel-gauge-chart',
        ]}
      />
    </div>
  );
}
