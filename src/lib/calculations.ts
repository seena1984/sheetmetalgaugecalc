import { GAUGE_STANDARDS, GaugeEntry } from '../data/gaugeStandards';
import { GaugeStandardId, MaterialId, MATERIALS } from '../data/materials';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type ThicknessUnit = 'mm' | 'in' | 'um' | 'mil';

export const INCH_IN_MM = 25.4;
export const METER_IN_MM = 1000;
export const FOOT_IN_METERS = 0.3048;
export const INCH_IN_METERS = 0.0254;
export const KG_TO_LB = 2.20462262185;
export const SQM_TO_SQFT = 10.7639104167;

export function toMeters(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  switch (unit) {
    case 'mm':
      return value / 1000;
    case 'cm':
      return value / 100;
    case 'm':
      return value;
    case 'in':
      return value * INCH_IN_METERS;
    case 'ft':
      return value * FOOT_IN_METERS;
  }
}

export function thicknessToMm(value: number, unit: ThicknessUnit): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  switch (unit) {
    case 'mm':
      return value;
    case 'in':
      return value * INCH_IN_MM;
    case 'um':
      return value / 1000;
    case 'mil':
      return (value / 1000) * INCH_IN_MM;
  }
}

export function mmToUnit(mm: number, unit: ThicknessUnit): number {
  if (!Number.isFinite(mm) || mm < 0) return 0;
  switch (unit) {
    case 'mm':
      return mm;
    case 'in':
      return mm / INCH_IN_MM;
    case 'um':
      return mm * 1000;
    case 'mil':
      return (mm / INCH_IN_MM) * 1000;
  }
}

export function nearestFraction64(inches: number): string {
  if (!Number.isFinite(inches) || inches <= 0) return '0"';
  const sixtyFourths = Math.round(inches * 64);
  if (sixtyFourths === 0) return '< 1/64"';
  const whole = Math.floor(sixtyFourths / 64);
  let num = sixtyFourths % 64;
  if (num === 0) return `${whole}"`;
  let den = 64;
  while (num % 2 === 0 && den > 1) {
    num /= 2;
    den /= 2;
  }
  return whole > 0 ? `${whole} ${num}/${den}"` : `${num}/${den}"`;
}

export interface GaugeLookupResult {
  standardId: GaugeStandardId;
  standardName: string;
  authority: string;
  entry: GaugeEntry;
  microns: number;
  mils: number;
  nearestFraction: string;
}

export function lookupGauge(
  standardId: GaugeStandardId,
  gaugeNumber: number
): GaugeLookupResult | null {
  const dataset = GAUGE_STANDARDS[standardId];
  const entry = dataset.entries.find((e) => e.gauge === gaugeNumber);
  if (!entry) return null;
  return {
    standardId,
    standardName: dataset.name,
    authority: dataset.authority,
    entry,
    microns: Math.round(entry.mm * 1000),
    mils: Number((entry.inches * 1000).toFixed(1)),
    nearestFraction: nearestFraction64(entry.inches),
  };
}

export interface ReverseGaugeMatch {
  standardId: GaugeStandardId;
  standardName: string;
  inputMm: number;
  inputInches: number;
  closest: GaugeEntry;
  deltaMm: number;
  deltaInches: number;
  deltaPercent: number;
  thickerNeighbor: GaugeEntry | null;
  thinnerNeighbor: GaugeEntry | null;
}

export function findClosestGauge(
  standardId: GaugeStandardId,
  thicknessValue: number,
  unit: 'mm' | 'in'
): ReverseGaugeMatch | null {
  if (!Number.isFinite(thicknessValue) || thicknessValue <= 0) return null;
  const dataset = GAUGE_STANDARDS[standardId];
  const inputMm = unit === 'mm' ? thicknessValue : thicknessValue * INCH_IN_MM;
  const inputInches = unit === 'in' ? thicknessValue : thicknessValue / INCH_IN_MM;

  let bestIdx = 0;
  let minDiff = Infinity;

  dataset.entries.forEach((entry, idx) => {
    const diff = Math.abs(entry.mm - inputMm);
    if (diff < minDiff) {
      minDiff = diff;
      bestIdx = idx;
    }
  });

  const closest = dataset.entries[bestIdx];
  const deltaMm = inputMm - closest.mm;
  const deltaInches = inputInches - closest.inches;
  const deltaPercent = ((inputMm - closest.mm) / closest.mm) * 100;

  return {
    standardId,
    standardName: dataset.name,
    inputMm,
    inputInches,
    closest,
    deltaMm,
    deltaInches,
    deltaPercent,
    thickerNeighbor: bestIdx > 0 ? dataset.entries[bestIdx - 1] : null,
    thinnerNeighbor: bestIdx < dataset.entries.length - 1 ? dataset.entries[bestIdx + 1] : null,
  };
}

export interface AreaCalculationInput {
  length: number;
  width: number;
  lengthUnit: LengthUnit;
  widthUnit: LengthUnit;
  quantity: number;
}

export interface AreaCalculationResult {
  singleSheetSqMeters: number;
  singleSheetSqFeet: number;
  singleSheetSqInches: number;
  singleSheetSqCm: number;
  totalSqMeters: number;
  totalSqFeet: number;
  lengthMeters: number;
  widthMeters: number;
  quantity: number;
}

export function calculateSheetArea(input: AreaCalculationInput): AreaCalculationResult {
  const qty = Math.max(1, Math.floor(Number.isFinite(input.quantity) ? input.quantity : 1));
  const lengthM = toMeters(input.length, input.lengthUnit);
  const widthM = toMeters(input.width, input.widthUnit);
  const singleSqM = lengthM * widthM;
  const singleSqFt = singleSqM * SQM_TO_SQFT;

  return {
    singleSheetSqMeters: singleSqM,
    singleSheetSqFeet: singleSqFt,
    singleSheetSqInches: singleSqFt * 144,
    singleSheetSqCm: singleSqM * 10000,
    totalSqMeters: singleSqM * qty,
    totalSqFeet: singleSqFt * qty,
    lengthMeters: lengthM,
    widthMeters: widthM,
    quantity: qty,
  };
}

export interface WeightCalculationInput {
  materialId: MaterialId;
  densityKgM3?: number;
  thicknessMm: number;
  length: number;
  width: number;
  lengthUnit: LengthUnit;
  widthUnit: LengthUnit;
  quantity: number;
}

export interface WeightCalculationResult {
  materialId: MaterialId;
  materialName: string;
  densityKgM3: number;
  thicknessMm: number;
  thicknessInches: number;
  areaSqMeters: number;
  areaSqFeet: number;
  totalAreaSqMeters: number;
  totalAreaSqFeet: number;
  weightPerSheetKg: number;
  weightPerSheetLb: number;
  totalWeightKg: number;
  totalWeightLb: number;
  weightPerSqMeterKg: number;
  weightPerSqFootLb: number;
  quantity: number;
}

export function calculateSheetWeight(input: WeightCalculationInput): WeightCalculationResult {
  const mat = MATERIALS[input.materialId];
  const density =
    input.densityKgM3 && Number.isFinite(input.densityKgM3) && input.densityKgM3 > 0
      ? input.densityKgM3
      : mat.defaultDensityKgM3;
  const thicknessMm = Number.isFinite(input.thicknessMm) && input.thicknessMm > 0 ? input.thicknessMm : 0;
  const thicknessM = thicknessMm / 1000;
  const thicknessInches = thicknessMm / INCH_IN_MM;

  const area = calculateSheetArea({
    length: input.length,
    width: input.width,
    lengthUnit: input.lengthUnit,
    widthUnit: input.widthUnit,
    quantity: input.quantity,
  });

  // Weight = Area (m²) × Thickness (m) × Density (kg/m³)
  const weightPerSqMeterKg = thicknessM * density;
  const weightPerSqFootLb = (weightPerSqMeterKg * KG_TO_LB) / SQM_TO_SQFT;

  const weightPerSheetKg = area.singleSheetSqMeters * thicknessM * density;
  const totalWeightKg = weightPerSheetKg * area.quantity;

  return {
    materialId: input.materialId,
    materialName: mat.name,
    densityKgM3: density,
    thicknessMm,
    thicknessInches,
    areaSqMeters: area.singleSheetSqMeters,
    areaSqFeet: area.singleSheetSqFeet,
    totalAreaSqMeters: area.totalSqMeters,
    totalAreaSqFeet: area.totalSqFeet,
    weightPerSheetKg,
    weightPerSheetLb: weightPerSheetKg * KG_TO_LB,
    totalWeightKg,
    totalWeightLb: totalWeightKg * KG_TO_LB,
    weightPerSqMeterKg,
    weightPerSqFootLb,
    quantity: area.quantity,
  };
}

export interface MaterialComparisonRow {
  materialId: MaterialId;
  materialName: string;
  shortName: string;
  standardUsed: string;
  densityKgM3: number;
  thicknessMm: number;
  thicknessInches: number;
  weightPerSheetKg: number;
  weightPerSheetLb: number;
  totalWeightKg: number;
  totalWeightLb: number;
  weightPerSqMeterKg: number;
  relativeToMildSteelPct: number;
  swatchHex: string;
}

export function compareMaterials(params: {
  mode: 'equal-thickness' | 'equal-gauge';
  thicknessMm: number;
  gaugeNumber: number;
  length: number;
  width: number;
  lengthUnit: LengthUnit;
  widthUnit: LengthUnit;
  quantity: number;
}): MaterialComparisonRow[] {
  const materialOrder: MaterialId[] = [
    'mild-steel',
    'stainless-steel',
    'galvanized-steel',
    'aluminium',
    'copper',
    'brass',
  ];

  const rawRows = materialOrder.map((matId) => {
    const mat = MATERIALS[matId];
    let effectiveMm = params.thicknessMm;
    let standardUsed = 'Direct Thickness';

    if (params.mode === 'equal-gauge') {
      const std = GAUGE_STANDARDS[mat.defaultStandard];
      const entry = std.entries.find((e) => e.gauge === params.gaugeNumber);
      effectiveMm = entry ? entry.mm : params.thicknessMm;
      standardUsed = `${params.gaugeNumber} ga (${std.shortName})`;
    }

    const calc = calculateSheetWeight({
      materialId: matId,
      thicknessMm: effectiveMm,
      length: params.length,
      width: params.width,
      lengthUnit: params.lengthUnit,
      widthUnit: params.widthUnit,
      quantity: params.quantity,
    });

    return {
      materialId: matId,
      materialName: mat.name,
      shortName: mat.shortName,
      standardUsed,
      densityKgM3: calc.densityKgM3,
      thicknessMm: calc.thicknessMm,
      thicknessInches: calc.thicknessInches,
      weightPerSheetKg: calc.weightPerSheetKg,
      weightPerSheetLb: calc.weightPerSheetLb,
      totalWeightKg: calc.totalWeightKg,
      totalWeightLb: calc.totalWeightLb,
      weightPerSqMeterKg: calc.weightPerSqMeterKg,
      swatchHex: mat.swatchHex,
    };
  });

  const mildSteelRow = rawRows.find((r) => r.materialId === 'mild-steel');
  const baseline = mildSteelRow && mildSteelRow.weightPerSheetKg > 0 ? mildSteelRow.weightPerSheetKg : 1;

  return rawRows.map((row) => ({
    ...row,
    relativeToMildSteelPct: (row.weightPerSheetKg / baseline) * 100,
  }));
}

export function formatNum(value: number, decimals = 3): string {
  if (!Number.isFinite(value)) return '0';
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
