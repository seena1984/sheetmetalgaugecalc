export type CountryCode = 'US' | 'UK' | 'CA' | 'AU';

export interface CountryConfig {
  code: CountryCode;
  label: string;
  currencyNote: string;
  amazonProgramLabel: string;
  secondaryProgramLabel: string;
}

export const SUPPORTED_COUNTRIES: Record<CountryCode, CountryConfig> = {
  US: {
    code: 'US',
    label: 'United States',
    currencyNote: 'US Storefront (Placeholder)',
    amazonProgramLabel: 'Amazon Associates US (Placeholder)',
    secondaryProgramLabel: 'Industrial Distributor Partner US (Placeholder)',
  },
  UK: {
    code: 'UK',
    label: 'United Kingdom',
    currencyNote: 'UK Storefront (Placeholder)',
    amazonProgramLabel: 'Amazon Associates UK (Placeholder)',
    secondaryProgramLabel: 'UK Engineering Supplier Partner (Placeholder)',
  },
  CA: {
    code: 'CA',
    label: 'Canada',
    currencyNote: 'Canada Storefront (Placeholder)',
    amazonProgramLabel: 'Amazon Associates CA (Placeholder)',
    secondaryProgramLabel: 'Canadian Metalwork Partner (Placeholder)',
  },
  AU: {
    code: 'AU',
    label: 'Australia',
    currencyNote: 'Australia Storefront (Placeholder)',
    amazonProgramLabel: 'Amazon Associates AU (Placeholder)',
    secondaryProgramLabel: 'Australian Trade Supply Partner (Placeholder)',
  },
};

export type AffiliateCategory =
  | 'digital-thickness-gauge'
  | 'micrometer'
  | 'vernier-caliper'
  | 'sheet-metal-gauge-wheel'
  | 'bending-tools'
  | 'fabrication-tools'
  | 'welding-safety';

export interface AffiliateLinkSlot {
  program: 'Amazon Associates' | 'CJ Affiliate' | 'Impact' | 'Manufacturer Program';
  placeholderUrl: string;
  ctaLabel: string;
  configured: boolean;
}

export interface RecommendedProduct {
  id: string;
  category: AffiliateCategory;
  categoryLabel: string;
  title: string;
  specSummary: string;
  whyEngineersUseIt: string;
  relevantTools: string[];
  linksByCountry: Record<CountryCode, AffiliateLinkSlot>;
}

/**
 * Configurable affiliate placeholder registry.
 * Replace `placeholderUrl` and set `configured: true` once partner tracking links are approved.
 * Never displays fabricated prices, star ratings, or synthetic reviews.
 */
export const RECOMMENDED_PRODUCTS: RecommendedProduct[] = [
  {
    id: 'prod-outside-micrometer',
    category: 'micrometer',
    categoryLabel: 'Micrometers',
    title: '0–25 mm / 0–1" Digital Outside Micrometer (0.001 mm Resolution)',
    specSummary: 'Ratchet-stop thimble, carbide-tipped spindle faces, switchable mm/inch readout.',
    whyEngineersUseIt:
      'Provides repeatable thousandth-of-a-millimetre verification when distinguishing close sheet gauges (such as 18 ga vs 19 ga or 20 ga vs 21 ga).',
    relevantTools: ['gauge-calculator', 'thickness-converter', 'steel-chart', 'stainless-chart'],
    linksByCountry: {
      US: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-us-micrometer',
        ctaLabel: 'Configure US Partner Link',
        configured: false,
      },
      UK: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-uk-micrometer',
        ctaLabel: 'Configure UK Partner Link',
        configured: false,
      },
      CA: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-ca-micrometer',
        ctaLabel: 'Configure CA Partner Link',
        configured: false,
      },
      AU: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-au-micrometer',
        ctaLabel: 'Configure AU Partner Link',
        configured: false,
      },
    },
  },
  {
    id: 'prod-digital-caliper',
    category: 'vernier-caliper',
    categoryLabel: 'Vernier Calipers',
    title: '150 mm / 6" Stainless Steel Digital & Vernier Caliper',
    specSummary: 'Hardened stainless beam, IP54 coolant resistance, inside/outside/depth jaws.',
    whyEngineersUseIt:
      'Essential workshop reference for quick sheet edge thickness checks, hole diameters, and flange dimension verification.',
    relevantTools: ['gauge-calculator', 'weight-calculator', 'area-calculator', 'thickness-converter'],
    linksByCountry: {
      US: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-us-caliper',
        ctaLabel: 'Configure US Partner Link',
        configured: false,
      },
      UK: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-uk-caliper',
        ctaLabel: 'Configure UK Partner Link',
        configured: false,
      },
      CA: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-ca-caliper',
        ctaLabel: 'Configure CA Partner Link',
        configured: false,
      },
      AU: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-au-caliper',
        ctaLabel: 'Configure AU Partner Link',
        configured: false,
      },
    },
  },
  {
    id: 'prod-ultrasonic-thickness',
    category: 'digital-thickness-gauge',
    categoryLabel: 'Digital Thickness Gauges',
    title: 'Ultrasonic & Dial Sheet Thickness Gauge (Mid-Sheet Inspection)',
    specSummary: 'Non-destructive single-side or deep-throat anvil thickness measurement.',
    whyEngineersUseIt:
      'Measures centre-of-sheet thickness on large plates, HVAC ducting, and fabricated enclosures where edge calipers cannot reach.',
    relevantTools: ['weight-calculator', 'galvanized-chart', 'thickness-converter'],
    linksByCountry: {
      US: {
        program: 'Manufacturer Program',
        placeholderUrl: '#affiliate-placeholder-us-thickness-gauge',
        ctaLabel: 'Configure US Partner Link',
        configured: false,
      },
      UK: {
        program: 'Impact',
        placeholderUrl: '#affiliate-placeholder-uk-thickness-gauge',
        ctaLabel: 'Configure UK Partner Link',
        configured: false,
      },
      CA: {
        program: 'CJ Affiliate',
        placeholderUrl: '#affiliate-placeholder-ca-thickness-gauge',
        ctaLabel: 'Configure CA Partner Link',
        configured: false,
      },
      AU: {
        program: 'Manufacturer Program',
        placeholderUrl: '#affiliate-placeholder-au-thickness-gauge',
        ctaLabel: 'Configure AU Partner Link',
        configured: false,
      },
    },
  },
  {
    id: 'prod-metal-gauge-wheel',
    category: 'sheet-metal-gauge-wheel',
    categoryLabel: 'Sheet-Metal Measuring Instruments',
    title: 'Dual-Sided Stainless Sheet Metal & Wire Thickness Gauge Plate',
    specSummary: 'Laser-etched stainless steel go/no-go slot gauge for rapid shop-floor sorting.',
    whyEngineersUseIt:
      'Allows fabricators to sort unmarked offcuts by gauge number before confirming exact decimal thickness with a micrometer.',
    relevantTools: ['gauge-calculator', 'steel-chart', 'aluminium-chart', 'galvanized-chart'],
    linksByCountry: {
      US: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-us-gauge-wheel',
        ctaLabel: 'Configure US Partner Link',
        configured: false,
      },
      UK: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-uk-gauge-wheel',
        ctaLabel: 'Configure UK Partner Link',
        configured: false,
      },
      CA: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-ca-gauge-wheel',
        ctaLabel: 'Configure CA Partner Link',
        configured: false,
      },
      AU: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-au-gauge-wheel',
        ctaLabel: 'Configure AU Partner Link',
        configured: false,
      },
    },
  },
  {
    id: 'prod-hand-seamer-bender',
    category: 'bending-tools',
    categoryLabel: 'Sheet-Metal Bending Tools',
    title: 'Forged Steel Sheet Metal Hand Seamer & Box-Edge Bender',
    specSummary: '3-inch jaw width with 1/4-inch depth increments for crisp HVAC and flashing bends.',
    whyEngineersUseIt:
      'Ideal for field-forming flanges, hems, and seams in 18–26 gauge mild steel, galvanized sheet, and 5052 aluminium.',
    relevantTools: ['aluminium-chart', 'galvanized-chart', 'material-comparison', 'engineering-guides'],
    linksByCountry: {
      US: {
        program: 'Impact',
        placeholderUrl: '#affiliate-placeholder-us-seamer',
        ctaLabel: 'Configure US Partner Link',
        configured: false,
      },
      UK: {
        program: 'Impact',
        placeholderUrl: '#affiliate-placeholder-uk-seamer',
        ctaLabel: 'Configure UK Partner Link',
        configured: false,
      },
      CA: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-ca-seamer',
        ctaLabel: 'Configure CA Partner Link',
        configured: false,
      },
      AU: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-au-seamer',
        ctaLabel: 'Configure AU Partner Link',
        configured: false,
      },
    },
  },
  {
    id: 'prod-cut-gloves-safety',
    category: 'welding-safety',
    categoryLabel: 'Metalworking Safety Equipment',
    title: 'ANSI A5 / EN 388 Cut-Resistant Sheet Handling Gloves & Auto-Darkening Helmet',
    specSummary: 'Reinforced palm grip for sharp sheared sheet edges and TIG/MIG fabrication protection.',
    whyEngineersUseIt:
      'Freshly sheared or laser-cut sheet edges carry severe burr hazards; cut-rated PPE is mandatory when handling full 4×8 ft sheets.',
    relevantTools: ['weight-calculator', 'area-calculator', 'material-comparison', 'engineering-guides'],
    linksByCountry: {
      US: {
        program: 'CJ Affiliate',
        placeholderUrl: '#affiliate-placeholder-us-safety',
        ctaLabel: 'Configure US Partner Link',
        configured: false,
      },
      UK: {
        program: 'CJ Affiliate',
        placeholderUrl: '#affiliate-placeholder-uk-safety',
        ctaLabel: 'Configure UK Partner Link',
        configured: false,
      },
      CA: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-ca-safety',
        ctaLabel: 'Configure CA Partner Link',
        configured: false,
      },
      AU: {
        program: 'Amazon Associates',
        placeholderUrl: '#affiliate-placeholder-au-safety',
        ctaLabel: 'Configure AU Partner Link',
        configured: false,
      },
    },
  },
];
