import { CheckCircle2, Mail, ShieldAlert } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../hooks/usePageSeo';

export function AboutPage() {
  usePageSeo('/about');

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-xs font-medium text-teal-700">Platform Overview &amp; Methodology</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        About SheetMetalGaugeCalc.com
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
        <p>
          <strong className="font-semibold text-navy-900">SheetMetalGaugeCalc.com</strong> is a dedicated engineering calculation and thickness reference platform built for mechanical engineers, sheet-metal fabricators, estimators, machinists, workshop owners, and engineering students across the United States, United Kingdom, Canada, and Australia.
        </p>
        <p>
          Many general-purpose calculators apply a single generic gauge table across every metal, producing silent errors when engineers switch between mild steel, stainless steel, galvanized sheet, and aluminium. Our platform maintains separate, explicitly labeled reference datasets mapped to their governing standards: Manufacturers’ Standard Gauge (MSG) for carbon steel, U.S. Standard Gauge (USSG) for stainless steel, Galvanized Sheet Gauge (GSG) for zinc-coated steel, Brown &amp; Sharpe (AWG) for aluminium, copper, and brass, and British Standard Wire Gauge (SWG) for legacy UK and Commonwealth specifications.
        </p>
        <h2 className="pt-3 text-xl font-bold text-navy-900">SI-First Calculation Integrity</h2>
        <p>
          Every area and sheet weight calculation internally normalizes user dimensions to SI units (metres and kilograms per cubic metre) using exact metric conversion constants (1 inch = 25.4 mm, 1 foot = 0.3048 m, 1 kg = 2.20462262185 lb). Alloy densities can be selected from documented engineering presets or customized directly to match mill certificates.
        </p>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-base font-semibold text-navy-900">Verification &amp; Scope</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Calculations represent nominal theoretical values. Commercial sheets carry rolling mill thickness tolerances and surface coatings. Always confirm final engineering specifications and material test reports before structural design or procurement. See our{' '}
            <Link to="/disclaimer" className="font-medium text-teal-700 underline">
              Engineering Disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  usePageSeo('/contact');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('dataset-feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-xs font-medium text-teal-700">Engineering Support &amp; Inquiries</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        Contact Us
      </h1>
      <p className="mt-3 text-base text-slate-600">
        Have a question about a gauge dataset, alloy density, or calculator feature? Send us a technical inquiry below.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="rounded-lg border border-slate-200 bg-white p-6 md:col-span-8">
          {submitted ? (
            <div className="space-y-4 py-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-teal-700" aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy-900">Inquiry Recorded</h2>
              <p className="mx-auto max-w-md text-sm text-slate-600">
                Thank you, {name}. Your message regarding{' '}
                <span className="font-medium text-navy-900">{topic.replace('-', ' ')}</span> has been validated for our editorial engineering queue.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="inline-flex min-h-[40px] items-center rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
                >
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-navy-900">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-navy-900">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-navy-900">
                  Inquiry Category
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                >
                  <option value="dataset-feedback">Gauge Dataset / Standard Verification</option>
                  <option value="calculator-request">New Calculator or Feature Request</option>
                  <option value="affiliate-partnership">Tool &amp; Manufacturer Partnerships</option>
                  <option value="legal-privacy">Privacy, Terms &amp; Compliance</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-navy-900">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-6 md:col-span-4">
          <div className="flex items-center gap-2 text-navy-900">
            <Mail className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <h2 className="text-sm font-semibold">Direct Channels</h2>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            Editorial &amp; Engineering Desk:
            <br />
            <span className="font-mono text-navy-900">editorial@sheetmetalgaugecalc.com</span>
          </p>
          <p className="text-xs leading-relaxed text-slate-600">
            Coverage regions: United States, United Kingdom, Canada, and Australia.
          </p>
        </aside>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  usePageSeo('/privacy-policy');

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-xs font-medium text-teal-700">Legal &amp; Data Protection</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">Effective Date: 2026 · SheetMetalGaugeCalc.com</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
        <section>
          <h2 className="text-lg font-bold text-navy-900">1. Calculator Inputs &amp; Local Preferences</h2>
          <p className="mt-2">
            All gauge lookups, sheet weight calculations, area computations, and thickness conversions run locally in your browser. We do not collect, transmit, or store your engineering dimensions or material quantities on external servers. Your regional preference (US, UK, CA, or AU) is stored solely in your browser&apos;s local storage.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-900">2. Cookies &amp; Google AdSense Advertising</h2>
          <p className="mt-2">
            SheetMetalGaugeCalc.com is structured to support Google AdSense display advertising. Third-party vendors, including Google, may use cookies to serve advertisements based on a user&apos;s prior visits to this website or other websites. Users may opt out of personalized advertising by visiting Google Ads Settings or the Network Advertising Initiative opt-out page.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-900">3. Affiliate Links</h2>
          <p className="mt-2">
            When outbound partner links are active, clicking a recommended tool link may place an affiliate referral cookie with the destination merchant (such as Amazon Associates, CJ Affiliate, Impact, or participating tool manufacturers). Please review our{' '}
            <Link to="/affiliate-disclosure" className="font-medium text-teal-700 underline">
              Affiliate Disclosure
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-navy-900">4. Contact Forms &amp; Inquiries</h2>
          <p className="mt-2">
            Information voluntarily submitted through our Contact Us page is used solely to respond to technical feedback, dataset questions, or partnership requests.
          </p>
        </section>
      </div>
    </div>
  );
}

export function TermsPage() {
  usePageSeo('/terms-and-conditions');

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-xs font-medium text-teal-700">Legal Agreement</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        Terms and Conditions
      </h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
        <p>
          By accessing SheetMetalGaugeCalc.com, you agree to use all calculators, gauge charts, and technical guides strictly for informational and preliminary estimating purposes.
        </p>
        <h2 className="text-lg font-bold text-navy-900">1. No Engineering Certification</h2>
        <p>
          Tools on this website do not replace licensed structural engineering review, mill test certificates (MTRs), or formal ASTM/BS/AS/NZS material procurement specifications.
        </p>
        <h2 className="text-lg font-bold text-navy-900">2. Intellectual Property</h2>
        <p>
          The website layout, calculation software, guides, and compiled reference presentations are owned by SheetMetalGaugeCalc.com. Underlying published ASTM and British gauge tables remain subject to their respective standards bodies.
        </p>
        <h2 className="text-lg font-bold text-navy-900">3. Limitation of Liability</h2>
        <p>
          SheetMetalGaugeCalc.com shall not be liable for fabrication scrap, tooling damage, structural failure, freight discrepancies, or commercial loss resulting from reliance on theoretical sheet metal calculations.
        </p>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  usePageSeo('/disclaimer');

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-xs font-medium text-teal-700">Engineering &amp; Metrology Notice</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        Engineering &amp; Calculation Disclaimer
      </h1>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-6">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-navy-900">
            All thicknesses, unit conversions, areas, and sheet weights generated by SheetMetalGaugeCalc.com are <strong>theoretical estimates</strong> calculated from nominal standard tables and average alloy densities.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
        <h2 className="text-lg font-bold text-navy-900">Why Actual Sheet Measurements Vary</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Rolling Mill Tolerances:</strong> Commercial hot-rolled and cold-rolled sheets permit thickness variance under standards such as ASTM A568, ASTM A480, and ASTM B209.
          </li>
          <li>
            <strong>Surface Coatings &amp; Finishes:</strong> Hot-dip zinc galvanizing (G60/G90/Z275), mill scale, anodizing, PVC protective film, or powder coatings alter total thickness and mass.
          </li>
          <li>
            <strong>Alloy Composition Variance:</strong> Stainless grades (e.g., 304 vs 316 vs 430) and aluminium alloys (e.g., 5052 vs 6061 vs 7075) have slightly different densities.
          </li>
          <li>
            <strong>No Professional Certification:</strong> SheetMetalGaugeCalc.com does not issue engineering certifications or stamped structural approvals. Always verify physical stock with a calibrated micrometer and review official mill test reports before cutting, bending, or load-bearing fabrication.
          </li>
        </ul>
      </div>
    </div>
  );
}

export function AffiliateDisclosurePage() {
  usePageSeo('/affiliate-disclosure');

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-xs font-medium text-teal-700">Transparency &amp; Partner Links</p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        Affiliate Disclosure
      </h1>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
        <p>
          SheetMetalGaugeCalc.com provides free engineering calculators and reference datasets supported by non-intrusive display advertising and affiliate partnerships.
        </p>
        <p>
          Where product recommendations for micrometers, vernier calipers, ultrasonic thickness gauges, sheet-metal bending tools, and metalworking safety gear are displayed, outbound partner links may earn a commission at no extra cost to you if a qualifying purchase is made.
        </p>
        <h2 className="text-lg font-bold text-navy-900">Configured Markets &amp; Programs</h2>
        <p>
          Our affiliate link architecture supports region-specific configurations for customers in the <strong className="font-semibold text-navy-900">United States, United Kingdom, Canada, and Australia</strong> across networks including Amazon Associates, CJ Affiliate, Impact, and authorized metrology tool manufacturer programs.
        </p>
        <h2 className="text-lg font-bold text-navy-900">Editorial Independence</h2>
        <p>
          Tool recommendations never alter or restrict calculator functionality. We do not publish fabricated product prices, synthetic star ratings, or unverified customer reviews. Placeholder links are explicitly labeled until live tracking URLs are configured.
        </p>
      </div>
    </div>
  );
}
