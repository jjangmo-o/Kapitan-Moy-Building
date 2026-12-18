import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { Language, SITE_METADATA, UI_COPY } from '../data/heritageData';

interface HeroMonographProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function HeroMonograph({ lang, onChangeLang }: HeroMonographProps) {
  const highlights = [
    {
      figure: '1887',
      label: {
        en: 'First shoe workshop founded inside the Guevara home',
        fil: 'Unang pagawaan ng sapatos sa loob ng tahanan',
      },
      refText: 'NHC (1970)',
    },
    {
      figure: '1956',
      label: {
        en: 'Marikina proclaimed “Shoe Capital of the Philippines”',
        fil: 'Itinanghal na “Shoe Capital of the Philippines”',
      },
      refText: 'Tugano (2020)',
    },
    {
      figure: '1970',
      label: {
        en: 'National Historical Commission bronze marker installed',
        fil: 'Nilagyan ng panandang pangkasaysayan ng NHC',
      },
      refText: 'Apr 16, 1970',
    },
    {
      figure: '2018',
      label: {
        en: 'Listed as a National Museum Important Cultural Property',
        fil: 'Idineklara ng Pambansang Museo bilang Ari-ariang Pangkultura',
      },
      refText: 'NMP (2018)',
    },
  ];

  return (
    <section id="top" className="border-b border-stone-300/80 bg-[#FBF9F5]">
      {/* Operational Utility Ribbon (Location, Status & Bilingual Toggle) */}
      <div className="border-b border-stone-200 bg-[#F3EFE7]/75">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-700">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1917]">
              <MapPin className="h-3.5 w-3.5 text-[#78350F]" aria-hidden="true" />
              <span>{SITE_METADATA.address}</span>
            </span>
            <span aria-hidden="true" className="hidden text-stone-400 sm:inline">
              ·
            </span>
            <span>{UI_COPY.ribbon.statusValue[lang]}</span>
          </div>

          <div
            role="group"
            aria-label={lang === 'en' ? 'Language selection' : 'Pagpili ng wika'}
            className="inline-flex items-center rounded-md border border-stone-300 bg-[#EBE6DF] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('fil')}
              aria-pressed={lang === 'fil'}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                lang === 'fil'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              Filipino
            </button>
          </div>
        </div>
      </div>

      {/* Main Exhibition Hero Split */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
                {UI_COPY.hero.kicker[lang]}
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.5rem]"
              >
                {UI_COPY.hero.headline[lang]}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-700 sm:text-[17px]">
                {UI_COPY.hero.deck[lang]}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 rounded-md bg-[#78350F] px-5 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#5C280B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
              >
                <span>{UI_COPY.hero.primaryAction[lang]}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#history"
                className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-[#F3EFE7] px-5 py-3 text-sm font-medium text-[#1C1917] hover:bg-[#EBE6DF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
              >
                <Compass className="h-4 w-4 text-[#78350F]" aria-hidden="true" />
                <span>{UI_COPY.hero.secondaryAction[lang]}</span>
              </a>
            </div>
          </div>

          {/* Right Archival Frontispiece Plate */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex h-full flex-col justify-between rounded-lg border border-stone-300 bg-[#F3EFE7] p-5">
              <div className="flex items-center justify-between gap-3 border-b border-stone-300/80 pb-3 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                <span className="whitespace-nowrap">PLATE I · FACADE STUDY</span>
                <span className="whitespace-nowrap tabular-nums">NHC 1970 · NMP 2018</span>
              </div>

              <div className="my-4 overflow-hidden rounded border border-stone-300/70 bg-[#FBF9F5] p-3">
                <svg
                  viewBox="0 0 460 300"
                  role="img"
                  aria-label={
                    lang === 'en'
                      ? 'Architectural line engraving of the Kapitan Moy Bahay na Bato facade'
                      : 'Guhit-arkitektura ng harapan ng Gusaling Kapitan Moy'
                  }
                  className="h-auto w-full"
                >
                  {/* Drafting frame and subtle scale lines */}
                  <rect
                    x="8"
                    y="8"
                    width="444"
                    height="284"
                    fill="#FBF9F5"
                    stroke="#D6CEBE"
                    strokeWidth="1"
                  />
                  <line x1="20" y1="264" x2="440" y2="264" stroke="#78350F" strokeWidth="1.2" />

                  {/* Hipped roof silhouette */}
                  <polygon
                    points="56,112 118,46 342,46 404,112"
                    fill="#E7DFD3"
                    stroke="#292524"
                    strokeWidth="1.5"
                  />
                  {/* Roof ridge & hip rafters */}
                  <line x1="118" y1="46" x2="342" y2="46" stroke="#292524" strokeWidth="2.2" />
                  <line x1="118" y1="46" x2="90" y2="112" stroke="#57534E" strokeWidth="1" />
                  <line x1="342" y1="46" x2="370" y2="112" stroke="#57534E" strokeWidth="1" />
                  {/* Roof seam lines */}
                  {[140, 175, 210, 245, 280, 315].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="46"
                      x2={x}
                      y2="112"
                      stroke="#A8A29E"
                      strokeWidth="0.7"
                      strokeDasharray="3 2"
                    />
                  ))}

                  {/* Deep eaves shadow */}
                  <rect x="64" y="112" width="332" height="8" fill="#78350F" fillOpacity="0.22" />

                  {/* Upper story timber volada */}
                  <rect
                    x="74"
                    y="120"
                    width="312"
                    height="72"
                    fill="#F7F4EE"
                    stroke="#292524"
                    strokeWidth="1.4"
                  />

                  {/* Capiz window bays (4 symmetrical bays) */}
                  {[92, 166, 240, 314].map((wx) => (
                    <g key={wx}>
                      {/* Main capiz frame */}
                      <rect
                        x={wx}
                        y="128"
                        width="54"
                        height="38"
                        fill="#EBE6DF"
                        stroke="#292524"
                        strokeWidth="1.1"
                      />
                      {/* Capiz shell lattice */}
                      <line x1={wx + 18} y1="128" x2={wx + 18} y2="166" stroke="#78716C" strokeWidth="0.7" />
                      <line x1={wx + 36} y1="128" x2={wx + 36} y2="166" stroke="#78716C" strokeWidth="0.7" />
                      <line x1={wx} y1="141" x2={wx + 54} y2="141" stroke="#78716C" strokeWidth="0.7" />
                      <line x1={wx} y1="154" x2={wx + 54} y2="154" stroke="#78716C" strokeWidth="0.7" />
                      {/* Lower ventanilla balustrade */}
                      <rect
                        x={wx}
                        y="168"
                        width="54"
                        height="18"
                        fill="#D6CEBE"
                        stroke="#292524"
                        strokeWidth="0.9"
                      />
                      {[9, 18, 27, 36, 45].map((bx) => (
                        <line
                          key={bx}
                          x1={wx + bx}
                          y1="168"
                          x2={wx + bx}
                          y2="186"
                          stroke="#44403C"
                          strokeWidth="1"
                        />
                      ))}
                    </g>
                  ))}

                  {/* Volada corbel beam strip */}
                  <rect x="74" y="192" width="312" height="7" fill="#78350F" fillOpacity="0.85" />

                  {/* Ground floor adobe masonry */}
                  <rect
                    x="84"
                    y="199"
                    width="292"
                    height="65"
                    fill="#E7E0D4"
                    stroke="#292524"
                    strokeWidth="1.4"
                  />
                  {/* Adobe masonry coursing lines */}
                  <line x1="84" y1="215" x2="376" y2="215" stroke="#A8A29E" strokeWidth="0.7" />
                  <line x1="84" y1="231" x2="376" y2="231" stroke="#A8A29E" strokeWidth="0.7" />
                  <line x1="84" y1="247" x2="376" y2="247" stroke="#A8A29E" strokeWidth="0.7" />

                  {/* Central Zaguan arched portal */}
                  <path
                    d="M 196 264 L 196 226 A 34 22 0 0 1 264 226 L 264 264 Z"
                    fill="#44403C"
                    stroke="#1C1917"
                    strokeWidth="1.4"
                  />
                  <line x1="230" y1="205" x2="230" y2="264" stroke="#FBF9F5" strokeWidth="0.9" strokeOpacity="0.5" />

                  {/* Side grilled masonry windows */}
                  {[118, 306].map((gx) => (
                    <rect
                      key={gx}
                      x={gx}
                      y="214"
                      width="36"
                      height="34"
                      fill="#292524"
                      fillOpacity="0.14"
                      stroke="#292524"
                      strokeWidth="1"
                    />
                  ))}

                  {/* 1970 NHC Marker highlight */}
                  <rect
                    x="166"
                    y="216"
                    width="18"
                    height="24"
                    rx="1"
                    fill="#78350F"
                    stroke="#FBF9F5"
                    strokeWidth="0.8"
                  />
                  <text
                    x="230"
                    y="282"
                    textAnchor="middle"
                    className="fill-stone-500 font-mono text-[9px]"
                  >
                    323 J.P. RIZAL ST. · STA. ELENA, MARIKINA
                  </text>
                </svg>
              </div>

              <figcaption className="font-serif text-xs italic leading-snug text-stone-600">
                {lang === 'en'
                  ? 'Fig. 1 — Measured facade study of the Kapitan Moy Building: steep hipped roof, cantilevered hardwood volada, sliding capiz bays, and adobe masonry silong.'
                  : 'Larawan 1 — Guhit ng harapan ng Gusaling Kapitan Moy: matarik na bubong, nakaungos na ikalawang palapag, bintanang capiz, at batong adobe sa silong.'}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Heritage Milestone Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-stone-300/80 rounded-lg border border-stone-300/80 bg-[#F7F4EE] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.figure} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif text-3xl font-semibold tracking-tight text-[#78350F] tabular-nums">
                    {item.figure}
                  </span>
                  <span className="font-mono text-[11px] text-stone-500 tabular-nums">
                    {item.refText}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-snug text-stone-700">{item.label[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
