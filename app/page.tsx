import React from 'react';
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { EditorialHome } from '@/components';

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([
    getTranslations('metadata'),
    getLocale(),
  ]);

  const title = t('title');
  const description = t('description');

  return {
    title,
    description,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      alternateLocale: [locale === 'vi' ? 'en_US' : 'vi_VN'],
      url: 'https://dducnv.dev',
      title,
      description,
      images: [
        {
          url: '/hanoi-layers/bg.jpg',
          width: 832,
          height: 1136,
          alt: 'Hanoi Editorial Illustration — Duc Nguyen',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/hanoi-layers/bg.jpg'],
    },
  };
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Nguyễn Văn Đức',
      alternateName: 'Duc Nguyen',
      url: 'https://dducnv.dev',
      email: 'mailto:contact.ducnv@gmail.com',
      jobTitle: 'Mobile & Indie Game Developer',
      sameAs: [
        'https://github.com/dducnv',
        'https://linkedin.com/in/ducnv0712',
        'https://apps.apple.com/us/developer/duc-nguyen/id1870248816',
        'https://play.google.com/store/apps/dev?id=5117725144849190078',
      ],
    },
    {
      '@type': 'WebSite',
      name: "Nguyễn Văn Đức — Duc's Innovation Lab",
      url: 'https://dducnv.dev',
      inLanguage: ['vi', 'en'],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <EditorialHome />
    </>
  );
}
