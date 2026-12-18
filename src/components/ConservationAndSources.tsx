import { useEffect, useState } from 'react';
import { Check, ExternalLink, FileText, RotateCcw } from 'lucide-react';
import {
  BIBLIOGRAPHY,
  CONSERVATION_STEPS,
  Language,
  SITE_METADATA,
  UI_COPY,
} from '../data/heritageData';
import {
  calculatePledgeCompletion,
  parseSavedPledges,
  serializeSavedPledges,
  togglePledgeId,
} from '../utils/heritageLogic';

interface ConservationAndSourcesProps {
  lang: Language;
}

const STORAGE_KEY = 'kapitan-moy-preservation-pledges-v1';

export function ConservationAndSources({ lang }: ConservationAndSourcesProps) {
  const validIds = CONSERVATION_STEPS.map((s) => s.id);
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }
    return parseSavedPledges(window.localStorage.getItem(STORAGE_KEY), validIds);
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeSavedPledges(selectedIds));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [selectedIds]);

  const progress = calculatePledgeCompletion(selectedIds, validIds);
  const primarySources = BIBLIOGRAPHY.filter((b) => b.type === 'primary');
  const secondarySources = BIBLIOGRAPHY.filter((b) => b.type === 'secondary');

  return (
    <>
      {/* Section 05: Current Condition & Civic Stewardship Checklist */}
      <section id="conservation" className="scroll-mt-16 border-b border-stone-300/80 bg-[#FBF9F5]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-6 border-b border-stone-300/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
                {UI_COPY.conservationSection.eyebrow[lang]}
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              >
                {UI_COPY.conservationSection.heading[lang]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-stone-700">
                {UI_COPY.conservationSection.intro[lang]}
              </p>
            </div>

            <div className="flex items-center gap-4 self-start rounded-lg border border-stone-300 bg-[#F3EFE7] px-4 py-3">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                  {lang === 'en' ? 'Stewardship Pledge' : 'Pangakong Pangangalaga'}
                </div>
                <div className="mt-0.5 font-serif text-2xl font-semibold text-[#78350F] tabular-nums">
                  {progress.count} / {progress.total}{' '}
                  <span className="text-sm font-normal text-stone-600">
                    ({progress.percentage}%)
                  </span>
                </div>
              </div>

              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  aria-label={lang === 'en' ? 'Reset checklist' : 'I-reset ang listahan'}
                  className="inline-flex items-center gap-1.5 rounded border border-stone-300 bg-[#FBF9F5] px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-[#EBE6DF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Reset' : 'I-reset'}</span>
                </button>
              )}
            </div>
          </div>

          {/* 6 Concrete Conservation Actions */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CONSERVATION_STEPS.map((step) => {
              const checked = selectedIds.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => setSelectedIds((prev) => togglePledgeId(prev, step.id))}
                  className={`flex flex-col justify-between rounded-lg border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F] ${
                    checked
                      ? 'border-[#78350F] bg-[#F3EFE7]'
                      : 'border-stone-300/90 bg-[#F7F4EE] hover:border-stone-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-stone-500 tabular-nums">
                        {step.number} · {step.stakeholder[lang]}
                      </span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'border-[#78350F] bg-[#78350F] text-[#FBF9F5]'
                            : 'border-stone-400 bg-[#FBF9F5] text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#1C1917]">
                      {step.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      {step.description[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 06: Visitor Guide, NHC Marker Plate & Scholarly Bibliography */}
      <section id="visit" className="scroll-mt-16 bg-[#F7F4EE]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
            {UI_COPY.sourcesSection.eyebrow[lang]}
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
          >
            {UI_COPY.sourcesSection.heading[lang]}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: NHC Marker Plate + Visitor Guide (5 cols) */}
            <div className="space-y-6 lg:col-span-5">
              {/* Bronze Plaque Typographic Plate */}
              <div className="rounded-lg border border-stone-400 bg-[#292524] p-6 text-[#F7F4EE]">
                <div className="border border-[#D6CEBE]/35 p-5 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D6CEBE]">
                    National Historical Commission · April 16, 1970
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-semibold tracking-wide text-[#FBF9F5]">
                    UNANG PAGAWAAN NG SAPATOS SA MARIKINA
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-stone-300">
                    {lang === 'en'
                      ? 'Official historical marker mounted on the Kapitan Moy Building at 323 J.P. Rizal St., recording the late-1887 shoemaking origin by Laureano Guevara and the July 2, 1968 municipal museum resolution.'
                      : 'Opisyal na panandang pangkasaysayan sa 323 J.P. Rizal St. na nagtatala ng pagsisimula ng paggawa ng sapatos noong 1887 ni Laureano Guevara at ng resolusyon noong Hulyo 2, 1968 upang gawin itong museo.'}
                  </p>
                </div>
              </div>

              {/* Field Visit & Research Paper Card */}
              <div className="rounded-lg border border-stone-300 bg-[#FBF9F5] p-6">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {lang === 'en' ? 'Visitor & Research Dossier' : 'Gabay sa Pagbisita at Pananaliksik'}
                </h3>
                <dl className="mt-4 divide-y divide-stone-200 text-sm">
                  <div className="py-2.5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                      {lang === 'en' ? 'Location' : 'Lokasyon'}
                    </dt>
                    <dd className="mt-0.5 text-stone-800">{SITE_METADATA.address}</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                      {lang === 'en' ? 'Present Function' : 'Kasalukuyang Gamit'}
                    </dt>
                    <dd className="mt-0.5 text-stone-800">
                      {UI_COPY.ribbon.currentUseValue[lang]} ·{' '}
                      {lang === 'en'
                        ? 'Cultural events & heritage dining inside'
                        : 'Mga pagtitipong pangkultura at kainan sa loob'}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                      {lang === 'en' ? 'Source Monograph' : 'Pinagbatayang Papel'}
                    </dt>
                    <dd className="mt-0.5 text-stone-800">
                      {SITE_METADATA.pdfAuthor} · {SITE_METADATA.pdfCourse}
                    </dd>
                  </div>
                </dl>

                <a
                  href={SITE_METADATA.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#78350F] bg-[#78350F] px-4 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#5C280B] transition-colors"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Open Original Research Paper (PDF)'
                      : 'Buksan ang Orihinal na Papel (PDF)'}
                  </span>
                </a>
              </div>
            </div>

            {/* Right: Primary & Secondary Bibliography (7 cols) */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-lg border border-stone-300 bg-[#FBF9F5] p-6">
                <h3 className="border-b border-stone-200 pb-3 font-mono text-xs uppercase tracking-widest text-[#78350F]">
                  {lang === 'en' ? 'Primary Sources (Primaryang Batis)' : 'Primaryang Batis'}
                </h3>
                <ul className="mt-3 divide-y divide-stone-200">
                  {primarySources.map((item) => (
                    <li key={item.id} className="py-3.5 first:pt-1 last:pb-0">
                      <div className="text-sm leading-relaxed text-stone-800">
                        <span className="font-semibold">{item.author}</span> ({item.year}).{' '}
                        <em>{item.title}</em>. {item.publication}.
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-[#78350F] hover:underline"
                      >
                        <span>{lang === 'en' ? 'Verify Source' : 'Tingnan ang Batis'}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-stone-300 bg-[#FBF9F5] p-6">
                <h3 className="border-b border-stone-200 pb-3 font-mono text-xs uppercase tracking-widest text-[#78350F]">
                  {lang === 'en'
                    ? 'Secondary Scholarship & Journalism (Sekundaryang Batis)'
                    : 'Sekundaryang Batis'}
                </h3>
                <ul className="mt-3 divide-y divide-stone-200">
                  {secondarySources.map((item) => (
                    <li key={item.id} className="py-3.5 first:pt-1 last:pb-0">
                      <div className="text-sm leading-relaxed text-stone-800">
                        <span className="font-semibold">{item.author}</span> ({item.year}).{' '}
                        {item.title}. <em>{item.publication}</em>.
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-[#78350F] hover:underline"
                      >
                        <span>{lang === 'en' ? 'Read Reference' : 'Basahin ang Sanggunian'}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
