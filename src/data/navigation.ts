export interface NavItem {
  title: string;
  path: string;
  description: string;
  group: 'Calculators' | 'Reference Charts' | 'Guides' | 'Company & Legal';
  keywords: string[];
}

export const SITE_ROUTES: NavItem[] = [
  {
    title: 'Home',
    path: '/',
    description: 'SheetMetalGaugeCalc.com engineering calculators, gauge charts, and reference hub.',
    group: 'Calculators',
    keywords: ['home', 'sheet metal', 'calculator', 'overview'],
  },
  {
    title: 'Sheet Metal Gauge Calculator',
    path: '/sheet-metal-gauge-calculator',
    description: 'Convert gauge numbers to mm and inches or match measured thickness to the closest standard gauge.',
    group: 'Calculators',
    keywords: ['gauge', 'thickness', 'reverse lookup', 'msg', 'ussg', 'awg', 'swg', 'mm', 'inch'],
  },
  {
    title: 'Sheet Metal Weight Calculator',
    path: '/sheet-metal-weight-calculator',
    description: 'Calculate single sheet weight, total batch weight (kg & lb), and areal density by material.',
    group: 'Calculators',
    keywords: ['weight', 'kg', 'lb', 'pounds', 'density', 'mass', 'quantity', '4x8'],
  },
  {
    title: 'Thickness Converter',
    path: '/thickness-converter',
    description: 'Convert millimetres, inches, microns, mils (thou), and fractional inches with precision control.',
    group: 'Calculators',
    keywords: ['thickness', 'converter', 'mm', 'inches', 'microns', 'um', 'mils', 'decimal'],
  },
  {
    title: 'Area Calculator',
    path: '/area-calculator',
    description: 'Compute single and multi-sheet surface area in square metres, square feet, and square inches.',
    group: 'Calculators',
    keywords: ['area', 'square meter', 'square feet', 'dimensions', 'sheet size'],
  },
  {
    title: 'Material Weight Comparison',
    path: '/material-comparison',
    description: 'Compare steel, stainless, galvanized, aluminium, copper, and brass weights side-by-side.',
    group: 'Calculators',
    keywords: ['compare', 'comparison', 'aluminium vs steel', 'copper', 'brass', 'weight difference'],
  },
  {
    title: 'Steel Gauge Chart',
    path: '/steel-gauge-chart',
    description: 'Manufacturers’ Standard Gauge (MSG) thickness table for uncoated mild and carbon steel.',
    group: 'Reference Charts',
    keywords: ['steel chart', 'carbon steel', 'mild steel', 'msg', 'astm a1008'],
  },
  {
    title: 'Stainless Steel Gauge Chart',
    path: '/stainless-steel-gauge-chart',
    description: 'U.S. Standard Gauge (USSG) thickness reference for 304, 316, and 430 stainless steel.',
    group: 'Reference Charts',
    keywords: ['stainless chart', 'ussg', '304', '316', 'astm a480'],
  },
  {
    title: 'Aluminium Gauge Chart',
    path: '/aluminium-gauge-chart',
    description: 'Brown & Sharpe (AWG) thickness table for 5052, 6061, and 3003 aluminium sheet.',
    group: 'Reference Charts',
    keywords: ['aluminium', 'aluminum', 'b&s', 'awg', 'astm b209'],
  },
  {
    title: 'Galvanized Steel Gauge Chart',
    path: '/galvanized-steel-gauge-chart',
    description: 'Galvanized Sheet Gauge (GSG) thickness chart with zinc-coating allowances (ASTM A653).',
    group: 'Reference Charts',
    keywords: ['galvanized', 'gsg', 'zinc', 'hvac', 'astm a653'],
  },
  {
    title: 'Gauge-to-mm Conversion Chart',
    path: '/gauge-to-mm-chart',
    description: 'Side-by-side millimetre thickness table comparing Steel MSG, Stainless, Galvanized, Aluminium, and SWG.',
    group: 'Reference Charts',
    keywords: ['gauge to mm', 'millimetres', 'metric', 'comparison chart'],
  },
  {
    title: 'Gauge-to-Inch Conversion Chart',
    path: '/gauge-to-inch-chart',
    description: 'Side-by-side decimal inch thickness table across major North American and Imperial gauge systems.',
    group: 'Reference Charts',
    keywords: ['gauge to inch', 'decimal inches', 'imperial', 'chart'],
  },
  {
    title: 'Sheet Metal Weight Reference',
    path: '/sheet-metal-weight-reference',
    description: 'Areal weight (kg/m² & lb/ft²) and standard 4×8 ft sheet weights across common gauges.',
    group: 'Reference Charts',
    keywords: ['weight reference', 'lb/sqft', 'kg/m2', '4x8 weight', 'sheet table'],
  },
  {
    title: 'Engineering Guides',
    path: '/engineering-guides',
    description: 'Technical explanations on gauge standards, mill tolerances, metric vs imperial sheet sizes, and material selection.',
    group: 'Guides',
    keywords: ['guides', 'tolerances', 'standards', 'engineering', 'faq'],
  },
  {
    title: 'About Us',
    path: '/about',
    description: 'About SheetMetalGaugeCalc.com, engineering standards methodology, and accuracy commitments.',
    group: 'Company & Legal',
    keywords: ['about', 'methodology', 'sources'],
  },
  {
    title: 'Contact Us',
    path: '/contact',
    description: 'Send technical feedback, dataset questions, or partnership inquiries.',
    group: 'Company & Legal',
    keywords: ['contact', 'support', 'feedback'],
  },
  {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    description: 'Privacy, cookies, analytics, and advertising disclosure for SheetMetalGaugeCalc.com.',
    group: 'Company & Legal',
    keywords: ['privacy', 'cookies', 'adsense', 'gdpr'],
  },
  {
    title: 'Terms and Conditions',
    path: '/terms-and-conditions',
    description: 'Terms of use for engineering calculators and reference tables.',
    group: 'Company & Legal',
    keywords: ['terms', 'conditions', 'legal'],
  },
  {
    title: 'Disclaimer',
    path: '/disclaimer',
    description: 'Theoretical calculation notice, mill tolerance variance, and non-certification statement.',
    group: 'Company & Legal',
    keywords: ['disclaimer', 'tolerances', 'theoretical'],
  },
  {
    title: 'Affiliate Disclosure',
    path: '/affiliate-disclosure',
    description: 'Transparent disclosure of affiliate tool recommendations for US, UK, Canada, and Australia.',
    group: 'Company & Legal',
    keywords: ['affiliate', 'disclosure', 'ftc'],
  },
];

export const HEADER_NAV_LINKS = [
  { label: 'Gauge Calc', path: '/sheet-metal-gauge-calculator' },
  { label: 'Weight Calc', path: '/sheet-metal-weight-calculator' },
  { label: 'Gauge Charts', path: '/steel-gauge-chart' },
  { label: 'Converters', path: '/thickness-converter' },
  { label: 'Guides', path: '/engineering-guides' },
];
