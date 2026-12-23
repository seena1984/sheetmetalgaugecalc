import { GaugeStandardId } from './materials';

export interface GaugeEntry {
  gauge: number;
  inches: number;
  mm: number;
}

export interface GaugeStandardDataset {
  id: GaugeStandardId;
  name: string;
  shortName: string;
  authority: string;
  applicableMaterials: string;
  description: string;
  entries: GaugeEntry[];
}

const INCH_TO_MM = 25.4;

function makeEntries(rows: Array<[number, number]>): GaugeEntry[] {
  return rows.map(([gauge, inches]) => ({
    gauge,
    inches,
    mm: Number((inches * INCH_TO_MM).toFixed(4)),
  }));
}

export const GAUGE_STANDARDS: Record<GaugeStandardId, GaugeStandardDataset> = {
  MSG: {
    id: 'MSG',
    name: "Manufacturers' Standard Gauge for Sheet Steel (MSG)",
    shortName: 'MSG (Steel)',
    authority: 'ASTM A568 / A1008 / A1011 · AISI Historical Steel Table',
    applicableMaterials: 'Uncoated Hot-Rolled & Cold-Rolled Carbon / Mild Steel',
    description:
      'Established for uncoated carbon steel sheets based on an equivalent weight of 41.82 lb/ft² per inch of thickness (41.820 oz/ft²/mil equivalent). Do not substitute for galvanized or stainless steel.',
    entries: makeEntries([
      [3, 0.2391],
      [4, 0.2242],
      [5, 0.2092],
      [6, 0.1943],
      [7, 0.1793],
      [8, 0.1644],
      [9, 0.1495],
      [10, 0.1345],
      [11, 0.1196],
      [12, 0.1046],
      [13, 0.0897],
      [14, 0.0747],
      [15, 0.0673],
      [16, 0.0598],
      [17, 0.0538],
      [18, 0.0478],
      [19, 0.0418],
      [20, 0.0359],
      [21, 0.0329],
      [22, 0.0299],
      [23, 0.0269],
      [24, 0.0239],
      [25, 0.0209],
      [26, 0.0179],
      [27, 0.0164],
      [28, 0.0149],
      [29, 0.0135],
      [30, 0.012],
      [31, 0.0105],
      [32, 0.0097],
      [33, 0.009],
      [34, 0.0082],
      [35, 0.0075],
      [36, 0.0067],
    ]),
  },

  USSG: {
    id: 'USSG',
    name: 'United States Standard Gauge (USSG) for Sheet & Plate',
    shortName: 'USSG (Stainless)',
    authority: 'U.S. Act of March 3, 1893 · ASTM A480 / A240 Reference',
    applicableMaterials: 'Stainless Steel Sheet (304, 316, 430)',
    description:
      'Historical U.S. Standard Gauge derived from wrought iron / steel at 480 lb/ft³ (40 lb/ft² per inch). Remains the standard reference table for stainless steel gauge callouts in North America.',
    entries: makeEntries([
      [7, 0.1875],
      [8, 0.1719],
      [9, 0.1563],
      [10, 0.1406],
      [11, 0.125],
      [12, 0.1094],
      [13, 0.0938],
      [14, 0.0781],
      [15, 0.0703],
      [16, 0.0625],
      [17, 0.0563],
      [18, 0.05],
      [19, 0.0438],
      [20, 0.0375],
      [21, 0.0344],
      [22, 0.0313],
      [23, 0.0281],
      [24, 0.025],
      [25, 0.0219],
      [26, 0.0188],
      [27, 0.0172],
      [28, 0.0156],
      [29, 0.0141],
      [30, 0.0125],
    ]),
  },

  GSG: {
    id: 'GSG',
    name: 'Galvanized Sheet Gauge (GSG)',
    shortName: 'GSG (Galvanized)',
    authority: 'ASTM A653 / A924 · Coated Carbon Steel Sheet Standard',
    applicableMaterials: 'Hot-Dip Galvanized & Zinc-Coated Steel Sheet',
    description:
      'Accounts for the zinc coating allowance (~0.0037 in / 0.094 mm nominal over uncoated MSG steel). Widely specified in HVAC ductwork, architectural flashing, and exterior enclosures.',
    entries: makeEntries([
      [8, 0.1681],
      [9, 0.1532],
      [10, 0.1382],
      [11, 0.1233],
      [12, 0.1084],
      [13, 0.0934],
      [14, 0.0785],
      [15, 0.071],
      [16, 0.0635],
      [17, 0.0575],
      [18, 0.0516],
      [19, 0.0456],
      [20, 0.0396],
      [21, 0.0366],
      [22, 0.0336],
      [23, 0.0306],
      [24, 0.0276],
      [25, 0.0247],
      [26, 0.0217],
      [27, 0.0202],
      [28, 0.0187],
      [29, 0.0172],
      [30, 0.0157],
      [31, 0.0142],
      [32, 0.0134],
    ]),
  },

  AWG_BS: {
    id: 'AWG_BS',
    name: 'Brown & Sharpe Gauge (AWG) for Non-Ferrous Sheet',
    shortName: 'B&S / AWG (Non-Ferrous)',
    authority: 'ASTM B209 (Aluminium) · ASTM B152 (Copper) · ASTM B36 (Brass)',
    applicableMaterials: 'Aluminium, Copper, Brass & Non-Ferrous Alloys',
    description:
      'Logarithmic progression established by Brown & Sharpe in 1857. Standard non-ferrous gauge system in North America; substantially thinner than steel MSG at identical gauge numbers.',
    entries: makeEntries([
      [3, 0.2294],
      [4, 0.2043],
      [5, 0.1819],
      [6, 0.162],
      [7, 0.1443],
      [8, 0.1285],
      [9, 0.1144],
      [10, 0.1019],
      [11, 0.0907],
      [12, 0.0808],
      [13, 0.072],
      [14, 0.0641],
      [15, 0.0571],
      [16, 0.0508],
      [17, 0.0453],
      [18, 0.0403],
      [19, 0.0359],
      [20, 0.032],
      [21, 0.0285],
      [22, 0.0253],
      [23, 0.0226],
      [24, 0.0201],
      [25, 0.0179],
      [26, 0.0159],
      [27, 0.0142],
      [28, 0.0126],
      [29, 0.0113],
      [30, 0.01],
      [31, 0.0089],
      [32, 0.008],
      [33, 0.0071],
      [34, 0.0063],
    ]),
  },

  SWG: {
    id: 'SWG',
    name: 'British Standard Wire Gauge (Imperial SWG)',
    shortName: 'SWG (UK / Commonwealth)',
    authority: 'BS 3737 (Historical Imperial Standard Gauge, UK & Commonwealth)',
    applicableMaterials: 'Legacy UK, Australian & Commonwealth Sheet Specifications',
    description:
      'Legal British Imperial Standard Gauge historically used across the UK, Canada, and Australia prior to metrication (BS EN 10130 / AS/NZS 1365). Still encountered on legacy drawings and restoration work.',
    entries: makeEntries([
      [3, 0.252],
      [4, 0.232],
      [5, 0.212],
      [6, 0.192],
      [7, 0.176],
      [8, 0.16],
      [9, 0.144],
      [10, 0.128],
      [11, 0.116],
      [12, 0.104],
      [13, 0.092],
      [14, 0.08],
      [15, 0.072],
      [16, 0.064],
      [17, 0.056],
      [18, 0.048],
      [19, 0.04],
      [20, 0.036],
      [21, 0.032],
      [22, 0.028],
      [23, 0.024],
      [24, 0.022],
      [25, 0.02],
      [26, 0.018],
      [27, 0.0164],
      [28, 0.0148],
      [29, 0.0136],
      [30, 0.0124],
    ]),
  },
};

export const COMMON_GAUGE_NUMBERS = [
  7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
];
