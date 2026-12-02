'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { LocaleToggle } from './locale-toggle';
import { HanoiArtwork } from './hanoi-artwork';
import { useSiteLocale } from './locale-provider';

export function EditorialHome() {
  const { messages } = useSiteLocale();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = messages.metadata.title;
  }, [messages.metadata.title]);

  const [bioBeforeFlag, bioAfterFlag = ''] = messages.bio.text.split('<flag></flag>');

  function renderConnectLine(line: string) {
    const parts = line.split(/(<github>.*?<\/github>|<email>.*?<\/email>)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('<github>') && part.endsWith('</github>')) {
        const label = part.slice('<github>'.length, -'</github>'.length);
        return (
          <a
            key={idx}
            href="https://github.com/dducnv"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#ededed] underline underline-offset-4 decoration-[#4a4a4a] hover:decoration-[#ededed] transition-colors"
          >
            {label}
          </a>
        );
      }
      if (part.startsWith('<email>') && part.endsWith('</email>')) {
        const label = part.slice('<email>'.length, -'</email>'.length);
        return (
          <a
            key={idx}
            href="mailto:contact.ducnv@gmail.com"
            className="text-[#ededed] underline underline-offset-4 decoration-[#4a4a4a] hover:decoration-[#ededed] transition-colors"
          >
            {label}
          </a>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  }

  return (
    <div className="min-h-screen bg-[#161616] text-[#ededed] selection:bg-[#ededed] selection:text-[#161616]">
      <div className="max-w-[980px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Text, Bio, Projects, Connect */}
          <motion.main
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7 max-w-[540px]"
          >
            {/* Header: Name + Language Switcher */}
            <header className="flex items-baseline justify-between gap-4 mb-6">
              <h1 className="text-[15px] font-medium tracking-[-0.01em] text-[#ededed]">
                {messages.header.name}
              </h1>
              <LocaleToggle />
            </header>

            {/* Concise Personal Bio */}
            <section className="text-[15px] leading-[1.75] text-[#d4d4d4]">
              <p>
                {bioBeforeFlag}
                {messages.bio.text.includes('<flag></flag>') && (
                  <svg
                    viewBox="0 0 30 20"
                    aria-label="Vietnam"
                    role="img"
                    className="inline-block w-[15px] h-[10px] rounded-[1.5px] align-baseline ml-0.5 mr-0.5 translate-y-[0.5px]"
                  >
                    <rect width="30" height="20" fill="#DA251D" />
                    <polygon
                      points="15,4 16.47,8.53 21.23,8.53 17.38,11.33 18.85,15.85 15,13.05 11.15,15.85 12.62,11.33 8.77,8.53 13.53,8.53"
                      fill="#FFFF00"
                    />
                  </svg>
                )}
                {bioAfterFlag}
              </p>
            </section>

            {/* Projects 2-column grid */}
            <section className="mt-14">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="text-[13px] font-normal text-[#737373]">
                  {messages.projects.heading}
                </h2>
                <div className="flex items-center gap-4 text-[12px] text-[#737373]">
                  <a
                    href="https://apps.apple.com/us/developer/duc-nguyen/id1870248816"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-[#ededed] transition-colors"
                  >
                    <span>{messages.connect.appStore}</span>
                    <ArrowUpRight
                      size={12}
                      className="text-[#737373] group-hover:text-[#ededed] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                  <a
                    href="https://play.google.com/store/apps/dev?id=5117725144849190078"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-[#ededed] transition-colors"
                  >
                    <span>{messages.connect.playStore}</span>
                    <ArrowUpRight
                      size={12}
                      className="text-[#737373] group-hover:text-[#ededed] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                {messages.projects.items.map((item) => (
                  <li key={item.id}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-[14px] text-[#ededed] underline underline-offset-4 decoration-[#4a4a4a] hover:decoration-[#ededed] transition-colors"
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight
                          size={12}
                          className="text-[#737373] group-hover:text-[#ededed] transition-colors"
                        />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1 text-[14px] text-[#ededed] underline underline-offset-4 decoration-[#4a4a4a] hover:decoration-[#ededed] transition-colors"
                      >
                        <span>{item.name}</span>
                      </Link>
                    )}
                    <p className="text-[13px] leading-[1.55] text-[#8e8e8e] mt-1">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Connect */}
            <section className="mt-14">
              <h2 className="text-[13px] font-normal text-[#737373] mb-3">
                {messages.connect.heading}
              </h2>
              <p className="text-[14px] leading-[1.7] text-[#b5b5b5]">
                {renderConnectLine(messages.connect.line)}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-[#737373]">
                <a
                  href="https://linkedin.com/in/ducnv0712"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ededed] transition-colors"
                >
                  {messages.connect.linkedin}
                </a>
                <Link
                  href="/terms-of-service"
                  className="hover:text-[#ededed] transition-colors"
                >
                  {messages.connect.terms}
                </Link>
              </div>
            </section>
          </motion.main>

          {/* Right Column: Sticky Animated Hanoi Illustration */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 w-full max-w-[400px] lg:max-w-none mx-auto">
            <HanoiArtwork />
          </aside>
        </div>
      </div>
    </div>
  );
}
