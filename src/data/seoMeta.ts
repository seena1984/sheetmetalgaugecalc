export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs: Array<{ name: string; path: string }>;
  schemaType?: 'WebApplication' | 'TechArticle' | 'WebPage' | 'Dataset';
  faqs?: Array<{ question: string; answer: string }>;
}

const DOMAIN = 'https://sheetmetalgaugecalc.com';

export function getCanonicalUrl(path: string): string {
  return `${DOMAIN}${path === '/' ? '/' : path}`;
}

export const PAGE_SEO: Record<string, PageSeoConfig> = {
  '/': {
    title: 'SheetMetalGaugeCalc.com – Gauge, Weight & Thickness Calculators',
    description:
      'Precision sheet metal gauge calculator, weight estimator, thickness converter, and verified standard tables for steel, stainless, galvanized, aluminium, copper, and brass.',
    canonicalPath: '/',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    schemaType: 'WebApplication',
  },
  '/sheet-metal-gauge-calculator': {
    title: 'Sheet Metal Gauge Calculator (mm & Inches) | SheetMetalGaugeCalc',
    description:
      'Convert sheet metal gauge numbers to mm and inches or reverse-lookup measured thickness to the closest MSG, USSG, GSG, Brown & Sharpe, or SWG standard.',
    canonicalPath: '/sheet-metal-gauge-calculator',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sheet Metal Gauge Calculator', path: '/sheet-metal-gauge-calculator' },
    ],
    schemaType: 'WebApplication',
  },
  '/sheet-metal-weight-calculator': {
    title: 'Sheet Metal Weight Calculator (kg & lb) | SheetMetalGaugeCalc',
    description:
      'Calculate sheet metal weight per sheet, total batch weight in kg and lb, and areal weight using documented densities for steel, stainless, aluminium, copper, and brass.',
    canonicalPath: '/sheet-metal-weight-calculator',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sheet Metal Weight Calculator', path: '/sheet-metal-weight-calculator' },
    ],
    schemaType: 'WebApplication',
  },
  '/thickness-converter': {
    title: 'Sheet Thickness Converter (mm, Inches & Microns) | SheetMetalGaugeCalc',
    description:
      'Convert millimetres, decimal inches, microns, mils (thou), and fractional inches for sheet metal fabrication with configurable decimal precision.',
    canonicalPath: '/thickness-converter',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Thickness Converter', path: '/thickness-converter' },
    ],
    schemaType: 'WebApplication',
  },
  '/area-calculator': {
    title: 'Sheet Metal Area Calculator (m² & sq ft) | SheetMetalGaugeCalc',
    description:
      'Calculate sheet metal surface area in square metres, square feet, and square inches with standard 4x8 ft and metric sheet size presets.',
    canonicalPath: '/area-calculator',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Area Calculator', path: '/area-calculator' },
    ],
    schemaType: 'WebApplication',
  },
  '/material-comparison': {
    title: 'Sheet Metal Material Weight Comparison | SheetMetalGaugeCalc',
    description:
      'Compare mild steel, stainless steel, galvanized steel, aluminium, copper, and brass sheet weights side-by-side at identical thickness or gauge number.',
    canonicalPath: '/material-comparison',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Material Weight Comparison', path: '/material-comparison' },
    ],
    schemaType: 'WebApplication',
  },
  '/steel-gauge-chart': {
    title: 'Carbon & Mild Steel Gauge Chart (MSG) | SheetMetalGaugeCalc',
    description:
      'Complete Manufacturers’ Standard Gauge (MSG) chart for uncoated carbon and mild steel sheet in mm, inches, and kg/m² with ASTM references.',
    canonicalPath: '/steel-gauge-chart',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Steel Gauge Chart', path: '/steel-gauge-chart' },
    ],
    schemaType: 'Dataset',
  },
  '/stainless-steel-gauge-chart': {
    title: 'Stainless Steel Gauge Chart (USSG) | SheetMetalGaugeCalc',
    description:
      'U.S. Standard Gauge (USSG) thickness chart for 304, 316, and 430 stainless steel sheet in millimetres, inches, and theoretical areal weights.',
    canonicalPath: '/stainless-steel-gauge-chart',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Stainless Steel Gauge Chart', path: '/stainless-steel-gauge-chart' },
    ],
    schemaType: 'Dataset',
  },
  '/aluminium-gauge-chart': {
    title: 'Aluminium Sheet Gauge Chart (B&S / AWG) | SheetMetalGaugeCalc',
    description:
      'Brown & Sharpe (AWG) gauge thickness chart for 5052, 6061, and 3003 aluminium sheet in mm and inches, plus alloy density notes.',
    canonicalPath: '/aluminium-gauge-chart',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Aluminium Gauge Chart', path: '/aluminium-gauge-chart' },
    ],
    schemaType: 'Dataset',
  },
  '/galvanized-steel-gauge-chart': {
    title: 'Galvanized Steel Gauge Chart (GSG) | SheetMetalGaugeCalc',
    description:
      'Galvanized Sheet Gauge (GSG) thickness chart per ASTM A653 in millimetres and inches, including zinc-coating thickness allowances.',
    canonicalPath: '/galvanized-steel-gauge-chart',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Galvanized Steel Gauge Chart', path: '/galvanized-steel-gauge-chart' },
    ],
    schemaType: 'Dataset',
  },
  '/gauge-to-mm-chart': {
    title: 'Gauge to mm Conversion Chart (All Standards) | SheetMetalGaugeCalc',
    description:
      'Side-by-side sheet metal gauge to millimetre conversion table comparing Mild Steel MSG, Stainless USSG, Galvanized GSG, Aluminium AWG, and UK SWG.',
    canonicalPath: '/gauge-to-mm-chart',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gauge-to-mm Chart', path: '/gauge-to-mm-chart' },
    ],
    schemaType: 'Dataset',
  },
  '/gauge-to-inch-chart': {
    title: 'Gauge to Inch Conversion Chart (All Standards) | SheetMetalGaugeCalc',
    description:
      'Side-by-side sheet metal gauge to decimal inch conversion chart comparing Steel MSG, Stainless USSG, Galvanized GSG, Aluminium AWG, and SWG.',
    canonicalPath: '/gauge-to-inch-chart',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gauge-to-Inch Chart', path: '/gauge-to-inch-chart' },
    ],
    schemaType: 'Dataset',
  },
  '/sheet-metal-weight-reference': {
    title: 'Sheet Metal Weight Reference Chart (kg/m² & lb/ft²) | SheetMetalGaugeCalc',
    description:
      'Theoretical areal weights (kg/m² and lb/ft²) and standard 4×8 ft sheet weights across common gauges for steel, stainless, galvanized, and aluminium.',
    canonicalPath: '/sheet-metal-weight-reference',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sheet Metal Weight Reference', path: '/sheet-metal-weight-reference' },
    ],
    schemaType: 'Dataset',
  },
  '/engineering-guides': {
    title: 'Sheet Metal Engineering Guides & Standards | SheetMetalGaugeCalc',
    description:
      'Practical engineering guides covering why gauge standards differ by metal, mill tolerances, metric vs imperial sheet sizes, and weight estimation.',
    canonicalPath: '/engineering-guides',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Engineering Guides', path: '/engineering-guides' },
    ],
    schemaType: 'TechArticle',
  },
  '/about': {
    title: 'About Us | SheetMetalGaugeCalc.com',
    description:
      'Learn about SheetMetalGaugeCalc.com, our documented ASTM/BS engineering datasets, SI calculation methodology, and commitment to accuracy.',
    canonicalPath: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    schemaType: 'WebPage',
  },
  '/contact': {
    title: 'Contact Us | SheetMetalGaugeCalc.com',
    description:
      'Contact SheetMetalGaugeCalc.com for dataset verification questions, technical feedback, or engineering partnership inquiries.',
    canonicalPath: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
    schemaType: 'WebPage',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | SheetMetalGaugeCalc.com',
    description:
      'Privacy Policy detailing browser preferences, analytics, and Google AdSense advertising practices on SheetMetalGaugeCalc.com.',
    canonicalPath: '/privacy-policy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    schemaType: 'WebPage',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | SheetMetalGaugeCalc.com',
    description:
      'Terms and conditions governing the use of calculators, engineering reference tables, and technical guides on SheetMetalGaugeCalc.com.',
    canonicalPath: '/terms-and-conditions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ],
    schemaType: 'WebPage',
  },
  '/disclaimer': {
    title: 'Engineering & Calculation Disclaimer | SheetMetalGaugeCalc.com',
    description:
      'Important engineering disclaimer explaining theoretical sheet weights, manufacturing tolerances, coatings, and non-certification notice.',
    canonicalPath: '/disclaimer',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
    schemaType: 'WebPage',
  },
  '/affiliate-disclosure': {
    title: 'Affiliate Disclosure | SheetMetalGaugeCalc.com',
    description:
      'Affiliate disclosure explaining how SheetMetalGaugeCalc.com curates metrology and fabrication tools for US, UK, Canada, and Australia.',
    canonicalPath: '/affiliate-disclosure',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Affiliate Disclosure', path: '/affiliate-disclosure' },
    ],
    schemaType: 'WebPage',
  },
};
