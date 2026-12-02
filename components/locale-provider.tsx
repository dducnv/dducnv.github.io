'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import viMessages from '@/messages/vi.json';
import enMessages from '@/messages/en.json';
import { defaultLocale, isValidLocale, type Locale } from '@/i18n/config';

type Messages = typeof viMessages;

const MESSAGES: Record<Locale, Messages> = {
  vi: viMessages,
  en: enMessages,
};

const STORAGE_KEY = 'dducnv_locale';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  messages: Messages;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: defaultLocale,
  setLocale: () => {},
  messages: MESSAGES[defaultLocale],
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isValidLocale(saved) && saved !== defaultLocale) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        messages: MESSAGES[locale],
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useSiteLocale() {
  return useContext(LocaleContext);
}
