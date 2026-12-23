import { formatNum } from '../lib/calculations';

interface SheetBlueprintSvgProps {
  lengthLabel: string;
  widthLabel: string;
  thicknessMm: number;
  materialName: string;
  swatchHex: string;
}

export function SheetBlueprintSvg({
  lengthLabel,
  widthLabel,
  thicknessMm,
  materialName,
  swatchHex,
}: SheetBlueprintSvgProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-medium text-navy-900">Isometric Sheet Profile</span>
        <span className="font-mono tabular-nums">{materialName}</span>
      </div>
      <svg
        viewBox="0 0 360 175"
        role="img"
        aria-label={`Diagram of ${materialName} sheet measuring ${lengthLabel} by ${widthLabel} with ${formatNum(thicknessMm, 3)} mm thickness`}
        className="mt-3 h-auto w-full"
      >
        <defs>
          <pattern id="eng-grid" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="360" height="175" rx="6" fill="url(#eng-grid)" />

        {/* Isometric sheet top face */}
        <polygon
          points="75,52 250,32 300,98 125,120"
          fill={swatchHex}
          fillOpacity="0.22"
          stroke="#0B1F3A"
          strokeWidth="1.5"
        />
        {/* Thickness front edge */}
        <polygon
          points="75,52 125,120 125,131 75,63"
          fill={swatchHex}
          fillOpacity="0.45"
          stroke="#0B1F3A"
          strokeWidth="1.3"
        />
        {/* Thickness right edge */}
        <polygon
          points="125,120 300,98 300,109 125,131"
          fill={swatchHex}
          fillOpacity="0.35"
          stroke="#0B1F3A"
          strokeWidth="1.3"
        />

        {/* Length dimension callout */}
        <line x1="128" y1="145" x2="303" y2="123" stroke="#0F766E" strokeWidth="1.4" />
        <line x1="125" y1="136" x2="128" y2="150" stroke="#0F766E" strokeWidth="1.2" />
        <line x1="300" y1="114" x2="303" y2="128" stroke="#0F766E" strokeWidth="1.2" />
        <text
          x="218"
          y="153"
          textAnchor="middle"
          className="fill-navy-900 font-mono text-[11px] font-semibold"
        >
          L: {lengthLabel}
        </text>

        {/* Width dimension callout */}
        <line x1="60" y1="60" x2="110" y2="128" stroke="#0F766E" strokeWidth="1.4" />
        <text
          x="45"
          y="103"
          textAnchor="middle"
          className="fill-navy-900 font-mono text-[11px] font-semibold"
        >
          W: {widthLabel}
        </text>

        {/* Thickness callout */}
        <line x1="305" y1="98" x2="322" y2="98" stroke="#0B1F3A" strokeWidth="1" />
        <line x1="305" y1="109" x2="322" y2="109" stroke="#0B1F3A" strokeWidth="1" />
        <text
          x="326"
          y="107"
          className="fill-teal-700 font-mono text-[11px] font-semibold"
        >
          t = {formatNum(thicknessMm, 2)}mm
        </text>
      </svg>
    </div>
  );
}
