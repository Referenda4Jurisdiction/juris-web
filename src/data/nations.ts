// JURIS nation chapters — canonical order, taken from /workspace/JURIS/README.md
// and each chapter's SUB-BRAND.md. Do not add claims that are not in the campaign files.
// Standalone regional seats: <slug>.juris.earth (each operating as a standalone Tier 2
// regional site linked directly from juris.earth/<slug>/). Any nation or local jurisdiction may register and connect
// its own independent domain whenever it wishes.

export interface Nation {
  /** Canonical order, 1–18 & counting */
  order: number;
  /** URL slug on the umbrella site, e.g. /alba */
  slug: string;
  /** Chapter name */
  name: string;
  /** Short display name used in navigation */
  shortName: string;
  /** Native-language / English place name pairing */
  place: string;
  /** Default interim web address (<slug>.juris.earth) */
  domain: string;
  /** Optional independent native-nation domain example, if a real TLD exists and the local chapter chooses to register it */
  optionalIndependentDomain?: string;
  /** Primary founding charter */
  charter: string;
  /** Campaign piece and its voice */
  piece: string;
  /** Languages the chapter's summons is written in */
  languages: { code: string; name: string }[];
  /** Four Nations part, where applicable */
  fourNationsPart?: string;
  /** Historical distinction note (Four Nations chapters) */
  distinction?: string;
  /** Holding-stage copy: when set, the chapter page renders only this holding notice */
  holdingCopy?: string;
  /** Content folder in the JURIS project */
  folder: string;
}

export const nations: Nation[] = [
  {
    order: 1,
    slug: 'alba',
    name: 'JURIS Alba (Scotland)',
    shortName: 'Alba',
    place: 'Scotland · Alba',
    domain: 'alba.juris.earth',
    optionalIndependentDomain: 'juris.scot',
    charter: 'Scots customary law, the Declaration of Arbroath (1320), and the Claim of Right (1689)',
    piece: 'Piece 01 — Voice of William Wallace',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'gd', name: 'Scottish Gaelic (Gàidhlig)' },
    ],
    fourNationsPart: 'Four Nations · Part 1 of 4',
    distinction:
      'Scottish resistance was never against the ordinary English people, who were conquered first by the foreign Norman invaders of 1066; it was against the Anglo-Norman feudal Crown and the later 1688/1694 Crown Corporation apparatus. Distinct from Ireland (Part 3, Brehon Law) and Wales (Part 4, Cyfraith Hywel).',
    folder: '01-JURIS-Nations/01-JURIS-Alba-Scotland/',
  },
  {
    order: 2,
    slug: 'england',
    name: 'JURIS England',
    shortName: 'England',
    place: 'England',
    domain: 'england.juris.earth',
    charter:
      "King Alfred's Common Law and Doom Book, the 1100 Charter of Liberties, and Magna Carta (1215) & Charter of the Forest (1217)",
    piece: 'Piece 02 — Voice of Hereward the Wake',
    languages: [{ code: 'en', name: 'English' }],
    fourNationsPart: 'Four Nations · Part 2 of 4',
    distinction:
      "Ordinary English people were not the conquerors of Scotland, Ireland, or Wales — England herself was the very first victim of the foreign Norman invaders of 1066, before the Anglo-Norman Crown and the 1688/1694 City of London apparatus wore England's name as a false flag while enclosing England's own commons.",
    folder: '01-JURIS-Nations/02-JURIS-England/',
  },
  {
    order: 3,
    slug: 'eire',
    name: 'JURIS na hÉireann (Ireland)',
    shortName: 'Éire',
    place: 'Ireland · Éire',
    domain: 'eire.juris.earth',
    optionalIndependentDomain: 'juris.irish',
    charter: 'Brehon Law (Fénechas / Dlí na mBreithiún) and the High Kingship of Ireland',
    piece: "Piece 03 — Voice of Hugh O'Neill",
    languages: [
      { code: 'en', name: 'English' },
      { code: 'ga', name: 'Irish (Gaeilge)' },
    ],
    fourNationsPart: 'Four Nations · Part 3 of 4',
    distinction:
      'Irish patriots never fought the ordinary English people, who were conquered first by the foreign Norman invaders of 1066 before that same Anglo-Norman feudal machine launched the 1171 invasion of Ireland under Laudabiliter and later imposed the 1800 Act of Union and 1921 partition. Distinct from Scotland (Part 1, Declaration of Arbroath).',
    folder: '01-JURIS-Nations/03-JURIS-Eire-Ireland/',
  },
  {
    order: 4,
    slug: 'cymru',
    name: 'JURIS Cymru (Wales)',
    shortName: 'Cymru',
    place: 'Wales · Cymru',
    domain: 'cymru.juris.earth',
    optionalIndependentDomain: 'juris.cymru',
    charter: "Cyfraith Hywel (the Laws of Hywel Dda) and Cymru's native title",
    piece: 'Piece 04 — Voice of Owain Glyndŵr',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'cy', name: 'Welsh (Cymraeg)' },
    ],
    fourNationsPart: 'Four Nations · Part 4 of 4',
    distinction:
      'Welsh resistance was never against the ordinary English people, who were conquered first by the foreign Norman invaders of 1066 before the Anglo-Norman Crown struck down Prince Llywelyn ap Gruffudd in 1282 and imposed the Statute of Rhuddlan (1284) and the Laws in Wales Acts (1535–1542). Distinct from Scotland (Part 1), England (Part 2), and Ireland (Part 3).',
    folder: '01-JURIS-Nations/04-JURIS-Cymru-Wales/',
  },
  {
    order: 5,
    slug: 'kernow',
    name: 'JURIS Kernow (Cornwall)',
    shortName: 'Kernow',
    place: 'Cornwall · Kernow',
    domain: 'kernow.juris.earth',
    charter: 'The Stannary Charter (1508) and the customary rights of Kernow',
    piece: 'Voice of Michael An Gof',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'kw', name: 'Cornish (Kernewek)' },
    ],
    folder: '01-JURIS-Nations/05-JURIS-Kernow-Cornwall/',
  },
  {
    order: 6,
    slug: 'mannin',
    name: 'JURIS Ellan Vannin (Isle of Man)',
    shortName: 'Mannin',
    place: 'Isle of Man · Ellan Vannin',
    domain: 'mannin.juris.earth',
    charter: "Tynwald's customary authority and the Breast Laws",
    piece: 'Voice of Illiam Dhone',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'gv', name: 'Manx (Gaelg)' },
    ],
    folder: '01-JURIS-Nations/06-JURIS-Ellan-Vannin-Isle-of-Man/',
  },
  {
    order: 7,
    slug: 'breizh',
    name: 'JURIS Breizh (Brittany)',
    shortName: 'Breizh',
    place: 'Brittany · Breizh',
    domain: 'breizh.juris.earth',
    optionalIndependentDomain: 'juris.bzh',
    charter: 'The Custom of Brittany and the guarantees of the 1532 Treaty of Union',
    piece: 'Voice of Nominoë',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'br', name: 'Breton (Brezhoneg)' },
    ],
    folder: '01-JURIS-Nations/07-JURIS-Breizh-Brittany/',
  },
  {
    order: 8,
    slug: 'euskal-herria',
    name: 'JURIS Euskal Herria (Basque Country)',
    shortName: 'Euskal Herria',
    place: 'Basque Country · Euskal Herria',
    domain: 'euskal-herria.juris.earth',
    optionalIndependentDomain: 'juris.eus',
    charter: 'The sworn Foruak (Fueros) and the oath of Gernika (Batzar Nagusiak)',
    piece: 'Voice of the Defender of Gernika',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'eu', name: 'Basque (Euskara)' },
    ],
    folder: '01-JURIS-Nations/08-JURIS-Euskal-Herria-Basque-Country/',
  },
  {
    order: 9,
    slug: 'catalunya',
    name: 'JURIS Catalunya & València',
    shortName: 'Catalunya',
    place: 'Catalunya & València',
    domain: 'catalunya.juris.earth',
    optionalIndependentDomain: 'juris.cat',
    charter: 'The Usatges de Barcelona, the Constitucions de Catalunya and the Furs de València',
    piece: 'Voice of Rafael Casanova',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'ca', name: 'Catalan (Català)' },
    ],
    distinction:
      'JURIS Catalunya stands strictly against Bourbon, Francoist, and centralist statutory overreach — never against the ordinary Spanish people, who are themselves living men and women subject to the same statutory hierarchy.',
    folder: '01-JURIS-Nations/09-JURIS-Catalunya-Valencia/',
  },
  {
    order: 10,
    slug: 'picts',
    name: 'JURIS Picts',
    shortName: 'Picts',
    place: 'The Pictish peoples',
    domain: 'picts.juris.earth',
    charter: 'The northern customary self-rule of the Pictish peoples',
    piece: 'Voice of Bridei mac Bili',
    languages: [{ code: 'en', name: 'English (Pictish has no surviving written language)' }],
    folder: '01-JURIS-Nations/10-JURIS-Picts/',
  },
  {
    order: 11,
    slug: 'gauls',
    name: 'JURIS Gauls',
    shortName: 'Gauls',
    place: 'Gaul',
    domain: 'gauls.juris.earth',
    charter: "Gaul's native customary heritage",
    piece: 'Voice of Vercingetorix',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'fr', name: 'French (Français)' },
    ],
    folder: '01-JURIS-Nations/11-JURIS-Gauls/',
  },
  {
    order: 12,
    slug: 'occitania',
    name: 'JURIS Occitània (Cathars)',
    shortName: 'Occitània',
    place: 'Occitània',
    domain: 'occitania.juris.earth',
    charter: 'The Occitan Furs (customary laws of Occitania)',
    piece: 'Voice of Raymond-Roger Trencavel',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'oc', name: 'Occitan' },
    ],
    folder: '01-JURIS-Nations/12-JURIS-Occitania-Cathars/',
  },
  {
    order: 13,
    slug: 'celtiberians',
    name: 'JURIS Celtiberians (incl. Galicia)',
    shortName: 'Celtiberians',
    place: 'Celtiberia & Galicia',
    domain: 'celtiberians.juris.earth',
    optionalIndependentDomain: 'juris.gal',
    charter: 'Celtiberian customary law and the local Fueros',
    piece: 'Voice of Viriathus',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Spanish (Español)' },
      { code: 'gl', name: 'Galician (Galego)' },
    ],
    folder: '01-JURIS-Nations/13-JURIS-Celtiberians/',
  },
  {
    order: 14,
    slug: 'lepontii',
    name: 'JURIS Lepontii',
    shortName: 'Lepontii',
    place: 'The Alpine valleys',
    domain: 'lepontii.juris.earth',
    charter: 'Lepontic customary sovereignty and the valley compacts',
    piece: 'Voice of the Alpine Chieftain',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'it', name: 'Italian (Italiano)' },
    ],
    folder: '01-JURIS-Nations/14-JURIS-Lepontii/',
  },
  {
    order: 15,
    slug: 'galatians',
    name: 'JURIS Galatians',
    shortName: 'Galatians',
    place: 'Galatia',
    domain: 'galatians.juris.earth',
    charter: "The Drynemeton's customary self-rule",
    piece: 'Voice of Ortiagon',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'tr', name: 'Turkish (Türkçe)' },
    ],
    folder: '01-JURIS-Nations/15-JURIS-Galatians/',
  },
  {
    order: 16,
    slug: 'theholyland',
    name: 'The Holy Land',
    shortName: 'The Holy Land',
    place: 'The Holy Land',
    domain: 'holyland.juris.earth',
    charter:
      "Shared Natural Law Floor of the Three Holy Scriptures (Torah / Tanakh, Complete 81-Book Ethiopian Orthodox Tewahedo Bible, and Qur'an)",
    piece: 'Three Jurisdictions Living and Thriving on One Shared Land — Foundational Case',
    languages: [{ code: 'en', name: 'English' }],
    folder: '01-JURIS-Nations/16-JURIS-The-Holy-Land/',
  },
  {
    order: 17,
    slug: 'panjab',
    name: 'JURIS Panjab',
    shortName: 'Panjab',
    place: 'Panjab — The Land of the Five Rivers',
    domain: 'panjab.juris.earth',
    charter:
      'Pre-1849 Sovereign Empire of Panjab & Treaty of Amritsar (1809); Native Panjabi/Sikh Customary Governance (Panj Pyare, Sarbat Khalsa, Gurmata, Panchayats)',
    piece: 'Comprehensive Regional Case & Court of Conscience Indictment — Referendum by Authentic Trial by Jury',
    languages: [{ code: 'en', name: 'English' }],
    distinction:
      'JURIS Panjab stands strictly against colonial conquest, imperial partition, and centralised statutory overreach — never against ordinary neighbouring peoples across South Asia.',
    folder: '01-JURIS-Nations/JURIS-Panjab/',
  },
  {
    order: 18,
    slug: 'texas',
    name: 'JURIS Texas',
    shortName: 'Texas',
    place: 'Texas · Tejas',
    domain: 'texas.juris.earth',
    charter:
      'English Common Law, the 1776 Declaration of Independence, the Texas Declaration of Independence (2 March 1836), the Constitution of the Republic of Texas (17 March 1836), and the 1845 Sovereign Annexation Compact',
    piece: 'Comprehensive Regional Case, Right to Bear Arms & Private Trust Law — Referendum by Authentic Trial by Jury',
    languages: [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Spanish (Español)' },
    ],
    distinction:
      'JURIS Texas honours the original Indigenous stewardship of the Caddo (táyshaʼ), Comanche (Nʉmʉnʉʉ), Lipan & Mescalero Apache, Tonkawa, Karankawa, Coahuiltecan, Kickapoo, Alabama-Coushatta, and Tigua peoples alongside founding Tejano families and Anglo-Celtic Common Law settlers — standing against centralised statutory usurpation, never against any living neighbour.',
    folder: '01-JURIS-Nations/18-JURIS-Texas/',
  },
];

export function nationPath(slug: string): string {
  return `/${slug}/`;
}

/**
 * Native-language editions published on each regional subdomain, matching the
 * zero-JS `.lang-switch` pills on the regional sites exactly (labels, codes, paths).
 * England (02) and Picts (10) are English-only and intentionally absent.
 */
export interface NativeEdition {
  code: string;
  /** Native endonym as shown on the regional subdomain language switch */
  label: string;
  /** Absolute URL of the native-language edition on the regional subdomain */
  href: string;
}
export const nativeEditions: Record<string, NativeEdition[]> = {
  alba: [{ code: 'gd', label: 'Gàidhlig', href: 'https://alba.juris.earth/gd/' }],
  eire: [{ code: 'ga', label: 'Gaeilge', href: 'https://eire.juris.earth/ga/' }],
  cymru: [{ code: 'cy', label: 'Cymraeg', href: 'https://cymru.juris.earth/cy/' }],
  kernow: [{ code: 'kw', label: 'Kernewek', href: 'https://kernow.juris.earth/kw/' }],
  mannin: [{ code: 'gv', label: 'Gaelg', href: 'https://mannin.juris.earth/gv/' }],
  breizh: [{ code: 'br', label: 'Brezhoneg', href: 'https://breizh.juris.earth/br/' }],
  'euskal-herria': [{ code: 'eu', label: 'Euskara', href: 'https://euskal-herria.juris.earth/eu/' }],
  catalunya: [{ code: 'ca', label: 'Català', href: 'https://catalunya.juris.earth/ca/' }],
  gauls: [{ code: 'fr', label: 'Français', href: 'https://gauls.juris.earth/fr/' }],
  occitania: [{ code: 'oc', label: 'Occitan', href: 'https://occitania.juris.earth/oc/' }],
  celtiberians: [
    { code: 'es', label: 'Español', href: 'https://celtiberians.juris.earth/es/' },
    { code: 'gl', label: 'Galego', href: 'https://celtiberians.juris.earth/gl/' },
  ],
  lepontii: [{ code: 'it', label: 'Italiano', href: 'https://lepontii.juris.earth/it/' }],
  galatians: [{ code: 'tr', label: 'Türkçe', href: 'https://galatians.juris.earth/tr/' }],
  theholyland: [
    { code: 'ar', label: 'العربية', href: 'https://holyland.juris.earth/ar/' },
    { code: 'he', label: 'עברית', href: 'https://holyland.juris.earth/he/' },
  ],
  panjab: [{ code: 'pa', label: 'ਪੰਜਾਬੀ', href: 'https://panjab.juris.earth/pa/' }],
  texas: [{ code: 'es', label: 'Español', href: 'https://texas.juris.earth/es/' }],
};
