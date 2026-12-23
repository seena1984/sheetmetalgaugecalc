import React, { createContext, useContext, useEffect, useState } from 'react';
import { CountryCode, SUPPORTED_COUNTRIES } from '../data/affiliates';

interface RegionContextValue {
  country: CountryCode;
  setCountry: (code: CountryCode) => void;
}

const RegionContext = createContext<RegionContextValue>({
  country: 'US',
  setCountry: () => {},
});

const STORAGE_KEY = 'smgc_region_v1';

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountryState] = useState<CountryCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as CountryCode | null;
      if (saved && saved in SUPPORTED_COUNTRIES) return saved;
    } catch {
      // ignore storage errors
    }
    return 'US';
  });

  const setCountry = (code: CountryCode) => {
    setCountryState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    // Keep synced if changed externally
  }, [country]);

  return (
    <RegionContext.Provider value={{ country, setCountry }}>
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  return useContext(RegionContext);
}
