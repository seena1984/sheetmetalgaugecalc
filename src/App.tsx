import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { RegionProvider } from './context/RegionContext';
import { AreaCalculatorPage } from './pages/AreaCalculatorPage';
import {
  AboutPage,
  AffiliateDisclosurePage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/CompanyAndLegalPages';
import { EngineeringGuidesPage } from './pages/EngineeringGuidesPage';
import { GaugeCalculatorPage } from './pages/GaugeCalculatorPage';
import { HomePage } from './pages/HomePage';
import { MaterialComparisonPage } from './pages/MaterialComparisonPage';
import {
  AluminiumGaugeChartPage,
  GalvanizedGaugeChartPage,
  GaugeToInchChartPage,
  GaugeToMmChartPage,
  SheetWeightReferencePage,
  StainlessGaugeChartPage,
  SteelGaugeChartPage,
} from './pages/ReferenceChartsPages';
import { ThicknessConverterPage } from './pages/ThicknessConverterPage';
import { WeightCalculatorPage } from './pages/WeightCalculatorPage';

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold text-teal-700">404 · Page Not Found</p>
      <h1 className="mt-2 text-3xl font-bold text-navy-900">Engineering Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-600">
        The requested calculator or reference chart URL could not be located.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[42px] items-center rounded-md bg-navy-900 px-5 py-2 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Return Home
        </Link>
        <Link
          to="/sheet-metal-gauge-calculator"
          className="inline-flex min-h-[42px] items-center rounded-md border border-slate-300 px-5 py-2 text-sm font-semibold text-navy-900 hover:bg-slate-50"
        >
          Gauge Calculator
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RegionProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sheet-metal-gauge-calculator" element={<GaugeCalculatorPage />} />
            <Route path="/sheet-metal-weight-calculator" element={<WeightCalculatorPage />} />
            <Route path="/thickness-converter" element={<ThicknessConverterPage />} />
            <Route path="/area-calculator" element={<AreaCalculatorPage />} />
            <Route path="/material-comparison" element={<MaterialComparisonPage />} />
            <Route path="/steel-gauge-chart" element={<SteelGaugeChartPage />} />
            <Route path="/stainless-steel-gauge-chart" element={<StainlessGaugeChartPage />} />
            <Route path="/aluminium-gauge-chart" element={<AluminiumGaugeChartPage />} />
            <Route path="/galvanized-steel-gauge-chart" element={<GalvanizedGaugeChartPage />} />
            <Route path="/gauge-to-mm-chart" element={<GaugeToMmChartPage />} />
            <Route path="/gauge-to-inch-chart" element={<GaugeToInchChartPage />} />
            <Route path="/sheet-metal-weight-reference" element={<SheetWeightReferencePage />} />
            <Route path="/engineering-guides" element={<EngineeringGuidesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/affiliate-disclosure" element={<AffiliateDisclosurePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </RegionProvider>
  );
}
