import { Menu, Search, X } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useRegion } from '../context/RegionContext';
import { CountryCode, SUPPORTED_COUNTRIES } from '../data/affiliates';
import { HEADER_NAV_LINKS, SITE_ROUTES } from '../data/navigation';
import { Breadcrumbs } from './Breadcrumbs';

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { country, setCountry } = useRegion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SITE_ROUTES.filter((r) => r.path !== '/').slice(0, 8);
    return SITE_ROUTES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const calculatorLinks = SITE_ROUTES.filter((r) => r.group === 'Calculators' && r.path !== '/');
  const chartLinks = SITE_ROUTES.filter((r) => r.group === 'Reference Charts');
  const guideAndCompanyLinks = SITE_ROUTES.filter(
    (r) => r.group === 'Guides' || r.path === '/about' || r.path === '/contact'
  );
  const legalLinks = SITE_ROUTES.filter(
    (r) =>
      r.path === '/privacy-policy' ||
      r.path === '/terms-and-conditions' ||
      r.path === '/disclaimer' ||
      r.path === '/affiliate-disclosure'
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="font-display text-base font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            SheetMetalGaugeCalc
          </Link>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {HEADER_NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:text-teal-700 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                    active ? 'text-teal-700 underline' : 'text-slate-600'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu button on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-navy-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-navy-800 whitespace-nowrap shrink-0 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search Tools</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-navy-900 hover:bg-slate-50 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="max-h-[80vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
          >
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-teal-700">Calculators</p>
                <ul className="mt-2 space-y-1">
                  {calculatorLinks.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="flex min-h-[44px] items-center rounded-md px-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-teal-700">Reference Charts</p>
                <ul className="mt-2 space-y-1">
                  {chartLinks.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="flex min-h-[44px] items-center rounded-md px-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-teal-700">Guides & Info</p>
                <ul className="mt-2 space-y-1">
                  {guideAndCompanyLinks.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="flex min-h-[44px] items-center rounded-md px-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        )}
      </header>

      <Breadcrumbs path={location.pathname} />

      <main className="flex-1">{children}</main>

      {/* Comprehensive Footer */}
      <footer className="mt-16 border-t border-slate-200 bg-navy-950 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link to="/" className="font-display text-lg font-bold text-white">
                SheetMetalGaugeCalc.com
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Engineering calculators and documented ASTM / BS thickness reference charts for mechanical engineers, fabricators, and workshops across the US, UK, Canada, and Australia.
              </p>
              <div className="mt-4">
                <label htmlFor="footer-region" className="block text-xs font-medium text-slate-400">
                  Regional Tool Links
                </label>
                <select
                  id="footer-region"
                  value={country}
                  onChange={(e) => setCountry(e.target.value as CountryCode)}
                  className="mt-1.5 min-h-[40px] w-full max-w-[200px] rounded-md border border-navy-700 bg-navy-900 px-3 py-1.5 text-xs text-white focus:border-teal-500 focus:outline-none"
                >
                  {(Object.keys(SUPPORTED_COUNTRIES) as CountryCode[]).map((code) => (
                    <option key={code} value={code}>
                      {SUPPORTED_COUNTRIES[code].label} ({code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">Calculators</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {calculatorLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-slate-400 transition-colors hover:text-teal-400">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">Gauge & Weight Charts</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {chartLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-slate-400 transition-colors hover:text-teal-400">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">Guides & Compliance</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {guideAndCompanyLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-slate-400 transition-colors hover:text-teal-400">
                      {item.title}
                    </Link>
                  </li>
                ))}
                {legalLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-slate-400 transition-colors hover:text-teal-400">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} SheetMetalGaugeCalc.com. Theoretical engineering reference only — verify mill certificates before procurement.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/disclaimer" className="hover:text-white">
                Disclaimer
              </Link>
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy
              </Link>
              <Link to="/affiliate-disclosure" className="hover:text-white">
                Affiliate Disclosure
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Site-Wide Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-search-title"
          className="fixed inset-0 z-50 flex items-start justify-center bg-navy-950/60 p-4 pt-16 sm:pt-24"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="w-full max-w-xl rounded-lg border border-slate-200 bg-white">
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                id="site-search-title"
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search calculators, gauge charts, materials, or standards..."
                className="w-full bg-transparent text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {searchResults.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-slate-500">
                  No matching calculators or charts found for &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {searchResults.map((item) => (
                    <li key={item.path}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          navigate(item.path);
                        }}
                        className="flex w-full flex-col items-start rounded-md px-3 py-2.5 text-left transition-colors hover:bg-slate-50"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-navy-900">{item.title}</span>
                          <span className="text-xs text-teal-700 shrink-0">{item.group}</span>
                        </div>
                        <span className="mt-0.5 text-xs text-slate-500">{item.description}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
