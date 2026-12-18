import {
  Language,
  SITE_METADATA,
  UI_COPY,
} from '../data/heritageData';

interface OverviewEssayProps {
  lang: Language;
}

export function OverviewEssay({ lang }: OverviewEssayProps) {
  const pioneers = [
    {
      name: 'Don Laureano “Kapitan Moy” Guevara',
      role: { en: 'Lead Innovator (1851–1891)', fil: 'Pangunahing Tagapagtaguyod (1851–1891)' },
    },
    {
      name: 'Tiburcio Eustaquio',
      role: { en: '1887 Shoemaking Partner', fil: 'Katuwang sa Pagsasapatos (1887)' },
    },
    {
      name: 'Ambrosio Sta. Ines',
      role: { en: '1887 Shoemaking Partner', fil: 'Katuwang sa Pagsasapatos (1887)' },
    },
    {
      name: 'Gervacio Carlos',
      role: { en: '1887 Shoemaking Partner', fil: 'Katuwang sa Pagsasapatos (1887)' },
    },
  ];

  return (
    <section id="overview" className="scroll-mt-16 border-b border-stone-300/80 bg-[#FBF9F5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
          {UI_COPY.overview.eyebrow[lang]}
        </p>
        <h2
          style={{ textWrap: 'balance' }}
          className="mt-2 max-w-3xl font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
        >
          {UI_COPY.overview.heading[lang]}
        </h2>

        {/* Asymmetric Reading Canvas (70% essay / 30% archival margin notes) */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="max-w-prose space-y-6 text-base leading-[1.8] text-stone-800 sm:text-[17px]">
              <p className="drop-cap">{UI_COPY.overview.leadParagraph[lang]}</p>
              <p>{UI_COPY.overview.secondParagraph[lang]}</p>
            </div>

            {/* Editorial Pull Quote (top & bottom hairline dividers, no left bar) */}
            <figure className="my-10 border-y border-stone-300/90 py-8">
              <blockquote className="font-serif text-2xl italic leading-snug text-[#1C1917] sm:text-[1.75rem]">
                {UI_COPY.overview.pullQuote[lang]}
              </blockquote>
              <figcaption className="mt-3 font-mono text-xs uppercase tracking-wider text-stone-500">
                {UI_COPY.overview.pullQuoteSource[lang]}
              </figcaption>
            </figure>
          </div>

          {/* Right Margin Archival Notes */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-stone-300/90 bg-[#F3EFE7] p-5">
              <h3 className="border-b border-stone-300/80 pb-3 font-mono text-xs uppercase tracking-widest text-stone-600">
                {lang === 'en' ? '1887 Workshop Pioneers' : 'Mga Tagapagsimula (1887)'}
              </h3>
              <ul className="mt-3 divide-y divide-stone-200/90">
                {pioneers.map((person) => (
                  <li key={person.name} className="py-2.5 first:pt-1 last:pb-0">
                    <div className="font-serif text-base font-semibold text-[#1C1917]">
                      {person.name}
                    </div>
                    <div className="mt-0.5 text-xs text-stone-600">{person.role[lang]}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-stone-300/90 bg-[#F7F4EE] p-5">
              <h3 className="border-b border-stone-300/80 pb-3 font-mono text-xs uppercase tracking-widest text-stone-600">
                {lang === 'en' ? 'Geographic Context' : 'Kontekstong Heograpikal'}
              </h3>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    {lang === 'en' ? 'Street Address' : 'Direksiyon'}
                  </dt>
                  <dd className="mt-0.5 text-stone-800">{SITE_METADATA.address}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    {lang === 'en' ? 'Coordinates' : 'Koordinado'}
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs text-stone-700 tabular-nums">
                    {SITE_METADATA.coordinates}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    {lang === 'en' ? 'Historic Neighbors' : 'Kalapit na Pamanang Pook'}
                  </dt>
                  <dd className="mt-0.5 text-stone-800">
                    Nuestra Señora de los Desamparados Parish · Museo ng Sapatos
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
