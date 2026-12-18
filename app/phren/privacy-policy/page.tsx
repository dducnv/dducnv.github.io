import Link from 'next/link';

export async function generateMetadata() {
  return {
    title: 'Phrēn - Privacy Policy',
    description:
      'Privacy Policy for Phrēn: Breath, Sleep & Calm. Phrēn works offline, has no account, no ads and no analytics. Your practice data stays on your device.',
    alternates: {
      canonical: '/app/phren/privacy-policy',
    },
  };
}

const page = () => {
  return (
    <>
      <div className="max-w-3xl mx-auto prose lg:prose-xl pt-10 px-5 pb-16">
        <h1 className="text-4xl font-bold text-center mb-6">Privacy Policy</h1>
        <p className="text-center">
          <strong>Effective Date:</strong> December 18, 2026
        </p>
        <p className="mt-4">
          <strong>Phrēn: Breath, Sleep &amp; Calm</strong> (&ldquo;Phrēn&rdquo;,
          &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is a breathing, meditation and sleep-sound app
          for iOS and Android. It is built to work offline and keep your practice private. This Privacy Policy explains
          what data the app handles and what stays on your device.
        </p>

        <h2 className="font-bold">1. Summary</h2>
        <ul className="list-disc pl-10">
          <li>No account, sign-in or registration.</li>
          <li>No advertising, no ad identifiers, no tracking.</li>
          <li>No analytics or crash-reporting SDKs.</li>
          <li>Your sessions, settings and saved presets are stored only on your device.</li>
          <li>We do not collect, sell or share your personal information.</li>
        </ul>

        <h2 className="font-bold">2. Information Stored on Your Device</h2>
        <p className="mb-4">
          Phrēn stores the following data locally on your device, and it is never transmitted to us or to any
          third party:
        </p>
        <ul className="list-disc pl-10">
          <li>
            <strong>Practice history:</strong> completed breathing, meditation and sleep sessions (type, duration,
            date) used to show your stats and streaks.
          </li>
          <li>
            <strong>Check-ins:</strong> optional mood or state notes you choose to record, used for your own trends.
          </li>
          <li>
            <strong>Saved presets:</strong> custom breath patterns, multi-round sessions and sleep sound mixes.
          </li>
          <li>
            <strong>Preferences:</strong> language, theme, text size, haptics, reminder times and onboarding choices.
          </li>
          <li>
            <strong>Entitlement status:</strong> whether Phrēn Plus is unlocked, kept in your device&apos;s secure
            storage (iOS Keychain / Android Keystore).
          </li>
        </ul>
        <p className="mt-4">
          This data is held in the app&apos;s private storage. Uninstalling the app removes it. Phrēn does not
          provide cloud backup of its own; your device&apos;s operating-system backup may include app data according to
          your device settings.
        </p>

        <h2 className="font-bold">3. Offline Operation</h2>
        <p className="mb-4">
          Breathing guides, the meditation timer, bells and all sleep sounds are bundled with or generated inside the
          app. Phrēn does not need an internet connection to work and does not send your usage data to any
          server.
        </p>

        <h2 className="font-bold">4. Permissions</h2>
        <ul className="list-disc pl-10">
          <li>
            <strong>Notifications:</strong> used only for the practice reminders and meditation bell alerts you turn
            on. Reminders are scheduled locally on your device. You can disable them at any time in system settings.
          </li>
          <li>
            <strong>Exact alarms / boot completed (Android):</strong> used so your scheduled reminders fire on time and
            survive a device restart.
          </li>
          <li>
            <strong>Wake lock and foreground media service (Android):</strong> used to keep sleep sounds and timers
            playing with the screen off.
          </li>
          <li>
            <strong>Background audio (iOS):</strong> used so sleep sounds and meditation bells continue when the app
            is in the background or the screen is locked.
          </li>
        </ul>
        <p className="mt-4">
          Phrēn does not request access to your camera, microphone, contacts, photos, location or health data.
        </p>

        <h2 className="font-bold">5. Phrēn Plus &amp; Purchases</h2>
        <ul className="list-disc pl-10">
          <li>
            <strong>Store billing:</strong> any Phrēn Plus purchase is a one-time purchase processed entirely by the
            Apple App Store or Google Play. We never receive or store your card number, billing address or other
            payment details.
          </li>
          <li>
            <strong>Restoring purchases:</strong> restore requests are handled through your store account.
          </li>
          <li>
            <strong>Managing purchases:</strong> you can review your purchases in your Apple ID or Google Play account
            settings.
          </li>
        </ul>

        <h2 className="font-bold">6. Third-Party Audio &amp; Open-Source Software</h2>
        <p className="mb-4">
          Some sleep sounds use openly licensed field recordings (CC BY 4.0), and the app uses open-source packages.
          These are bundled in the app and do not collect data. Attributions are listed on the{' '}
          <Link href="/app/phren/credits" className="text-blue-600 underline">
            Credits page
          </Link>
          .
        </p>

        <h2 className="font-bold">7. Health Disclaimer</h2>
        <p className="mb-4">
          Phrēn is a relaxation and wellness tool, not a medical device. It does not diagnose, treat, cure or prevent
          any condition, and it does not measure your sleep. Practice data in the app is not health data we can access.
          If you have a medical condition, consult a qualified professional before practising breath-holding or
          intensive breathing exercises.
        </p>

        <h2 className="font-bold">8. Data Security</h2>
        <p className="mb-4">
          Because your data stays on your device, it is protected by your device&apos;s security (screen lock,
          encryption). Entitlement information is placed in secure storage. No system is perfectly secure, so we
          recommend keeping your device locked and updated.
        </p>

        <h2 className="font-bold">9. Children&apos;s Privacy</h2>
        <p className="mb-4">
          Phrēn does not knowingly collect personal information from anyone, including children under 13 (or under 16
          in the European Union). The app has no accounts, ads or data collection. If you believe a child has sent us
          personal information, contact us and we will delete it.
        </p>

        <h2 className="font-bold">10. Your Rights and Choices</h2>
        <ul className="list-disc pl-10">
          <li>
            <strong>Access &amp; export:</strong> you can view your practice stats in the app and use the in-app data
            export where available.
          </li>
          <li>
            <strong>Deletion:</strong> clear the app&apos;s data in system settings or uninstall the app to erase all
            locally stored data.
          </li>
          <li>
            <strong>Notifications:</strong> turn reminders off in the app or in system settings at any time.
          </li>
        </ul>
        <p className="mt-4">
          Since we hold no personal data about you on our servers, we have nothing to disclose, correct or delete on our
          side. If you have questions about your rights under laws such as GDPR or CCPA, contact us below.
        </p>

        <h2 className="font-bold">11. Changes to This Privacy Policy</h2>
        <p className="mb-4">
          We may update this Privacy Policy as the app evolves, for example if a feature changes how data is handled.
          Changes will be published on this page with an updated &ldquo;Effective Date&rdquo;.
        </p>

        <h2 className="font-bold">12. Contact Us</h2>
        <p className="mb-4">If you have questions or concerns about this Privacy Policy, please contact us:</p>
        <ul className="list-disc pl-10">
          <li>
            <strong>Email:</strong>{' '}
            <Link href="mailto:contact.ducnv@gmail.com" className="text-blue-600 underline">
              contact.ducnv@gmail.com
            </Link>
          </li>
          <li>
            <strong>Developer:</strong> Duc&apos;s Innovation Lab / Nguyễn Văn Đức
          </li>
          <li>
            <strong>Website:</strong>{' '}
            <Link href="https://dducnv.dev" className="text-blue-600 underline">
              https://dducnv.dev
            </Link>
          </li>
        </ul>

        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Last Updated:</strong> 18-12-2026
            <br />
            <strong>Version:</strong> 1.0
            <br />
            <strong>App:</strong> Phrēn (com.phren.app) &ndash; Compatible with iOS &amp; Android
          </p>
        </div>
      </div>
    </>
  );
};

export default page;
