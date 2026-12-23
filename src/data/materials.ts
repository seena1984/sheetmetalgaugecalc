export type MaterialId =
  | 'mild-steel'
  | 'stainless-steel'
  | 'galvanized-steel'
  | 'aluminium'
  | 'copper'
  | 'brass';

export type GaugeStandardId = 'MSG' | 'USSG' | 'GSG' | 'AWG_BS' | 'SWG';

export interface AlloyPreset {
  id: string;
  label: string;
  densityKgM3: number;
  note: string;
}

export interface MaterialSpec {
  id: MaterialId;
  name: string;
  shortName: string;
  defaultStandard: GaugeStandardId;
  supportedStandards: GaugeStandardId[];
  defaultDensityKgM3: number;
  densityRangeNote: string;
  alloyPresets: AlloyPreset[];
  referenceStandards: string;
  engineeringNote: string;
  swatchHex: string;
}

export const MATERIALS: Record<MaterialId, MaterialSpec> = {
  'mild-steel': {
    id: 'mild-steel',
    name: 'Mild / Carbon Steel',
    shortName: 'Mild Steel',
    defaultStandard: 'MSG',
    supportedStandards: ['MSG', 'SWG'],
    defaultDensityKgM3: 7850,
    densityRangeNote: '7,850 kg/m³ (0.2836 lb/in³) standard structural & sheet carbon steel.',
    alloyPresets: [
      {
        id: 'a1008-a36',
        label: 'ASTM A1008 / A36 Mild Steel',
        densityKgM3: 7850,
        note: 'Standard cold-rolled & hot-rolled carbon steel density (7,850 kg/m³).',
      },
      {
        id: 'low-carbon-1018',
        label: 'AISI 1018 Carbon Steel',
        densityKgM3: 7870,
        note: 'Nominal cold-drawn low-carbon steel density (7,870 kg/m³).',
      },
    ],
    referenceStandards: 'ASTM A1008 / A1011 / ASTM A568 · Manufacturers’ Standard Gauge (MSG)',
    engineeringNote:
      'Carbon steel sheet in North America uses the Manufacturers’ Standard Gauge (MSG), which differs from Galvanized Sheet Gauge (GSG) and Stainless Steel USSG.',
    swatchHex: '#475569',
  },
  'stainless-steel': {
    id: 'stainless-steel',
    name: 'Stainless Steel',
    shortName: 'Stainless Steel',
    defaultStandard: 'USSG',
    supportedStandards: ['USSG', 'MSG', 'SWG'],
    defaultDensityKgM3: 7930,
    densityRangeNote: '7,930 kg/m³ for Grade 304; ~8,000 kg/m³ for Grade 316; ~7,750 kg/m³ for Grade 430.',
    alloyPresets: [
      {
        id: 'ss-304',
        label: 'Grade 304 / 304L (Austenitic)',
        densityKgM3: 7930,
        note: 'Most common architectural and fabrication stainless grade (7,930 kg/m³).',
      },
      {
        id: 'ss-316',
        label: 'Grade 316 / 316L (Marine)',
        densityKgM3: 8000,
        note: 'Molybdenum-alloyed marine stainless steel (8,000 kg/m³).',
      },
      {
        id: 'ss-430',
        label: 'Grade 430 (Ferritic)',
        densityKgM3: 7750,
        note: 'Ferritic stainless steel used in appliances and trim (7,750 kg/m³).',
      },
    ],
    referenceStandards: 'ASTM A480 / A240 · U.S. Standard Gauge (USSG)',
    engineeringNote:
      'Stainless steel gauge tables traditionally follow the U.S. Standard Gauge (USSG) rather than carbon steel MSG. Some mills also quote modern ASTM A480 decimal thicknesses directly.',
    swatchHex: '#94A3B8',
  },
  'galvanized-steel': {
    id: 'galvanized-steel',
    name: 'Galvanized Steel',
    shortName: 'Galvanized Steel',
    defaultStandard: 'GSG',
    supportedStandards: ['GSG', 'SWG'],
    defaultDensityKgM3: 7850,
    densityRangeNote: '7,850 kg/m³ base steel density (zinc coating adds ~0.18–0.45 kg/m² depending on G60/G90/Z275).',
    alloyPresets: [
      {
        id: 'galv-g90',
        label: 'ASTM A653 G90 / Z275 Base Steel',
        densityKgM3: 7850,
        note: 'Uses 7,850 kg/m³ across GSG total coated nominal thickness.',
      },
      {
        id: 'galv-coated-approx',
        label: 'High-Zinc Coated Effective Avg.',
        densityKgM3: 7830,
        note: 'Slightly lower effective bulk density accounting for outer zinc layer (7,140 kg/m³).',
      },
    ],
    referenceStandards: 'ASTM A653 / A924 · Galvanized Sheet Gauge (GSG)',
    engineeringNote:
      'Galvanized Sheet Gauge (GSG) thicknesses are approximately 0.0037 in (0.094 mm) thicker than uncoated carbon steel MSG at the same gauge number to account for the zinc coating.',
    swatchHex: '#64748B',
  },
  aluminium: {
    id: 'aluminium',
    name: 'Aluminium',
    shortName: 'Aluminium',
    defaultStandard: 'AWG_BS',
    supportedStandards: ['AWG_BS', 'SWG'],
    defaultDensityKgM3: 2700,
    densityRangeNote: '2,680–2,810 kg/m³ depending on alloy (5052 = 2,680; 6061 = 2,700; 1100 = 2,710 kg/m³).',
    alloyPresets: [
      {
        id: 'al-6061',
        label: '6061-T6 Structural Aluminium',
        densityKgM3: 2700,
        note: 'Standard engineering alloy density (2,700 kg/m³).',
      },
      {
        id: 'al-5052',
        label: '5052-H32 Sheet Aluminium',
        densityKgM3: 2680,
        note: 'Preferred forming and bending sheet alloy (2,680 kg/m³).',
      },
      {
        id: 'al-1100',
        label: '1100 Commercially Pure',
        densityKgM3: 2710,
        note: 'High-ductility pure aluminium sheet (2,710 kg/m³).',
      },
      {
        id: 'al-3003',
        label: '3003-H14 General Purpose',
        densityKgM3: 2730,
        note: 'Manganese-alloyed general fabrication sheet (2,730 kg/m³).',
      },
    ],
    referenceStandards: 'ASTM B209 · Brown & Sharpe (AWG) Non-Ferrous Sheet Gauge',
    engineeringNote:
      'Aluminium sheet follows the non-ferrous Brown & Sharpe (American Wire Gauge) system, which yields thinner sections than carbon steel MSG at the same gauge number.',
    swatchHex: '#CBD5E1',
  },
  copper: {
    id: 'copper',
    name: 'Copper',
    shortName: 'Copper',
    defaultStandard: 'AWG_BS',
    supportedStandards: ['AWG_BS', 'SWG'],
    defaultDensityKgM3: 8960,
    densityRangeNote: '8,960 kg/m³ (0.3237 lb/in³) for pure electrolytic copper (C11000).',
    alloyPresets: [
      {
        id: 'cu-110',
        label: 'C11000 Electrolytic Tough Pitch',
        densityKgM3: 8960,
        note: 'Standard architectural & electrical sheet copper (8,960 kg/m³).',
      },
      {
        id: 'cu-122',
        label: 'C12200 DHP Roofing Copper',
        densityKgM3: 8940,
        note: 'Deoxidized high-phosphorus copper sheet (8,940 kg/m³).',
      },
    ],
    referenceStandards: 'ASTM B152 / B370 · Brown & Sharpe (AWG) Gauge',
    engineeringNote:
      'Copper sheet uses Brown & Sharpe (AWG) gauge numbers. In North American roofing and flashing, copper is also frequently specified by weight per square foot (e.g., 16 oz copper ≈ 0.0216 in / 0.55 mm).',
    swatchHex: '#C26A4A',
  },
  brass: {
    id: 'brass',
    name: 'Brass',
    shortName: 'Brass',
    defaultStandard: 'AWG_BS',
    supportedStandards: ['AWG_BS', 'SWG'],
    defaultDensityKgM3: 8530,
    densityRangeNote: '8,530 kg/m³ for C26000 Cartridge Brass (70% Cu / 30% Zn); ~8,470 kg/m³ for C27200.',
    alloyPresets: [
      {
        id: 'brass-c260',
        label: 'C26000 Cartridge Brass (70/30)',
        densityKgM3: 8530,
        note: 'Most widely used cold-rolled sheet brass (8,530 kg/m³).',
      },
      {
        id: 'brass-c272',
        label: 'C27200 Yellow Brass (63/37)',
        densityKgM3: 8440,
        note: 'Common architectural & hardware yellow brass (8,440 kg/m³).',
      },
    ],
    referenceStandards: 'ASTM B36 · Brown & Sharpe (AWG) Non-Ferrous Gauge',
    engineeringNote:
      'Cold-rolled brass sheet and strip follow the Brown & Sharpe (AWG) thickness progression. Always confirm mill decimal thickness on precision shim and spring applications.',
    swatchHex: '#C69F3D',
  },
};

export const MATERIAL_LIST: MaterialSpec[] = Object.values(MATERIALS);
