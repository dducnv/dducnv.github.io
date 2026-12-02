'use client';

import React from 'react';
import { locales, type Locale } from '@/i18n/config';
import { useSiteLocale } from './locale-provider';

export function LocaleToggle() {
  const { locale: currentLocale, setLocale } = useSiteLocale();

  function handleSelect(nextLocale: Locale) {
    if (nextLocale === currentLocale) return;
    setLocale(nextLocale);
  }

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center gap-3 text-xs tracking-wide"
    >
      {locales.map((loc) => {
        const active = loc === currentLocale;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => handleSelect(loc)}
            aria-pressed={active}
            className={`pb-1 uppercase transition-colors cursor-pointer ${
              active
                ? 'text-[#f5f3ef] border-b border-[#e7e5e4]'
                : 'text-[#8c8984] hover:text-[#d6d3cd] border-b border-transparent'
            }`}
          >
            {loc}
          </button>
        );
      })}
    </div>
  );
}
