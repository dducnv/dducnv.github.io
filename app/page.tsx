import React from 'react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { EditorialHome } from '@/components';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata');

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
    },
    twitter: {
      title: t('title'),
      description: t('description'),
    },
  };
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Nguyễn Văn Đức',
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
