'use client';

import React, { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { LOCALE_COOKIE, locales, type Locale } from '@/i18n/config';

export function LocaleToggle() {
  const router = useRouter();
  const currentLocale = useLocale() as Locale;
  const [isPending, startTransition] = useTransition();

  function handleSelect(nextLocale: Locale) {
    if (nextLocale === currentLocale) return;
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center gap-3 text-xs tracking-wide transition-opacity ${
        isPending ? 'opacity-60' : 'opacity-100'
      }`}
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
