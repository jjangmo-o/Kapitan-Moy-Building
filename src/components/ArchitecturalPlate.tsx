import { useState } from 'react';
import { Layers, ShieldAlert, Wrench } from 'lucide-react';
import {
  ARCHITECTURE_HOTSPOTS,
  ArchitectureView,
  Language,
  UI_COPY,
} from '../data/heritageData';
import { getArchitectureHotspotById } from '../utils/heritageLogic';

interface ArchitecturalPlateProps {
  lang: Language;
}

export function ArchitecturalPlate({ lang }: ArchitecturalPlateProps) {
  const [view, setView] = useState<ArchitectureView>('facade');
  const [activeId, setActiveId] = useState<string>(ARCHITECTURE_HOTSPOTS[0].id);

  const activeSpot =
    getArchitectureHotspotById(ARCHITECTURE_HOTSPOTS, activeId) ?? ARCHITECTURE_HOTSPOTS[0];

  return (
    <section id="architecture" className="scroll-mt-16 border-b border-stone-300/80 bg-[#F7F4EE]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Section Header + View Switcher */}
        <div className="flex flex-col gap-6 border-b border-stone-300/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500">
              {UI_COPY.architectureSection.eyebrow[lang]}
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
            >
              {UI_COPY.architectureSection.heading[lang]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-700">
              {UI_COPY.architectureSection.intro[lang]}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'en' ? 'Architectural drawing view' : 'Tanawin ng guhit-arkitektura'}
            className="inline-flex self-start rounded-md border border-stone-300 bg-[#EBE6DF] p-1"
          >
            <button
              type="button"
              onClick={() => setView('facade')}
              aria-pressed={view === 'facade'}
              className={`rounded px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                view === 'facade'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              {lang === 'en' ? 'Exterior Facade' : 'Harapang Bahagi'}
            </button>
            <button
              type="button"
              onClick={() => setView('section')}
              aria-pressed={view === 'section'}
              className={`rounded px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                view === 'section'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              {lang === 'en' ? 'Structural Cross-Section' : 'Kros-Seksyon ng Istruktura'}
            </button>
          </div>
        </div>

        {/* Interactive Plate + Specimen Detail Dossier */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Architectural Drawing (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-lg border border-stone-300 bg-[#FBF9F5] p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-stone-500">
                <span>
                  {view === 'facade'
                    ? lang === 'en'
                      ? 'ELEVATION · J.P. RIZAL STREET FRONTAGE'
                      : 'ELEBASYON · HARAPAN SA J.P. RIZAL ST.'
                    : lang === 'en'
                      ? 'SECTION A-A · TIMBER OVER ADOBE MASONRY'
                      : 'SEKSYON A-A · KAHOY SA IBABAW NG ADOBE'}
                </span>
                <span className="tabular-nums">SCALE 1:100</span>
              </div>

              <div className="relative w-full">
                <svg
                  viewBox="0 0 720 400"
                  role="img"
                  aria-label={
                    view === 'facade'
                      ? lang === 'en'
                        ? 'Interactive elevation diagram of Kapitan Moy Building'
                        : 'Interaktibong guhit ng harapan ng Gusaling Kapitan Moy'
                      : lang === 'en'
                        ? 'Interactive structural cross-section of Kapitan Moy Building'
                        : 'Interaktibong kros-seksiyon ng Gusaling Kapitan Moy'
                  }
                  className="h-auto w-full select-none"
                >
                  {/* Drafting Grid Backdrop */}
                  <defs>
                    <pattern id="arch-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="#E7E0D4"
                        strokeWidth="0.6"
                      />
                    </pattern>
                    <pattern id="adobe-hatch" width="28" height="16" patternUnits="userSpaceOnUse">
                      <rect width="28" height="16" fill="#E6DFD3" />
                      <path
                        d="M 0 8 L 28 8 M 14 0 L 14 8 M 0 8 L 0 16 M 28 8 L 28 16"
                        stroke="#B8AFA0"
                        strokeWidth="0.8"
                        fill="none"
                      />
                    </pattern>
                  </defs>

                  <rect x="0" y="0" width="720" height="400" fill="url(#arch-grid)" />
                  {/* Ground Line */}
                  <line x1="36" y1="360" x2="684" y2="360" stroke="#292524" strokeWidth="2" />

                  {view === 'facade' ? (
                    <g>
                      {/* Hipped Roof */}
                      <polygon
                        points="70,136 165,48 555,48 650,136"
                        fill="#DFD6C7"
                        stroke="#292524"
                        strokeWidth="1.8"
                      />
                      <line x1="165" y1="48" x2="555" y2="48" stroke="#1C1917" strokeWidth="2.5" />
                      <line x1="165" y1="48" x2="112" y2="136" stroke="#57534E" strokeWidth="1.2" />
                      <line x1="555" y1="48" x2="608" y2="136" stroke="#57534E" strokeWidth="1.2" />
                      {[195, 240, 285, 330, 375, 420, 465, 510].map((x) => (
                        <line
                          key={x}
                          x1={x}
                          y1="48"
                          x2={x}
                          y2="136"
                          stroke="#A8A29E"
                          strokeWidth="0.8"
                          strokeDasharray="4 3"
                        />
                      ))}
                      {/* Eaves Trim */}
                      <rect x="78" y="136" width="564" height="10" fill="#78350F" fillOpacity="0.25" />

                      {/* Upper Timber Floor (Volada) */}
                      <rect
                        x="94"
                        y="146"
                        width="532"
                        height="104"
                        fill="#F7F4EE"
                        stroke="#292524"
                        strokeWidth="1.6"
                      />

                      {/* 4 Symmetrical Capiz + Ventanilla Bays */}
                      {[116, 242, 368, 494].map((x) => (
                        <g key={x}>
                          <rect
                            x={x}
                            y="158"
                            width="110"
                            height="56"
                            fill="#ECE6DC"
                            stroke="#292524"
                            strokeWidth="1.3"
                          />
                          {/* Capiz Grid */}
                          {[27, 55, 82].map((dx) => (
                            <line
                              key={dx}
                              x1={x + dx}
                              y1="158"
                              x2={x + dx}
                              y2="214"
                              stroke="#78716C"
                              strokeWidth="0.8"
                            />
                          ))}
                          {[172, 186, 200].map((y) => (
                            <line
                              key={y}
                              x1={x}
                              y1={y}
                              x2={x + 110}
                              y2={y}
                              stroke="#78716C"
                              strokeWidth="0.8"
                            />
                          ))}
                          {/* Ventanillas */}
                          <rect
                            x={x}
                            y="218"
                            width="110"
                            height="24"
                            fill="#DCD3C4"
                            stroke="#292524"
                            strokeWidth="1.1"
                          />
                          {[14, 28, 42, 56, 70, 84, 98].map((bx) => (
                            <line
                              key={bx}
                              x1={x + bx}
                              y1="218"
                              x2={x + bx}
                              y2="242"
                              stroke="#44403C"
                              strokeWidth="1.4"
                            />
                          ))}
                        </g>
                      ))}

                      {/* Volada Floor Beam & Corbels */}
                      <rect x="94" y="250" width="532" height="10" fill="#78350F" />
                      {[120, 200, 280, 360, 440, 520, 595].map((cx) => (
                        <rect key={cx} x={cx} y="260" width="8" height="8" fill="#5C280B" />
                      ))}

                      {/* Ground Floor Adobe Masonry */}
                      <rect
                        x="108"
                        y="260"
                        width="504"
                        height="100"
                        fill="url(#adobe-hatch)"
                        stroke="#292524"
                        strokeWidth="1.6"
                      />

                      {/* Central Zaguan Portal */}
                      <path
                        d="M 312 360 L 312 302 A 48 30 0 0 1 408 302 L 408 360 Z"
                        fill="#3F3A36"
                        stroke="#1C1917"
                        strokeWidth="1.6"
                      />
                      <line
                        x1="360"
                        y1="272"
                        x2="360"
                        y2="360"
                        stroke="#FBF9F5"
                        strokeOpacity="0.45"
                        strokeWidth="1.2"
                      />

                      {/* Masonry Reja Windows */}
                      {[186, 480].map((wx) => (
                        <g key={wx}>
                          <rect
                            x={wx}
                            y="286"
                            width="54"
                            height="48"
                            fill="#292524"
                            fillOpacity="0.16"
                            stroke="#292524"
                            strokeWidth="1.2"
                          />
                          <line x1={wx + 18} y1="286" x2={wx + 18} y2="334" stroke="#44403C" strokeWidth="1" />
                          <line x1={wx + 36} y1="286" x2={wx + 36} y2="334" stroke="#44403C" strokeWidth="1" />
                        </g>
                      ))}

                      {/* 1970 NHC Plaque on Left Adobe Pier */}
                      <rect
                        x="132"
                        y="286"
                        width="28"
                        height="36"
                        rx="2"
                        fill="#78350F"
                        stroke="#FBF9F5"
                        strokeWidth="1"
                      />
                    </g>
                  ) : (
                    <g>
                      {/* Structural Cross Section View */}
                      {/* Roof Truss Timber Frame */}
                      <polygon
                        points="96,138 360,44 624,138"
                        fill="#ECE6DC"
                        stroke="#292524"
                        strokeWidth="1.8"
                      />
                      <line x1="360" y1="44" x2="360" y2="138" stroke="#78350F" strokeWidth="3" />
                      <line x1="230" y1="91" x2="360" y2="138" stroke="#78350F" strokeWidth="2.2" />
                      <line x1="490" y1="91" x2="360" y2="138" stroke="#78350F" strokeWidth="2.2" />
                      <line x1="160" y1="138" x2="560" y2="138" stroke="#292524" strokeWidth="3" />

                      {/* Upper Living Quarters Interior (Sala) */}
                      <rect
                        x="116"
                        y="138"
                        width="488"
                        height="112"
                        fill="#FBF9F5"
                        stroke="#292524"
                        strokeWidth="1.6"
                      />
                      {/* Calado fretwork transom hint */}
                      <rect
                        x="320"
                        y="148"
                        width="80"
                        height="20"
                        fill="none"
                        stroke="#A8A29E"
                        strokeWidth="1"
                        strokeDasharray="3 2"
                      />
                      {/* Hardwood Post Columns (Haligi) */}
                      <rect x="138" y="138" width="12" height="222" fill="#78350F" fillOpacity="0.82" />
                      <rect x="570" y="138" width="12" height="222" fill="#78350F" fillOpacity="0.82" />

                      {/* Left & Right Window Cutaways (Capiz + Ventanillas) */}
                      <rect x="116" y="162" width="14" height="54" fill="#D6CEBE" stroke="#292524" />
                      <rect x="590" y="216" width="14" height="28" fill="#D6CEBE" stroke="#292524" />

                      {/* Cantilevered Floor Joist Beam (Volada) */}
                      <rect x="108" y="246" width="504" height="14" fill="#5C280B" />

                      {/* Ground Floor Masonry Walls & Zaguan Workshop Space */}
                      <rect
                        x="138"
                        y="260"
                        width="28"
                        height="100"
                        fill="url(#adobe-hatch)"
                        stroke="#292524"
                        strokeWidth="1.6"
                      />
                      <rect
                        x="554"
                        y="260"
                        width="28"
                        height="100"
                        fill="url(#adobe-hatch)"
                        stroke="#292524"
                        strokeWidth="1.6"
                      />
                      <rect
                        x="166"
                        y="260"
                        width="388"
                        height="100"
                        fill="#EFE9DF"
                        stroke="#A8A29E"
                        strokeWidth="1"
                      />
                      {/* 1887 Shoemaker Workbench Silhouette inside Zaguan */}
                      <rect
                        x="280"
                        y="324"
                        width="72"
                        height="8"
                        fill="#78350F"
                        fillOpacity="0.7"
                      />
                      <line x1="288" y1="332" x2="288" y2="360" stroke="#78350F" strokeWidth="2.2" />
                      <line x1="344" y1="332" x2="344" y2="360" stroke="#78350F" strokeWidth="2.2" />
                      <text
                        x="360"
                        y="298"
                        textAnchor="middle"
                        className="fill-stone-600 font-mono text-[10px]"
                      >
                        1887 SILONG SHOEMAKING ATELIER
                      </text>
                      <text
                        x="360"
                        y="200"
                        textAnchor="middle"
                        className="fill-stone-500 font-mono text-[10px]"
                      >
                        UPPER SALA · PASSIVE CROSS-VENTILATION
                      </text>
                    </g>
                  )}

                  {/* Dimension Annotations */}
                  <text x="646" y="200" className="fill-stone-500 font-mono text-[9px]">
                    TIMBER
                  </text>
                  <text x="646" y="314" className="fill-stone-500 font-mono text-[9px]">
                    ADOBE
                  </text>
                </svg>

                {/* Accessible Interactive Hotspot Buttons Positioned Over the SVG */}
                <div className="pointer-events-none absolute inset-0">
                  {ARCHITECTURE_HOTSPOTS.map((spot) => {
                    const coords = view === 'facade' ? spot.facadeCoords : spot.sectionCoords;
                    const isActive = spot.id === activeSpot.id;
                    const leftPct = `${(coords.x / 720) * 100}%`;
                    const topPct = `${(coords.y / 400) * 100}%`;

                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveId(spot.id)}
                        aria-label={`${spot.index}. ${spot.name[lang]}`}
                        aria-pressed={isActive}
                        style={{ left: leftPct, top: topPct }}
                        className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border font-mono text-[11px] font-medium transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F] ${
                          isActive
                            ? 'scale-110 border-[#FBF9F5] bg-[#78350F] text-[#FBF9F5] shadow-md'
                            : 'border-[#78350F] bg-[#FBF9F5]/95 text-[#78350F] hover:scale-105 hover:bg-[#EBE6DF]'
                        }`}
                      >
                        {spot.index}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Numbered Component Selector Row */}
              <div className="mt-4 grid grid-cols-1 gap-2 border-t border-stone-200 pt-4 sm:grid-cols-2">
                {ARCHITECTURE_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeSpot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      aria-pressed={isActive}
                      className={`flex items-center gap-2 rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                        isActive
                          ? 'border-[#78350F] bg-[#EBE6DF] font-semibold text-[#1C1917]'
                          : 'border-stone-200 bg-[#FBF9F5] text-stone-700 hover:border-stone-300 hover:bg-[#F3EFE7]'
                      }`}
                    >
                      <span className="font-mono text-[11px] text-[#78350F] tabular-nums">
                        {spot.index}
                      </span>
                      <span className="truncate">{spot.name[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Accession & Structural Detail Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-stone-300 bg-[#FBF9F5] p-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
                  {lang === 'en' ? `ELEMENT ${activeSpot.index}` : `ELEMENTO ${activeSpot.index}`}
                </span>
                <span className="font-mono text-xs text-stone-500">{activeSpot.era[lang]}</span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1917]">
                {activeSpot.name[lang]}
              </h3>
              <p className="mt-1 font-mono text-xs text-stone-500">{activeSpot.vernacularTerm}</p>

              <p className="mt-4 text-sm leading-relaxed text-stone-700">
                {activeSpot.description[lang]}
              </p>

              <dl className="mt-6 divide-y divide-stone-200 border-t border-stone-200 text-sm">
                <div className="py-3.5">
                  <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    <Layers className="h-3.5 w-3.5 text-[#78350F]" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Primary Materials' : 'Pangunahing Materyales'}</span>
                  </dt>
                  <dd className="mt-1 text-stone-800">{activeSpot.material[lang]}</dd>
                </div>

                <div className="py-3.5">
                  <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    <Wrench className="h-3.5 w-3.5 text-[#78350F]" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Structural Function' : 'Gampaning Pang-istruktura'}</span>
                  </dt>
                  <dd className="mt-1 text-stone-800">{activeSpot.structuralRole[lang]}</dd>
                </div>

                <div className="pt-3.5">
                  <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Conservation Note' : 'Tala sa Konserbasyon'}</span>
                  </dt>
                  <dd className="mt-1 text-stone-800">{activeSpot.conservationNote[lang]}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
