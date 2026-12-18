export type Language = 'en' | 'fil';

export interface LocalizedText {
  en: string;
  fil: string;
}

export type TimelineCategory = 'all' | 'craft' | 'civic' | 'preservation';

export interface TimelineEntry {
  id: string;
  yearLabel: string;
  sortYear: number;
  category: Exclude<TimelineCategory, 'all'>;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  sourceRef: string;
}

export type ArchitectureView = 'facade' | 'section';

export interface ArchitectureHotspot {
  id: string;
  index: string;
  name: LocalizedText;
  vernacularTerm: string;
  era: LocalizedText;
  material: LocalizedText;
  facadeCoords: { x: number; y: number };
  sectionCoords: { x: number; y: number };
  description: LocalizedText;
  structuralRole: LocalizedText;
  conservationNote: LocalizedText;
}

export interface WorkshopMetric {
  year: string;
  countLabel: LocalizedText;
  numericValue: number | null;
  context: LocalizedText;
  citation: string;
}

export interface SourceDiscrepancy {
  id: string;
  topic: LocalizedText;
  commonClaim: LocalizedText;
  verifiedRecord: LocalizedText;
  evidenceNote: LocalizedText;
  citation: string;
}

export interface ConservationStep {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  stakeholder: LocalizedText;
}

export interface BibliographyEntry {
  id: string;
  type: 'primary' | 'secondary';
  author: string;
  year: string;
  title: string;
  publication: string;
  url: string;
}

export const SITE_METADATA = {
  title: {
    en: 'Kapitan Moy Building',
    fil: 'Gusaling Kapitan Moy',
  },
  subtitle: {
    en: 'Birthplace of Marikina Shoemaking & Cultural Heritage Monograph',
    fil: 'Unang Pagawaan ng Sapatos sa Marikina at Monograpong Pangkultura',
  },
  address: '323 J.P. Rizal Street, Barangay Sta. Elena, Marikina City',
  coordinates: '14.6331° N, 121.0964° E',
  accessionCode: 'NMP-ICP-2018 · NHC-1970',
  pdfPath: './assets/aistudio/Federico___Final_Activity_793f1e65.pdf',
  pdfAuthor: 'John Richard J. Federico, BSCS 4-1',
  pdfCourse: 'Readings in Philippine History · Dec 18, 2026',
};

export const UI_COPY = {
  nav: {
    overview: { en: 'Overview', fil: 'Buod' },
    history: { en: 'History', fil: 'Kasaysayan' },
    architecture: { en: 'Architecture', fil: 'Arkitektura' },
    conservation: { en: 'Conservation', fil: 'Pangangalaga' },
    sources: { en: 'Sources', fil: 'Mga Batis' },
    cta: { en: 'Visit & Archive', fil: 'Bisita at Arkibo' },
  },
  ribbon: {
    locationLabel: { en: 'Location', fil: 'Lokasyon' },
    statusLabel: { en: 'Designation', fil: 'Pagkilala' },
    statusValue: {
      en: 'NHC Marker (1970) · NMP Important Cultural Property (2018)',
      fil: 'Pananda ng NHC (1970) · Mahalagang Ari-ariang Pangkultura (2018)',
    },
    currentUseLabel: { en: 'Current Role', fil: 'Kasalukuyang Gamit' },
    currentUseValue: {
      en: 'Marikina Cultural Center (Sentrong Pangkultura)',
      fil: 'Sentrong Pangkultura ng Marikina',
    },
  },
  hero: {
    kicker: {
      en: 'HISTORIC BAHAY NA BATO · BARANGAY STA. ELENA, MARIKINA',
      fil: 'MAKASAYSAYANG BAHAY NA BATO · BARANGAY STA. ELENA, MARIKINA',
    },
    headline: {
      en: 'Where One Disassembled Shoe Built a City’s Craft',
      fil: 'Kung Saan Isang Kinalas na Sapatos ang Bumuhay sa Lungsod',
    },
    deck: {
      en: 'Inside this Spanish-colonial stone-and-timber home at 323 J.P. Rizal Street, Don Laureano “Kapitan Moy” Guevara and three companions reverse-engineered an imported pair of shoes in late 1887—igniting the craft that crowned Marikina the Shoe Capital of the Philippines.',
      fil: 'Sa loob ng bahay na bato sa 323 J.P. Rizal Street noong huling bahagi ng 1887, kinalas at pinag-aralan nina Don Laureano “Kapitan Moy” Guevara at tatlong kasama ang isang pares ng imported na sapatos—na naging mitsa ng industriyang nagbigay sa Marikina ng titulong “Shoe Capital of the Philippines.”',
    },
    primaryAction: {
      en: 'Inspect Architecture Plate',
      fil: 'Suriin ang Arkitektura',
    },
    secondaryAction: {
      en: 'Explore Historical Timeline',
      fil: 'Galugarin ang Kasaysayan',
    },
  },
  overview: {
    eyebrow: { en: '01 · Curatorial Overview', fil: '01 · Pangkalahatang-Ideya' },
    heading: {
      en: 'A Living Monument of Domestic Craft and Civic Endurance',
      fil: 'Buhay na Bantayog ng Katutubong Sipag at Kasaysayan',
    },
    leadParagraph: {
      en: 'Constructed during the Spanish colonial era in the heart of old Mariquina near Nuestra Señora de los Desamparados Church and the Museo ng Sapatos, the Kapitan Moy Building is the ancestral birthplace of Don Laureano Guevara (1851–1891). Without formal shoemaking instruction, Kapitan Moy, Tiburcio Eustaquio, Ambrosio Sta. Ines, and Gervacio Carlos dismantled an imported shoe purchased in Manila and mastered its construction.',
      fil: 'Itinayo noong panahon ng mga Espanyol sa makasaysayang sentro ng Marikina malapit sa Simbahan ng Nuestra Señora de los Desamparados at Museo ng Sapatos, ang Gusaling Kapitan Moy ang tahanang pinagsilangan ni Don Laureano Guevara (1851–1891). Nang walang pormal na pagsasanay, pinag-aralan nila nina Tiburcio Eustaquio, Ambrosio Sta. Ines, at Gervacio Carlos ang paggawa ng sapatos mula sa isang imported na pares mula Maynila.',
    },
    secondParagraph: {
      en: 'Rather than guarding the trade, Guevara taught neighbors free of charge, turning household silong spaces into neighborhood ateliers. Over the next century, the building itself absorbed the shifting chapters of Philippine history—serving as an American military post, a Japanese World War II headquarters, and a public schoolhouse before its 1968 conversion into a cultural sanctuary.',
      fil: 'Sa halip na sarilinin ang kaalaman, itinuro ni Guevara nang libre ang paggawa ng sapatos sa kaniyang mga kababayan, kaya mabilis itong kumalat sa mga tahanan. Sa paglipas ng mga dekada, nasaksihan mismo ng gusali ang iba’t ibang yugto ng kasaysayan: naging himpilan ng mga Amerikano, punong-himpilan ng mga Hapones noong Ikalawang Digmaang Pandaigdig, at paaralan bago ginawang sentrong pangkultura.',
    },
    pullQuote: {
      en: '“Because no primary biography of Kapitan Moy survives from his lifetime, this stone-and-timber house and its 1970 historical marker remain our strongest physical proof of where Philippine shoemaking began.”',
      fil: '“Dahil walang mababasang primaryang batis tungkol mismo sa buhay ni Kapitan Moy, ang gusali at ang panandang pangkasaysayan nito ang pinakamatibay na pisikal na patunay kung saan nagsimula ang industriya ng sapatos sa Marikina.”',
    },
    pullQuoteSource: {
      en: 'Historiographical Assessment · After Tugano (2020) & NHC (1970)',
      fil: 'Tala ng Pagsusuri · Batay kay Tugano (2020) at NHC (1970)',
    },
  },
  architectureSection: {
    eyebrow: { en: '02 · Architectural Monograph', fil: '02 · Monograpo sa Arkitektura' },
    heading: {
      en: 'Anatomy of a Marikina Bahay na Bato',
      fil: 'Anatomiya ng Bahay na Bato sa Marikina',
    },
    intro: {
      en: 'Designed for the flood-prone Marikina River valley and tropical monsoon climate, the building follows classic two-tier Bahay na Bato engineering: a solid adobe-stone base supporting an airy hardwood upper residence. Select any numbered marker or switch views below to examine each structural element.',
      fil: 'Idinisenyo para sa lambak ng Ilog Marikina at klimang tropikal, sinusunod ng gusali ang klasikong dalawang-palapag na bahay na bato: matibay na batong adobe sa ibaba at maaliwalas na kahoy sa itaas. Pindutin ang bawat numero o ilipat ang tanawin upang suriin ang bawat bahagi.',
    },
  },
  historySection: {
    eyebrow: { en: '03 · Chronology & Industrial Growth', fil: '03 · Kronolohiya at Paglago ng Industriya' },
    heading: {
      en: 'From One Household Workshop to Shoe Capital',
      fil: 'Mula sa Isang Tahanan Hanggang Maging Shoe Capital',
    },
    intro: {
      en: 'Trace how a single 1887 workshop expanded into a national industrial cluster, weathered wartime occupations, and faces modern economic pressures today.',
      fil: 'Sundan kung paano lumago ang nag-iisang pagawaan noong 1887 patungo sa pangunahing sentro ng sapatos sa bansa, nagdaan sa mga digmaan, at humaharap sa makabagong hamon.',
    },
  },
  historiographySection: {
    eyebrow: { en: '04 · Source Criticism & Verification', fil: '04 · Pagsusuri ng mga Batis' },
    heading: {
      en: 'Separating Archival Fact from Online Myth',
      fil: 'Paghihiwalay ng Katotohanang Pangkasaysayan sa Maling Impormasyon',
    },
    intro: {
      en: 'Secondary blogs frequently repeat conflicting dates for Kapitan Moy’s birth, workshop founding, and house construction. Toggle each dossier card to compare popular online claims against primary markers and peer-reviewed scholarship.',
      fil: 'Madalas magkaiba-iba ang mga petsang kumakalat sa internet tungkol kay Kapitan Moy at sa gusali. Suriin sa ibaba ang paghahambing ng karaniwang maling akala laban sa beripikadong primarya at akademikong batis.',
    },
  },
  conservationSection: {
    eyebrow: { en: '05 · Current Condition & Civic Stewardship', fil: '05 · Kasalukuyang Kalagayan at Pangangalaga' },
    heading: {
      en: 'Safeguarding the Structure and the Craft',
      fil: 'Pangangalaga sa Gusali at sa Buhay na Tradisyon',
    },
    intro: {
      en: 'Active today as Sentrong Pangkultura ng Marikina with a heritage restaurant inside, the structure suffered tornado damage on September 14, 2018 while local shoemakers declined to roughly 200 registered makers by March 2025. Commit to tangible civic steps below.',
      fil: 'Aktibong ginagamit ngayon bilang Sentrong Pangkultura ng Marikina na may kainan sa loob, napinsala ang gusali ng buhawi noong Setyembre 14, 2018 habang bumaba sa humigit-kumulang 200 ang rehistradong sapatero noong Marso 2025. Piliin ang mga hakbang na maaari mong isabuhay.',
    },
  },
  sourcesSection: {
    eyebrow: { en: '06 · Visitor Guide & Bibliography', fil: '06 · Gabay sa Pagbisita at Bibliograpiya' },
    heading: {
      en: 'Primary Sources, Scholarship & Field Visit',
      fil: 'Mga Primaryang Batis, Sanggunian at Pagbisita',
    },
  },
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: '1780s-settlement',
    yearLabel: 'c. 1780s',
    sortYear: 1780,
    category: 'civic',
    title: {
      en: 'Guevara Family Settles in Mariquina',
      fil: 'Paninirahan ng Pamilyang Guevara sa Mariquina',
    },
    summary: {
      en: 'Ancestors of Don Laureano Guevara establish roots in the town of Mariquina.',
      fil: 'Nanirahan sa bayan ng Mariquina ang mga magulang at ninuno ng pamilyang Guevara.',
    },
    detail: {
      en: 'While popular websites often claim the house was built in 1780, historian A. C. J. Tugano (2020) clarifies that archival records place the Guevara parents’ settlement in Mariquina around the 1780s without documenting an exact construction year.',
      fil: 'Bagama’t madalas sabihin sa internet na itinayo ang bahay noong 1780, nilinaw ni Tugano (2020) na ang mga magulang ng mga Guevara ay nanirahan sa Mariquina noong bandang 1780—walang naitalang eksaktong taon ng pagtatayo ng gusali.',
    },
    sourceRef: 'Tugano (2020)',
  },
  {
    id: '1851-birth',
    yearLabel: 'Jul 4, 1851',
    sortYear: 1851,
    category: 'civic',
    title: {
      en: 'Birth of Don Laureano “Kapitan Moy” Guevara',
      fil: 'Kapanganakan ni Don Laureano “Kapitan Moy” Guevara',
    },
    summary: {
      en: 'Born inside the ancestral Bahay na Bato along J.P. Rizal Street in Sta. Elena.',
      fil: 'Isinilang sa loob ng minanang bahay na bato sa Barangay Sta. Elena, Marikina.',
    },
    detail: {
      en: 'Laureano Guevara grew up to become a respected municipal leader (Capitan Municipal) and community innovator whose curiosity transformed Marikina’s agricultural town economy.',
      fil: 'Lumaki si Laureano Guevara bilang iginagalang na pinunong-bayan at tagapagtaguyod ng kabuhayan na bumago sa ekonomiya ng Marikina.',
    },
    sourceRef: 'NHC (1970); Tugano (2020)',
  },
  {
    id: '1887-shoemaking',
    yearLabel: 'Late 1887',
    sortYear: 1887,
    category: 'craft',
    title: {
      en: 'First Shoe Workshop Established Inside the House',
      fil: 'Itinatag ang Unang Pagawaan ng Sapatos sa Loob ng Bahay',
    },
    summary: {
      en: 'Kapitan Moy and three partners disassemble and replicate an imported pair of shoes.',
      fil: 'Kinalas at ginaya nina Kapitan Moy at tatlong kasama ang isang pares ng imported na sapatos.',
    },
    detail: {
      en: 'Working alongside Tiburcio Eustaquio, Ambrosio Sta. Ines, and Gervacio Carlos without formal schooling in cobbling, Guevara studied imported footwear bought in Manila, reconstructed the patterns and lasts, and began teaching neighbors for free.',
      fil: 'Kasama sina Tiburcio Eustaquio, Ambrosio Sta. Ines, at Gervacio Carlos, pinag-aralan nila nang walang pormal na pagsasanay ang mga sapatos na nabibili sa Maynila at itinuro nang libre ang kasanayan sa mga kababayan.',
    },
    sourceRef: 'NHC (1970); Ocampo (2020); Tugano (2020)',
  },
  {
    id: '1891-expansion',
    yearLabel: '1891',
    sortYear: 1891,
    category: 'craft',
    title: {
      en: 'Over 15 Town Workshops at Kapitan Moy’s Passing',
      fil: 'Mahigit 15 Pagawaan nang Pumanaw si Kapitan Moy',
    },
    summary: {
      en: 'Free apprenticeship spreads home-based shoemaking across Marikina households.',
      fil: 'Mabilis na kumalat sa mga tahanan sa bayan ang libre niyang pagtuturo ng pagsasapatos.',
    },
    detail: {
      en: 'By the time Don Laureano Guevara passed away in 1891, the experimental workshop had multiplied into more than fifteen active neighborhood shoemaking shops across Marikina.',
      fil: 'Nang pumanaw siya noong 1891, mahigit labinlimang pagawaan ng sapatos na ang aktibo sa buong bayan dahil sa bukas-palad niyang pagtuturo.',
    },
    sourceRef: 'Tugano (2020)',
  },
  {
    id: '1898-1945-occupations',
    yearLabel: '1898–1945',
    sortYear: 1942,
    category: 'civic',
    title: {
      en: 'Garrison, Wartime Headquarters & Schoolhouse',
      fil: 'Himpilan sa Panahon ng Digmaan at Paaralan',
    },
    summary: {
      en: 'The building witnesses colonial transitions and World War II occupation.',
      fil: 'Naging himpilan ng mga Amerikano, punong-himpilan ng mga Hapones, at paaralan.',
    },
    detail: {
      en: 'Beyond industry history, the structure bears layered national memory: commandeered as an American military post, used as Japanese Imperial headquarters during World War II, and later repurposed as a local schoolhouse.',
      fil: 'Hindi lamang industriya ang pinagdaanan ng gusali: ginawa itong himpilan ng mga Amerikano, punong-himpilan ng mga Hapones noong Ikalawang Digmaang Pandaigdig, at naging paaralan bago ginawang museo.',
    },
    sourceRef: 'Tugano (2020); NHC (1970)',
  },
  {
    id: '1935-1956-boom',
    yearLabel: '1935–1956',
    sortYear: 1956,
    category: 'craft',
    title: {
      en: '139 Workshops & “Shoe Capital of the Philippines”',
      fil: '139 Pagawaan at Titulong “Shoe Capital of the Philippines”',
    },
    summary: {
      en: 'Marikina grows to 139 workshops in 1935 and earns national recognition in 1956.',
      fil: 'Lumago sa 139 pagawaan noong 1935 at kinilalang Shoe Capital noong 1956.',
    },
    detail: {
      en: 'Sustained generational craftsmanship transformed Marikina into the country’s premier footwear cluster, supporting thousands of Marikeño families for over a century.',
      fil: 'Naging pangunahing sentro ng buong industriya ng sapatos sa bansa ang Marikina na nagbigay-kabuhayan sa libu-libong pamilyang Marikenyo nang mahigit isang siglo.',
    },
    sourceRef: 'Tugano (2020); Scott (2005)',
  },
  {
    id: '1968-1970-recognition',
    yearLabel: '1968–1970',
    sortYear: 1970,
    category: 'preservation',
    title: {
      en: 'Museum Resolution & NHC Historical Marker',
      fil: 'Resolusyon Bilang Museo at Pananda ng NHC',
    },
    summary: {
      en: 'Municipal resolution (July 2, 1968) and NHC plaque installation (April 16, 1970).',
      fil: 'Ipinasya ng kapulungang-bayan noong Hulyo 2, 1968 at nilagyan ng pananda noong Abril 16, 1970.',
    },
    detail: {
      en: 'Following the town council’s July 2, 1968 decision to preserve the building as a museum, the National Historical Commission unveiled its official bronze marker on April 16, 1970.',
      fil: 'Matapos ang kapasyahan ng kapulungang-bayan noong Hulyo 2, 1968 na gawing museo ang tahanan, inilagay ng National Historical Commission ang opisyal na pananda noong Abril 16, 1970.',
    },
    sourceRef: 'NHC (1970)',
  },
  {
    id: '2015-shoe-zone',
    yearLabel: '2015',
    sortYear: 2015,
    category: 'preservation',
    title: {
      en: 'Marikina City Ordinance No. 077, s. 2015',
      fil: 'Ordinansa Blg. 077, Serye ng 2015 ng Marikina',
    },
    summary: {
      en: 'City Council declares all of Marikina a “Shoe Zone” in honor of Kapitan Moy.',
      fil: 'Idineklara ng Sangguniang Panlungsod na “Shoe Zone” ang buong lungsod.',
    },
    detail: {
      en: 'The municipal ordinance explicitly mandates preserving the heritage of Kapitan Moy as the city’s pioneer shoemaker since 1887 as a cornerstone of Marikina’s civic identity.',
      fil: 'Tahasang binanggit sa ordinansa ang layuning mapanatili ang pamana ni Kapitan Moy bilang unang manggagawa ng sapatos sa lungsod mula pa noong 1887.',
    },
    sourceRef: 'Sangguniang Panlungsod ng Marikina (2015)',
  },
  {
    id: '2018-icp-tornado',
    yearLabel: '2018',
    sortYear: 2018,
    category: 'preservation',
    title: {
      en: 'Important Cultural Property & Tornado Resilience',
      fil: 'Mahalagang Ari-ariang Pangkultura at Hamon ng Buhawi',
    },
    summary: {
      en: 'National Museum lists the site in 2018; September 14 tornado underscores conservation urgency.',
      fil: 'Idineklara ng Pambansang Museo noong 2018; napinsala ng buhawi noong Setyembre 14, 2018.',
    },
    detail: {
      en: 'Listed by the National Museum of the Philippines among Marikina’s Important Cultural Properties, the landmark also endured storm damage when a tornado struck Barangays San Roque and Sta. Elena on September 14, 2018.',
      fil: 'Isinama ng Pambansang Museo sa talaan ng mga Mahalagang Ari-ariang Pangkultura ng Marikina, habang ang buhawi noong Setyembre 14, 2018 ay nagpakita ng kahalagahan ng regular na inspeksiyon at konserbasyon.',
    },
    sourceRef: 'NMP (2018); Tabios (2018)',
  },
  {
    id: '2025-present',
    yearLabel: '2025–Present',
    sortYear: 2025,
    category: 'craft',
    title: {
      en: 'Cultural Center & Reviving a Threatened Craft',
      fil: 'Sentrong Pangkultura at Muling Pagpapayabong ng Industriya',
    },
    summary: {
      en: 'Active cultural venue today, while roughly 200 registered shoemakers keep the tradition alive.',
      fil: 'Aktibong Sentrong Pangkultura habang humaharap sa hamon ang ~200 rehistradong sapatero.',
    },
    detail: {
      en: 'Since 1990s trade liberalization and cheap imports, Marikina’s shoemakers declined to roughly 200 registered makers as of March 2025. Youth initiatives, hackathons, and heritage tourism around Kapitan Moy aim to revitalize the craft.',
      fil: 'Mula dekada 1990 dahil sa murang imported na sapatos, bumaba sa mga 200 ang rehistradong sapatero noong Marso 2025. Ang mga programang pangkabataan at pagpapahalaga sa Gusaling Kapitan Moy ay naglalayong buhaying muli ang industriya.',
    },
    sourceRef: 'Scott (2005); Domingo (2025); Tugano (2020)',
  },
];

export const ARCHITECTURE_HOTSPOTS: ArchitectureHotspot[] = [
  {
    id: 'zaguan',
    index: '01',
    name: {
      en: 'Adobe Stone Ground Story (Silong & Zaguan)',
      fil: 'Batong Adobe sa Silong at Zaguan',
    },
    vernacularTerm: 'Silong / Zaguan · Mampostería de Adobe',
    era: {
      en: 'Spanish Colonial Foundation',
      fil: 'Pundasyon Mula Panahon ng Espanyol',
    },
    material: {
      en: 'Quarried volcanic tuff (adobe) blocks with lime mortar',
      fil: 'Tinabas na batong adobe na pinagkabit ng apog (lime mortar)',
    },
    facadeCoords: { x: 250, y: 315 },
    sectionCoords: { x: 260, y: 315 },
    description: {
      en: 'The thick lower masonry walls create a cool, shaded ground level originally used for carriages, storage, and domestic work—and in late 1887, the improvised workshop where Kapitan Moy and his companions dismantled imported shoes.',
      fil: 'Ang makakapal na pader na bato sa unang palapag ay nagbibigay ng malamig na silong para sa karwahe at imbakan—at noong 1887, dito nagsimula ang pagkakalas at paggawa nina Kapitan Moy ng unang mga sapatos sa Marikina.',
    },
    structuralRole: {
      en: 'Resists rising moisture from the Marikina River floodplain while anchoring the timber upper house against lateral seismic loads.',
      fil: 'Panlaban sa baha at halumigmig ng lambak ng Marikina at nagsisilbing matibay na pundasyon laban sa lindol.',
    },
    conservationNote: {
      en: 'Requires breathable lime-based conservation plaster rather than modern non-porous cement so trapped ground moisture can evaporate.',
      fil: 'Nangangailangan ng maingat na pagkukumpuni gamit ang apog upang hindi maipon ang halumigmig sa loob ng lumang adobe.',
    },
  },
  {
    id: 'volada',
    index: '02',
    name: {
      en: 'Cantilevered Upper Gallery (Volada)',
      fil: 'Nakaungos na Ikalawang Palapag (Volada)',
    },
    vernacularTerm: 'Volada · Tabla at Kahoy na Balangkas',
    era: {
      en: '19th-Century Domestic Timber Framing',
      fil: 'Ika-19 na Siglong Balangkas na Kahoy',
    },
    material: {
      en: 'Philippine hardwood joists (molave / narra) with tongue-and-groove planks',
      fil: 'Matitibay na kahoy na molave at narra sa mga biga at sahig',
    },
    facadeCoords: { x: 475, y: 238 },
    sectionCoords: { x: 495, y: 238 },
    description: {
      en: 'Extending slightly beyond the stone base along J.P. Rizal Street, the timber upper story houses the principal residential halls (sala), creating a shaded walkway overhang below.',
      fil: 'Bahagyang nakaungos ang kahoy na itaas na palapag lampas sa pader na adobe sa kahabaan ng J.P. Rizal Street, na nagbibigay ng lilim sa ibaba at maluwag na bulwagan sa itaas.',
    },
    structuralRole: {
      en: 'Protects the adobe masonry beneath from monsoon downpours while decoupling lighter, flexible timber joinery from the rigid stone foundation.',
      fil: 'Pinoprotektahan ang batong pader sa ulan habang nagbibigay ng magaan ngunit matibay na silid sa itaas.',
    },
    conservationNote: {
      en: 'Regular structural timber inspections are essential after typhoons and active public dining/event use.',
      fil: 'Mahalaga ang regular na inspeksiyon ng mga biga lalo na dahil aktibo itong ginagamit bilang kainan at sentro ng pagtitipon.',
    },
  },
  {
    id: 'capiz',
    index: '03',
    name: {
      en: 'Sliding Capiz Shell Windows (Conchas)',
      fil: 'Dumadausdusang Bintanang Capiz (Conchas)',
    },
    vernacularTerm: 'Bintanang Capiz · Placuna placenta',
    era: {
      en: 'Traditional Tropical Fenestration',
      fil: 'Tradisyonal na Bintanang Tropikal',
    },
    material: {
      en: 'Translucent windowpane oyster shells set in pegged hardwood mullions',
      fil: 'Nanganganinag na kabibeng capiz sa pinagkabit na kahoy na hamba',
    },
    facadeCoords: { x: 355, y: 175 },
    sectionCoords: { x: 175, y: 175 },
    description: {
      en: 'Wide bays of gridded capiz panels slide effortlessly along wooden sill grooves, transforming the upper living quarters into an open-air pavilion or a softly lit sanctuary during storms.',
      fil: 'Malalawak na hanay ng bintanang capiz na dumadausdos sa kahoy na gabay, nagpapapasok ng banayad na liwanag habang nagsisilbing panangga sa bagyo kapag isinara.',
    },
    structuralRole: {
      en: 'Filters intense tropical sunlight into warm, glare-free interior illumination without trapping heat like clear glass.',
      fil: 'Sinasala ang matinding sikat ng araw upang maging malambot na liwanag sa loob nang hindi nakukulong ang init.',
    },
    conservationNote: {
      en: 'Delicate shell panes and wooden tracks suffered wind vulnerability during the September 14, 2018 Sta. Elena tornado.',
      fil: 'Madaling mapinsala ng malakas na hangin gaya noong buhawi ng Setyembre 14, 2018 sa Sta. Elena.',
    },
  },
  {
    id: 'ventanillas',
    index: '04',
    name: {
      en: 'Floor-Level Ventanillas & Balustrades',
      fil: 'Ventanilla at Barandilya sa Ibabang Bahagi',
    },
    vernacularTerm: 'Ventanillas · Barandillas',
    era: {
      en: 'Passive Cross-Ventilation Engineering',
      fil: 'Likas na Daloy ng Hangin',
    },
    material: {
      en: 'Turned wooden balusters and sliding timber shutters',
      fil: 'Kinorteng kahoy na barandilya at dumadausdusang takip',
    },
    facadeCoords: { x: 550, y: 215 },
    sectionCoords: { x: 555, y: 215 },
    description: {
      en: 'Positioned directly beneath the primary capiz window sills down to the floor planks, these secondary low-level vents allow breezes to sweep across ankles and cool the upper room even when main shutters are closed.',
      fil: 'Nasa ilalim mismo ng malalaking bintana hanggang sahig, nagpapapasok ang mga ventanilla ng malamig na hangin sa sahig kahit nakasara ang pangunahing bintana.',
    },
    structuralRole: {
      en: 'Completes the stack-effect passive cooling cycle alongside high ceilings and slatted interior transoms (calado).',
      fil: 'Katuwang ng matataas na kisame at calado sa tuloy-tuloy na bentilasyon ng gusali.',
    },
    conservationNote: {
      en: 'Keep original baluster profiles unpainted with heavy synthetic coatings that obscure wood grain and jam sliding tracks.',
      fil: 'Panatilihin ang orihinal na hugis ng kahoy at iwasang barahan ng makapal na pintura ang mga daanan ng hangin.',
    },
  },
  {
    id: 'roof',
    index: '05',
    name: {
      en: 'Steep Hipped Roof & Deep Eaves',
      fil: 'Matarik na Bubong at Malapad na Alero',
    },
    vernacularTerm: 'Bubong na Kwatro Aguas · Alero',
    era: {
      en: 'Monsoon-Adapted Roof Geometry',
      fil: 'Bubong na Angkop sa Habagat at Bagyo',
    },
    material: {
      en: 'Heavy timber trusses with pitched galvanized/clay roofing and deep eaves',
      fil: 'Matitibay na tahilan at malapad na alero laban sa ulan',
    },
    facadeCoords: { x: 360, y: 78 },
    sectionCoords: { x: 360, y: 82 },
    description: {
      en: 'A steeply pitched four-sided hipped roof sheds intense tropical rainfall rapidly while generous eaves cast deep shade over the upper capiz windows and timber wallboards.',
      fil: 'Mabilis nitong pinadadaloy ang malakas na ulan habang nililiman ng malapad na alero ang buong ikalawang palapag.',
    },
    structuralRole: {
      en: 'Aerodynamic hipped profile reduces wind uplift compared to exposed gables during Philippine typhoons.',
      fil: 'Binabawasan ang lakas ng hampas ng hangin sa panahon ng bagyo kumpara sa patag o patulis na dingding.',
    },
    conservationNote: {
      en: 'Post-typhoon roof truss checks were highlighted as urgent following the 2018 tornado impact in Barangay Sta. Elena.',
      fil: 'Tinukoy na pangunahing prayoridad ang inspeksiyon ng bubong pagkatapos ng malalakas na bagyo at buhawi.',
    },
  },
  {
    id: 'marker',
    index: '06',
    name: {
      en: '1970 NHC Marker & Heritage Threshold',
      fil: 'Pananda ng NHC (1970) at Bungad ng Kasaysayan',
    },
    vernacularTerm: 'Panandang Pangkasaysayan · Abril 16, 1970',
    era: {
      en: 'National Heritage Recognition (1970 & 2018)',
      fil: 'Pambansang Pagkilala (1970 at 2018)',
    },
    material: {
      en: 'Cast historical marker mounted at the J.P. Rizal Street masonry facade',
      fil: 'Opisyal na panandang tanso sa harapan ng gusali sa J.P. Rizal St.',
    },
    facadeCoords: { x: 145, y: 295 },
    sectionCoords: { x: 120, y: 295 },
    description: {
      en: 'Installed by the National Historical Commission on April 16, 1970 and titled “Unang Pagawaan ng Sapatos sa Marikina,” this plaque anchors both the 1887 founding date and the July 2, 1968 museum resolution.',
      fil: 'Inilagay ng National Historical Commission noong Abril 16, 1970 na may pamagat na “Unang Pagawaan ng Sapatos sa Marikina,” na nagtatala ng 1887 simula at Hulyo 2, 1968 resolusyon.',
    },
    structuralRole: {
      en: 'Serves as the primary public historical record standing directly on the verified site at 323 J.P. Rizal Street.',
      fil: 'Nagsisilbing pinakamatibay na pampublikong dokumento at saksi sa mismong kinatatayuan ng gusali.',
    },
    conservationNote: {
      en: 'Visitors must never deface or lean heavy objects against the plaque; any vandalism must be reported to Marikina Tourism or NHCP.',
      fil: 'Ipinagbabawal ang paggalaw o pagsulat sa pananda; iulat agad sa Marikina Tourism Office o NHCP ang anumang pinsala.',
    },
  },
];

export const WORKSHOP_METRICS: WorkshopMetric[] = [
  {
    year: '1887',
    countLabel: { en: '1 Workshop', fil: '1 Pagawaan' },
    numericValue: 1,
    context: {
      en: 'First workshop inside Kapitan Moy’s house',
      fil: 'Unang pagawaan sa loob ng bahay ni Kapitan Moy',
    },
    citation: 'NHC (1970)',
  },
  {
    year: '1891',
    countLabel: { en: '15+ Workshops', fil: '15+ Pagawaan' },
    numericValue: 15,
    context: {
      en: 'Town workshops active at Kapitan Moy’s death',
      fil: 'Mga pagawaan sa bayan nang siya ay pumanaw',
    },
    citation: 'Tugano (2020)',
  },
  {
    year: '1935',
    countLabel: { en: '139 Workshops', fil: '139 Pagawaan' },
    numericValue: 139,
    context: {
      en: 'Rapid pre-war expansion across Marikina',
      fil: 'Mabilis na paglago bago ang digmaan',
    },
    citation: 'Tugano (2020)',
  },
  {
    year: '1956',
    countLabel: { en: 'Shoe Capital', fil: 'Shoe Capital' },
    numericValue: null,
    context: {
      en: 'Proclaimed “Shoe Capital of the Philippines”',
      fil: 'Itinanghal na “Shoe Capital of the Philippines”',
    },
    citation: 'Tugano (2020); Scott (2005)',
  },
  {
    year: 'Mar 2025',
    countLabel: { en: '~200 Registered', fil: '~200 Rehistrado' },
    numericValue: 200,
    context: {
      en: 'Registered makers amid import pressure & youth shortage',
      fil: 'Rehistradong sapatero sa gitna ng mga hamon',
    },
    citation: 'Domingo (2025); Scott (2005)',
  },
];

export const SOURCE_DISCREPANCIES: SourceDiscrepancy[] = [
  {
    id: 'birthdate',
    topic: {
      en: 'Birthdate of Kapitan Moy',
      fil: 'Kapanganakan ni Kapitan Moy',
    },
    commonClaim: {
      en: 'Alternative secondary sources sometimes cite May 16, 1858 or July 4, 1861.',
      fil: 'May mga sangguniang nagbibigay ng Mayo 16, 1858 o Hulyo 4, 1861.',
    },
    verifiedRecord: {
      en: 'July 4, 1851 (1851–1891)',
      fil: 'Hulyo 4, 1851 (1851–1891)',
    },
    evidenceNote: {
      en: 'Adopted by historian A. C. J. Tugano (2020) in HASAAN after cross-referencing Marikina biographical records, while explicitly noting the variant dates.',
      fil: 'Ginamit ni Tugano (2020) matapos suriin ang mga tala sa kasaysayang Mariqueño, habang binanggit ang mga iba pang petsang lumalabas.',
    },
    citation: 'Tugano (2020), pp. 48–86',
  },
  {
    id: 'shoemaking-start',
    topic: {
      en: 'Start of Shoemaking: 1881 or 1887?',
      fil: 'Simula ng Paggawa ng Sapatos: 1881 o 1887?',
    },
    commonClaim: {
      en: 'Several online articles claim Kapitan Moy opened the first workshop in 1881.',
      fil: 'May mga artikulong nagsasabing 1881 nagsimula ang pagawaan.',
    },
    verifiedRecord: {
      en: 'Late 1887 (1881 was his wedding year)',
      fil: 'Huling bahagi ng 1887 (kasal niya ang 1881)',
    },
    evidenceNote: {
      en: 'Both the primary 1970 NHC historical marker on site and Tugano (2020) confirm 1887 as the start of shoemaking; 1881 was the year of Kapitan Moy’s marriage.',
      fil: 'Parehong pinatutunayan ng pananda ng NHC (1970) at ni Tugano (2020) na 1887 nagsimula ang paggawa ng sapatos; 1881 ang taon ng kaniyang kasal.',
    },
    citation: 'NHC (1970); Tugano (2020)',
  },
  {
    id: 'museum-resolution',
    topic: {
      en: 'Museum Conversion Resolution Date',
      fil: 'Resolusyon Upang Gawing Museo',
    },
    commonClaim: {
      en: 'Ocampo’s (2020) English translation rendered the resolution year as 1958.',
      fil: 'Lumalabas na 1958 sa salin sa Ingles ni Ocampo (2020).',
    },
    verifiedRecord: {
      en: 'July 2, 1968',
      fil: 'Hulyo 2, 1968',
    },
    evidenceNote: {
      en: 'Direct inspection of the primary source—the bronze 1970 National Historical Commission plaque at the building—explicitly reads July 2, 1968.',
      fil: 'Sa mismong primaryang batis—ang pananda ng NHC (1970) na nakakabit sa gusali—Hulyo 2, 1968 ang nakaukit na petsa.',
    },
    citation: 'NHC (1970) vs. Ocampo (2020)',
  },
  {
    id: 'construction-year',
    topic: {
      en: 'The “Built in 1780” Internet Claim',
      fil: 'Ang Pananaw na “Itinayo Noong 1780”',
    },
    commonClaim: {
      en: 'Online travel posts routinely state the Kapitan Moy house was constructed in 1780.',
      fil: 'Madalas sabihin sa internet na itinayo ang bahay noong 1780.',
    },
    verifiedRecord: {
      en: 'Exact build year undocumented; Guevara family settled c. 1780',
      fil: 'Walang eksaktong taon ng pagtatayo; nanirahan sila c. 1780',
    },
    evidenceNote: {
      en: 'Tugano (2020) only records that the Guevara parents settled in Mariquina around 1780. Scholarly rigor avoids asserting 1780 as the building’s construction year.',
      fil: 'Ang tanging nakasaad kay Tugano (2020) ay nanirahan sa Mariquina ang mga magulang ng mga Guevara bandang 1780, kaya hindi ito tinatanggap bilang eksaktong taon ng pagtatayo.',
    },
    citation: 'Tugano (2020)',
  },
];

export const CONSERVATION_STEPS: ConservationStep[] = [
  {
    id: 'step-accuracy',
    number: '01',
    title: {
      en: 'Spread Verified History',
      fil: 'Ipalaganap ang Tamang Kasaysayan',
    },
    description: {
      en: 'Publish cited infographics and heritage notes that correct viral misdated claims (such as 1881 or 1780 build dates) using primary NHC and scholarly sources.',
      fil: 'Gumawa ng mga post o infographic na may tamang batis upang itama ang mga maling petsang kumakalat sa internet tungkol sa gusali.',
    },
    stakeholder: { en: 'Students & Researchers', fil: 'Mga Mag-aaral at Mananaliksik' },
  },
  {
    id: 'step-patronize',
    number: '02',
    title: {
      en: 'Buy Marikina-Made Footwear',
      fil: 'Tangkilikin ang Gawang-Marikina',
    },
    description: {
      en: 'Purchase locally crafted Marikina shoes whenever possible—keeping the living shoemaking tradition alive alongside the physical landmark.',
      fil: 'Regular na bumili ng sapatos na gawa sa Marikina dahil ang buhay na tradisyon ng pagsasapatos ang tunay na laman ng pamanang ito.',
    },
    stakeholder: { en: 'Consumers & Community', fil: 'Mga Mamamayan at Mamimili' },
  },
  {
    id: 'step-vigilance',
    number: '03',
    title: {
      en: 'Respect & Monitor the Structure',
      fil: 'Igalang at Bantayan ang Gusali',
    },
    description: {
      en: 'Never touch, lean on, or deface the building or its 1970 marker; report vandalism or structural damage promptly to the Marikina City Tourism Office or NHCP.',
      fil: 'Huwag galawin o sulatan ang gusali at pananda nito; iulat agad sa Marikina City Tourism Office o NHCP ang anumang pinsala o bandalismo.',
    },
    stakeholder: { en: 'Visitors & Heritage Watchers', fil: 'Mga Bisita at Tagapagbantay' },
  },
  {
    id: 'step-schools',
    number: '04',
    title: {
      en: 'Engage Schools & Youth Organizations',
      fil: 'Isali ang Paaralan at Kabataan',
    },
    description: {
      en: 'Feature Kapitan Moy in class research, educational field trips, and campus campaigns supporting city apprenticeship programs for young shoemakers.',
      fil: 'Gawing paksa ng proyekto o lakbay-aral ang gusali at suportahan ang mga programa ng lungsod para sa mga bagong manggagawa ng sapatos.',
    },
    stakeholder: { en: 'Universities & Youth Orgs', fil: 'Mga Paaralan at Samahan' },
  },
  {
    id: 'step-inspection',
    number: '05',
    title: {
      en: 'Advocate Post-Typhoon Inspections',
      fil: 'Magmungkahi sa Pamahalaang Lungsod',
    },
    description: {
      en: 'Petition the City Government for scheduled structural engineering checks and preventive conservation plans—especially after typhoons and tornadoes like September 2018.',
      fil: 'Sumulat ng liham-mungkahi para sa regular na inspeksiyon at plano sa konserbasyon ng gusali, lalo na pagkatapos ng malalakas na bagyo.',
    },
    stakeholder: { en: 'Marikina City LGU & Engineers', fil: 'Pamahalaang Lungsod at Inhinyero' },
  },
  {
    id: 'step-innovation',
    number: '06',
    title: {
      en: 'Build Tech & Design Support for Sapateros',
      fil: 'Sumali sa mga Proyektong Sumusuporta sa Sapatero',
    },
    description: {
      en: 'Participate in civic hackathons, digital archives, and design collaborations—like Marikina youth initiatives since 2023—that empower local shoemakers.',
      fil: 'Sumali sa mga hackathon at makabagong proyekto (gaya noong 2023) na naglalayong palakasin at panatilihing buhay ang hanapbuhay ng mga sapatero.',
    },
    stakeholder: { en: 'Technologists & Designers', fil: 'Mga Kabataan at Tagapagdisenyo' },
  },
];

export const BIBLIOGRAPHY: BibliographyEntry[] = [
  {
    id: 'nhc-1970',
    type: 'primary',
    author: 'National Historical Commission',
    year: '1970',
    title: 'Unang pagawaan ng sapatos sa Marikina [Historical marker]',
    publication: 'Sentrong Pangkultura ng Marikina, J.P. Rizal St., Marikina City',
    url: 'https://nhcphistoricsites.blogspot.com/2011/10/unang-pagawaan-ng-sapatos-sa-marikina.html',
  },
  {
    id: 'ord-2015',
    type: 'primary',
    author: 'Sangguniang Panlungsod ng Marikina',
    year: '2015',
    title: 'Ordinance No. 077, series of 2015: An act declaring the entire Marikina City as shoe zone',
    publication: 'City Government of Marikina',
    url: 'https://bplo.marikina.gov.ph/ordinances/Ordinance.%20No.%20077%20Series%20of%202015.pdf',
  },
  {
    id: 'domingo-2025',
    type: 'secondary',
    author: 'Domingo, K.',
    year: '2025, April 23',
    title: 'Marikina pushes to entice youth to revive local shoe industry',
    publication: 'ABS-CBN News',
    url: 'https://www.abs-cbn.com/news/business/2025/4/22/marikina-pushes-to-entice-youth-to-revive-local-shoe-industry-0128',
  },
  {
    id: 'ocampo-2020',
    type: 'secondary',
    author: 'Ocampo, A. R.',
    year: '2020, November 25',
    title: 'Marikina and shoes',
    publication: 'Philippine Daily Inquirer',
    url: 'https://opinion.inquirer.net/135582/marikina-and-shoes',
  },
  {
    id: 'scott-2005',
    type: 'secondary',
    author: 'Scott, A. J.',
    year: '2005',
    title: 'The shoe industry of Marikina City, Philippines: A developing-country cluster in crisis',
    publication: 'Kasarinlan: Philippine Journal of Third World Studies, 20(2), 76–99',
    url: 'https://www.researchgate.net/publication/23749753_The_shoe_industry_of_Marikina_City_Philippines_A_developing-country_cluster_in_crisis',
  },
  {
    id: 'tabios-2018',
    type: 'secondary',
    author: 'Tabios, H.',
    year: '2018, September 14',
    title: 'Tornado wreaks havoc in Marikina',
    publication: 'Manila Bulletin',
    url: 'https://mb.com.ph/2018/09/14/tornado-wreaks-havoc-in-marikina/',
  },
  {
    id: 'tugano-2020',
    type: 'secondary',
    author: 'Tugano, A. C. J.',
    year: '2020',
    title: 'Kasaysayang búhay ni Kapitan Moy (1851–1891) sa konteksto ng kasaysayang Mariqueño',
    publication: 'HASAAN, 6(1), 48–86',
    url: 'https://philarchive.org/archive/TUGKBN',
  },
];
