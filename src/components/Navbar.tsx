import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, SITE_METADATA, UI_COPY } from '../data/heritageData';

interface NavbarProps {
  lang: Language;
}

export function Navbar({ lang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#overview', label: UI_COPY.nav.overview[lang] },
    { href: '#architecture', label: UI_COPY.nav.architecture[lang] },
    { href: '#history', label: UI_COPY.nav.history[lang] },
    { href: '#conservation', label: UI_COPY.nav.conservation[lang] },
    { href: '#visit', label: UI_COPY.nav.sources[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-300/80 bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78350F]"
        >
          {SITE_METADATA.title[lang]}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'Pangunahing nabigasyon'}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#78350F] hover:text-[#1C1917] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78350F]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#visit"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#78350F] px-4 py-2 text-xs font-medium tracking-wide text-[#FBF9F5] hover:bg-[#5C280B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
          >
            {UI_COPY.nav.cta[lang]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? lang === 'en'
                  ? 'Close navigation menu'
                  : 'Isara ang menu'
                : lang === 'en'
                  ? 'Open navigation menu'
                  : 'Buksan ang menu'
            }
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-stone-300 bg-[#F3EFE7] text-[#1C1917] hover:bg-[#EBE6DF] transition-colors"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={lang === 'en' ? 'Mobile navigation' : 'Nabigasyon sa mobile'}
          className="border-t border-stone-200 bg-[#F7F4EE] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-stone-200/80">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-stone-800 hover:text-[#78350F]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#visit"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-[#78350F] px-4 py-2.5 text-xs font-medium text-[#FBF9F5]"
            >
              {UI_COPY.nav.cta[lang]}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
