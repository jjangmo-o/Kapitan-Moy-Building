import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  Language,
  TIMELINE_ENTRIES,
  TimelineCategory,
  UI_COPY,
  WORKSHOP_METRICS,
} from '../data/heritageData';
import { filterTimelineEntries } from '../utils/heritageLogic';

interface HistoryChronologyProps {
  lang: Language;
}

export function HistoryChronology({ lang }: HistoryChronologyProps) {
  const [category, setCategory] = useState<TimelineCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(TIMELINE_ENTRIES[2].id);

  const filteredEntries = useMemo(
    () => filterTimelineEntries(TIMELINE_ENTRIES, category, searchQuery, lang),
    [category, searchQuery, lang]
  );

  const activeEntry =
    filteredEntries.find((e) => e.id === selectedId) ?? filteredEntries[0] ?? null;

  const categories: { id: TimelineCategory; label: { en: string; fil: string } }[] = [
    { id: 'all', label: { en: 'All Eras', fil: 'Lahat ng Yugto' } },
    { id: 'craft', label: { en: 'Craft & Industry', fil: 'Industriya ng Sapatos' } },
    { id: 'civic', label: { en: 'Civic & Wartime', fil: 'Kasaysayang Sibil' } },
    { id: 'preservation', label: { en: 'Preservation', fil: 'Pagkilala at Batas' } },
  ];

  const categoryLabels: Record<Exclude<TimelineCategory, 'all'>, { en: string; fil: string }> = {
    craft: { en: 'Craft & Industry', fil: 'Industriya' },
    civic: { en: 'Civic & Wartime', fil: 'Kasaysayang Sibil' },
    preservation: { en: 'Preservation', fil: 'Pagkilala' },
  };

  return (
    <section id="history" className="scroll-mt-16 border-b border-stone-300/80 bg-[#FBF9F5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
            {UI_COPY.historySection.eyebrow[lang]}
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
          >
            {UI_COPY.historySection.heading[lang]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-700">
            {UI_COPY.historySection.intro[lang]}
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-stone-200 py-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label={lang === 'en' ? 'Filter timeline by theme' : 'Salain ang kronolohiya'}
            className="flex flex-wrap items-center gap-1 rounded-md border border-stone-300 bg-[#EBE6DF] p-1"
          >
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                      : 'text-stone-600 hover:text-[#1C1917]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="timeline-search" className="sr-only">
              {lang === 'en' ? 'Search historical milestones' : 'Maghanap ng tala sa kasaysayan'}
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              id="timeline-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'en' ? 'Search year, name, or event…' : 'Maghanap ng taon o pangyayari…'
              }
              className="w-full rounded-md border border-stone-300 bg-[#F7F4EE] py-2 pl-9 pr-9 text-sm text-[#1C1917] placeholder:text-stone-500 focus:border-[#78350F] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={lang === 'en' ? 'Clear search' : 'Burahin ang hinahanap'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-500 hover:text-[#1C1917]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Chronology Split: List (7 cols) + Selected Event Dossier (5 cols) */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            {filteredEntries.length === 0 ? (
              <div className="rounded-lg border border-stone-300 bg-[#F7F4EE] p-8 text-center">
                <p className="font-serif text-xl text-[#1C1917]">
                  {lang === 'en'
                    ? 'No milestones match your filter.'
                    : 'Walang nahanap na pangyayari.'}
                </p>
                <p className="mt-2 text-sm text-stone-600">
                  {lang === 'en'
                    ? 'Reset the category or search term to inspect all verified dates.'
                    : 'Ibalik ang lahat ng yugto upang makita ang kumpletong kronolohiya.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-md border border-stone-300 bg-[#FBF9F5] px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#EBE6DF]"
                >
                  {lang === 'en' ? 'Show All Eras' : 'Ipakita Lahat'}
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-stone-200 border-y border-stone-200">
                {filteredEntries.map((entry) => {
                  const isSelected = activeEntry?.id === entry.id;
                  return (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(entry.id)}
                        aria-pressed={isSelected}
                        className={`w-full px-4 py-4 text-left transition-colors duration-150 ${
                          isSelected ? 'bg-[#F3EFE7]' : 'bg-transparent hover:bg-[#F7F4EE]'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs font-medium text-[#78350F] tabular-nums">
                              {entry.yearLabel}
                            </span>
                            <span aria-hidden="true" className="text-stone-400">
                              ·
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                              {categoryLabels[entry.category][lang]}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-stone-500">
                            {entry.sourceRef}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                          {entry.title[lang]}
                        </h3>
                        <p className="mt-1 text-sm text-stone-600">{entry.summary[lang]}</p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Right: Selected Milestone Dossier + Industry Growth Table */}
          <div className="space-y-6 lg:col-span-5">
            {activeEntry && (
              <div className="rounded-lg border border-stone-300 bg-[#F7F4EE] p-6">
                <div className="flex items-center justify-between border-b border-stone-200 pb-3 font-mono text-xs text-stone-500">
                  <span className="uppercase tracking-widest text-[#78350F]">
                    {activeEntry.yearLabel}
                  </span>
                  <span>{activeEntry.sourceRef}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1917]">
                  {activeEntry.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">
                  {activeEntry.detail[lang]}
                </p>
              </div>
            )}

            {/* Quantitative Industry Trajectory Table */}
            <div className="rounded-lg border border-stone-300 bg-[#F3EFE7] p-5">
              <div className="border-b border-stone-300/80 pb-3">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  {lang === 'en'
                    ? 'Marikina Shoemaking Trajectory (1887–2025)'
                    : 'Paglago at Kalagayan ng Pagawaan ng Sapatos'}
                </h3>
                <p className="mt-0.5 text-xs text-stone-600">
                  {lang === 'en'
                    ? 'Documented workshop counts from primary and academic studies'
                    : 'Naitalang bilang ng mga pagawaan ayon sa mga sanggunian'}
                </p>
              </div>

              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-300/70 font-mono uppercase tracking-wider text-stone-500">
                      <th className="py-2 pr-3 font-medium">
                        {lang === 'en' ? 'Year' : 'Taon'}
                      </th>
                      <th className="py-2 pr-3 font-medium">
                        {lang === 'en' ? 'Scale' : 'Bilang'}
                      </th>
                      <th className="py-2 font-medium">
                        {lang === 'en' ? 'Source' : 'Batis'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/80">
                    {WORKSHOP_METRICS.map((row) => (
                      <tr key={row.year}>
                        <td className="py-2.5 pr-3 font-mono font-medium text-[#78350F] tabular-nums whitespace-nowrap">
                          {row.year}
                        </td>
                        <td className="py-2.5 pr-3 text-stone-800">
                          <div className="font-medium tabular-nums">{row.countLabel[lang]}</div>
                          <div className="text-[11px] text-stone-600">{row.context[lang]}</div>
                        </td>
                        <td className="py-2.5 font-mono text-[11px] text-stone-500 whitespace-nowrap">
                          {row.citation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
