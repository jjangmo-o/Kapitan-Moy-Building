import { useEffect, useState } from 'react';
import { ArchitecturalPlate } from './components/ArchitecturalPlate';
import { ConservationAndSources } from './components/ConservationAndSources';
import { HeroMonograph } from './components/HeroMonograph';
import { HistoriographySection } from './components/HistoriographySection';
import { HistoryChronology } from './components/HistoryChronology';
import { Navbar } from './components/Navbar';
import { OverviewEssay } from './components/OverviewEssay';
import { Language, SITE_METADATA } from './data/heritageData';

const LANG_STORAGE_KEY = 'kapitan-moy-lang-v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') {
      return 'en';
    }
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'fil' ? 'fil' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'fil' ? 'tl' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      <Navbar lang={lang} />

      <main>
        <HeroMonograph lang={lang} onChangeLang={setLang} />
        <OverviewEssay lang={lang} />
        <ArchitecturalPlate lang={lang} />
        <HistoryChronology lang={lang} />
        <HistoriographySection lang={lang} />
        <ConservationAndSources lang={lang} />
      </main>

      <footer className="border-t border-stone-300/80 bg-[#F3EFE7] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="font-serif text-lg font-semibold text-[#1C1917]">
              {SITE_METADATA.title[lang]}
            </p>
            <p className="mt-1 text-xs text-stone-600">{SITE_METADATA.address}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-stone-600">
            <a href="#overview" className="hover:text-[#1C1917]">
              {lang === 'en' ? 'Overview' : 'Buod'}
            </a>
            <a href="#architecture" className="hover:text-[#1C1917]">
              {lang === 'en' ? 'Architecture' : 'Arkitektura'}
            </a>
            <a href="#history" className="hover:text-[#1C1917]">
              {lang === 'en' ? 'History' : 'Kasaysayan'}
            </a>
            <a href="#visit" className="hover:text-[#1C1917]">
              {lang === 'en' ? 'Sources' : 'Mga Batis'}
            </a>
            <span aria-hidden="true" className="text-stone-400">
              ·
            </span>
            <span>{SITE_METADATA.pdfAuthor}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
