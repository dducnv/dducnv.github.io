import React from 'react';
import type { Metadata } from 'next';
import { EditorialHome } from '@/components';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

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
        'https://play.google.com/store/apps/dev?id=6805050269655315622',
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
