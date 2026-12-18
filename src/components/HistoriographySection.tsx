import { useState } from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import { Language, SOURCE_DISCREPANCIES, UI_COPY } from '../data/heritageData';

interface HistoriographySectionProps {
  lang: Language;
}

export function HistoriographySection({ lang }: HistoriographySectionProps) {
  const [viewMode, setViewMode] = useState<'verified' | 'myth'>('verified');

  return (
    <section id="historiography" className="scroll-mt-16 border-b border-stone-300/80 bg-[#F7F4EE]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 border-b border-stone-300/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
              {UI_COPY.historiographySection.eyebrow[lang]}
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
            >
              {UI_COPY.historiographySection.heading[lang]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-700">
              {UI_COPY.historiographySection.intro[lang]}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'en' ? 'Comparison lens' : 'Paraan ng paghahambing'}
            className="inline-flex self-start rounded-md border border-stone-300 bg-[#EBE6DF] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('verified')}
              aria-pressed={viewMode === 'verified'}
              className={`rounded px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'verified'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              {lang === 'en' ? 'Verified Primary Record' : 'Beripikadong Tala'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('myth')}
              aria-pressed={viewMode === 'myth'}
              className={`rounded px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'myth'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              {lang === 'en' ? 'Common Misconceptions' : 'Karaniwang Maling Petsa'}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SOURCE_DISCREPANCIES.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-stone-300 bg-[#FBF9F5] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-3 font-mono text-xs text-stone-500">
                  <span className="tabular-nums">0{idx + 1} · SOURCE AUDIT</span>
                  <span>{item.citation}</span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold text-[#1C1917]">
                  {item.topic[lang]}
                </h3>

                {viewMode === 'verified' ? (
                  <div className="mt-4 rounded-md border border-stone-200 bg-[#F3EFE7] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#14532D]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'en' ? 'Verified Historical Record' : 'Beripikadong Katotohanan'}
                      </span>
                    </div>
                    <p className="mt-1.5 font-serif text-lg font-semibold text-[#1C1917]">
                      {item.verifiedRecord[lang]}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 rounded-md border border-stone-200 bg-[#F7F4EE] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9A3412]">
                      <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'en' ? 'Unverified / Conflicting Claim' : 'Hindi Tugmang Pahayag'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-stone-800">
                      {item.commonClaim[lang]}
                    </p>
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-stone-700">
                  {item.evidenceNote[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
