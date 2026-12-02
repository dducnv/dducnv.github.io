import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar, Footer } from '@/components';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'General Terms of Service for applications, games, and tools developed by Nguyễn Văn Đức (Duc’s Innovation Lab).',
  alternates: {
    canonical: '/terms-of-service',
  },
  openGraph: {
    type: 'website',
    url: 'https://dducnv.dev/terms-of-service',
    title: 'Terms of Service | Nguyễn Văn Đức',
    description:
      'General Terms of Service for applications, games, and tools developed by Nguyễn Văn Đức (Duc’s Innovation Lab).',
  },
};

const coveredApps = [
  { name: 'Decopix', detail: 'Photo Frame & Collage', href: '/decopix/terms-of-service', linkLabel: 'App-specific terms' },
  { name: 'Modipix', detail: '3D LUT Photo Editor', href: '/modipix/terms-of-service', linkLabel: 'App-specific terms' },
  { name: 'Unblox - Tap Block Away 3D', detail: '3D Blocks Puzzle Game', href: '/unblox-3d/term', linkLabel: 'App-specific terms' },
  { name: 'Tessera Arcade', detail: 'Brick & Block Puzzle Game', href: '/tessera-game/privacy-policy', linkLabel: 'Privacy Policy' },
  { name: 'CyberSafe', detail: 'Offline Password Manager', href: '/cybersafe', linkLabel: 'Product page' },
  { name: 'Grutab', detail: 'Browser Productivity Extension', href: '/grutab/privacy-policy', linkLabel: 'Privacy Policy' },
];

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden font-sans">
      <Navbar />

      <main className="flex-grow w-full px-6 md:px-12 py-12 md:py-20">
        <article className="max-w-3xl mx-auto">
          <header className="pb-10 mb-10 border-b border-zinc-100">
            <p className="text-sm font-medium tracking-tight text-zinc-400 mb-3">
              Legal &amp; Compliance
            </p>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-zinc-900 mb-4">
              Terms of Service
            </h1>
            <p className="text-sm text-zinc-500">
              Effective Date: December 2, 2026 &middot; Last Updated: December 2, 2026
            </p>
          </header>

          <div className="space-y-10 text-zinc-700 leading-relaxed text-base">
            <section className="space-y-4">
              <p>
                These Terms of Service (&ldquo;Terms&rdquo;) govern your download, access, and use
                of mobile applications, games, browser extensions, and related services
                (collectively, the &ldquo;Services&rdquo; or &ldquo;Apps&rdquo;) published by{' '}
                <strong className="font-medium text-zinc-900">
                  Nguyễn Văn Đức (Duc&apos;s Innovation Lab)
                </strong>{' '}
                (&ldquo;Developer&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;).
              </p>
              <p>
                By downloading, installing, accessing, or using any of our Apps on Google Play, the
                Apple App Store, or the web, you agree to be bound by these Terms. If you do not
                agree to these Terms, please do not install or use the Apps.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                1. Scope &amp; Covered Applications
              </h2>
              <p>
                These Terms apply globally to all applications published under our developer
                accounts, including but not limited to:
              </p>
              <ul className="space-y-2 border border-zinc-100 rounded-xl p-4 bg-zinc-50/50">
                {coveredApps.map((app) => (
                  <li
                    key={app.name}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm py-1 border-b last:border-b-0 border-zinc-100"
                  >
                    <span>
                      <strong className="font-medium text-zinc-900">{app.name}</strong>{' '}
                      <span className="text-zinc-500">&mdash; {app.detail}</span>
                    </span>
                    <Link
                      href={app.href}
                      className="text-zinc-600 hover:text-zinc-900 underline underline-offset-4 transition-colors w-fit"
                    >
                      {app.linkLabel}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-zinc-500">
                Where an individual app provides supplemental terms of use, those app-specific
                terms apply together with this document and prevail in the event of a conflict for
                that specific app.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                2. Eligibility &amp; Acceptance
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  You must be at least 13 years old (or the minimum age required for digital consent
                  in your country or jurisdiction) to use our Apps.
                </li>
                <li>
                  If you are under the legal age of majority in your jurisdiction, you confirm that
                  you have obtained permission from a parent or legal guardian, who agrees to be
                  bound by these Terms on your behalf.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                3. License &amp; Acceptable Use
              </h2>
              <p>
                Subject to your compliance with these Terms, we grant you a limited, non-exclusive,
                non-transferable, revocable license to download and use our Apps on compatible
                devices you own or control for personal, non-commercial use (unless an App
                explicitly permits commercial use of media or designs you export with it).
              </p>
              <p>You agree not to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Copy, modify, decompile, reverse engineer, disassemble, or attempt to extract the
                  source code or proprietary assets of our Apps, except as expressly permitted by
                  applicable law or open-source licenses.
                </li>
                <li>
                  Tamper with local save data, bypass in-app purchase entitlements, or manipulate
                  game leaderboards or anti-cheat mechanisms.
                </li>
                <li>
                  Redistribute, sublicense, rent, lease, or use the Apps for any unlawful,
                  fraudulent, or abusive purpose.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                4. User Content &amp; Privacy
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-medium text-zinc-900">Your Ownership:</strong> You retain
                  full ownership and intellectual property rights in all photos, passwords, notes,
                  and creative outputs you process or create using our Apps. We do not claim
                  ownership over your content.
                </li>
                <li>
                  <strong className="font-medium text-zinc-900">On-Device Processing:</strong> Our
                  utilities and creative apps are designed to process user data locally on your
                  device. Please review the applicable Privacy Policy for each App to learn how
                  diagnostics, ads, or optional cloud services (such as leaderboards) are handled.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                5. In-App Purchases, Subscriptions &amp; Advertising
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-medium text-zinc-900">Store Billing:</strong> Some Apps
                  offer optional paid upgrades, one-time purchases (such as Pro or Lifetime VIP), or
                  auto-renewing subscriptions. All payments are processed directly by Google Play
                  Billing or the Apple App Store. We do not collect or store your payment card
                  details.
                </li>
                <li>
                  <strong className="font-medium text-zinc-900">Auto-Renewal &amp; Cancellation:</strong>{' '}
                  Subscriptions automatically renew unless canceled at least 24 hours before the
                  end of the current billing period. You can manage or cancel subscriptions in your{' '}
                  <a
                    href="https://support.google.com/googleplay/answer/7018481"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-900 underline underline-offset-4 hover:text-zinc-500"
                  >
                    Google Play account settings
                  </a>{' '}
                  or{' '}
                  <a
                    href="https://support.apple.com/en-us/HT202039"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-900 underline underline-offset-4 hover:text-zinc-500"
                  >
                    Apple ID subscription settings
                  </a>
                  .
                </li>
                <li>
                  <strong className="font-medium text-zinc-900">Refunds:</strong> Refund requests are
                  governed by the refund policies of Google Play or the Apple App Store.
                </li>
                <li>
                  <strong className="font-medium text-zinc-900">Virtual Items &amp; Ads:</strong>{' '}
                  Free versions of certain Apps may display third-party advertisements or offer
                  optional rewarded ads. Any in-game virtual items, stars, tickets, or skins have no
                  real-world monetary value and cannot be exchanged for cash.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                6. Intellectual Property
              </h2>
              <p>
                All rights, title, and interest in and to the Apps (excluding your user-owned
                content and third-party open-source components), including code, UI/UX designs,
                graphics, shaders, audio, and trademarks, belong to Nguyễn Văn Đức / Duc&apos;s Innovation Lab.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                7. Statutory Consumer Rights &amp; Disclaimers
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-medium text-zinc-900">EEA, UK &amp; Local Laws:</strong>{' '}
                  Nothing in these Terms affects any mandatory statutory consumer protection rights
                  that apply to you under the laws of your country of residence, including the
                  European Economic Area (EEA) and the United Kingdom (UK).
                </li>
                <li>
                  <strong className="font-medium text-zinc-900">As-Is Basis:</strong> To the maximum
                  extent permitted by applicable law, the Apps are provided on an &ldquo;AS IS&rdquo;
                  and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, whether
                  express or implied.
                </li>
                <li>
                  <strong className="font-medium text-zinc-900">Limitation of Liability:</strong> To
                  the fullest extent permitted by applicable law, we shall not be liable for any
                  indirect, incidental, special, or consequential damages arising out of your use of
                  or inability to use the Apps.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                8. Termination &amp; Changes to These Terms
              </h2>
              <p>
                You may stop using our Apps at any time by uninstalling them from your device. We
                may update these Terms periodically to reflect new features, apps, or legal
                requirements. Updates take effect when posted on this page with a revised Effective
                Date.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-medium tracking-tight text-zinc-900">
                9. Trader &amp; Contact Information
              </h2>
              <p>
                If you have questions, support requests, or legal inquiries regarding these Terms of
                Service or any of our Apps, please contact us:
              </p>
              <div className="border border-zinc-200 rounded-xl p-5 bg-zinc-50/60 text-sm space-y-1.5">
                <p>
                  <strong className="font-medium text-zinc-900">Developer / Trader:</strong> Nguyễn
                  Văn Đức (Duc&apos;s Innovation Lab)
                </p>
                <p>
                  <strong className="font-medium text-zinc-900">Email:</strong>{' '}
                  <a
                    href="mailto:contact.ducnv@gmail.com"
                    className="text-zinc-900 underline underline-offset-4 hover:text-zinc-500"
                  >
                    contact.ducnv@gmail.com
                  </a>
                </p>
                <p>
                  <strong className="font-medium text-zinc-900">Website:</strong>{' '}
                  <Link
                    href="/"
                    className="text-zinc-900 underline underline-offset-4 hover:text-zinc-500"
                  >
                    https://dducnv.dev
                  </Link>
                </p>
                <p>
                  <strong className="font-medium text-zinc-900">Location:</strong> Vietnam
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
