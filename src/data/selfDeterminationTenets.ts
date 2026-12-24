// Region-specific UN / international-law tenets of the Right to Self-Determination
// Aligned with /right-to-self-determination/ (referendum2020.org/the-law and the
// University of Birmingham MA dissertation tenets) and grounded strictly in each
// chapter's verified historical charters and records in /workspace/JURIS/01-JURIS-Nations/.

export interface SelfDeterminationTenets {
  /** A defined territory */
  definedTerritory: string;
  /** Precedent of historical rule */
  historicalRule: string;
  /** The ability to govern */
  abilityToGovern: string;
  /** Distinct identity */
  distinctIdentity: string;
  /** Popular support */
  popularSupport: string;
  /** Extreme circumstances / documented historic grievances and fraud */
  extremeCircumstances: string;
}

export const selfDeterminationTenets: Record<string, SelfDeterminationTenets> = {
  alba: {
    definedTerritory:
      'The historic realm of Alba (Scotland), stretching from the Highlands and Islands to the Lowlands and the Borders, with continuous, well-defined ancestral boundaries.',
    historicalRule:
      'Centuries of sovereign self-rule as the Kingdom of Alba and Scotland, affirmed at Stirling Bridge and Bannockburn, sealed in the Declaration of Arbroath (1320), and restated in the Claim of Right (1689), establishing that the people of Scotland are sovereign above every monarch.',
    abilityToGovern:
      'An unbroken native legal tradition in Scots customary law, distinct courts, clan and shire stewardship, and a living civic order capable of self-governance under Natural Law and Common Law.',
    distinctIdentity:
      'A distinct Indigenous people bound by Scottish Gaelic (Gàidhlig), Scots, Highland and Lowland clan kinship, and an enduring constitutional culture separate from the Anglo-Norman feudal Crown.',
    popularSupport:
      'A broad, living movement across Scotland and the Scottish diaspora in Canada, America, Australia, and New Zealand — to be formally proven and adjudicated in Courts of Conscience by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic grievances and fraud: the 1707 Union imposed without popular consent, the 1717 Transportation Act, Culloden (1746), the Heritable Jurisdictions Act, the proscription of tartan and Gaelic, and the Highland Clearances that displaced Scottish families from their ancestral lands.',
  },
  england: {
    definedTerritory:
      'The historic realm of England, from the Fens and the North to the Shires and southern coasts, within ancient, recognised territorial bounds.',
    historicalRule:
      "Pre-conquest constitutional self-rule under King Alfred's Common Law and Doom Book, reaffirmed through the Charter of Liberties (1100), Magna Carta (1215), and the Charter of the Forest (1217) reissued under Sir William Marshal.",
    abilityToGovern:
      'A deep Common Law heritage of shire moots, hundred courts, private trust stewardship, and jury trial — proving the people of England have always held the lawful capacity to govern themselves without parliamentary absolutism.',
    distinctIdentity:
      'An Indigenous English people with their own ancient Common Law inheritance, language, and rural and civic traditions — distinct from the foreign Norman conquest of 1066 and the 1688/1694 Crown Corporation apparatus that wore England’s name as a false flag.',
    popularSupport:
      'Enduring popular attachment across the English shires and the English-speaking diaspora to Magna Carta, the inviolability of the home, and Trial by Jury — to be formally affirmed through Referendum by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on centuries of documented dispossession and fraud: the 1066 Norman Conquest, the crushing of the Levellers, the 1717 Transportation Act, and the 1750–1860 Enclosure Acts that fenced off England’s own commons and stripped families of autonomy over mind, body, and property.',
  },
  eire: {
    definedTerritory:
      'The entire, indivisible island of Éire (Ireland) — from Ulster to Munster, from Antrim and Derry to Cork and Kerry — whose native Brehon Law never recognised the 1921 partition of the six northern counties.',
    historicalRule:
      'Millennia of sovereign self-rule under the High Kingship of Ireland and the native jurisprudence of Brehon Law (Fénechas / Dlí na mBreithiún), defended at Clontarf and in the Nine Years’ War.',
    abilityToGovern:
      'A sophisticated, deeply rooted native legal and civic order built on Brehon arbitration, túath (tribal/regional) assemblies, and customary restitution, demonstrating full capacity for lawful self-rule.',
    distinctIdentity:
      'A distinct Indigenous island people united by Irish (Gaeilge), Gaelic clan lineage, music, and a continuous constitutional memory unbroken across centuries of foreign rule.',
    popularSupport:
      'Generations of sustained popular resolve across all four provinces and the worldwide Irish diaspora in America, Australia, Canada, and Britain — to be formally determined by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on severe, documented historic injustices: the 1171 Anglo-Norman invasion under Laudabiliter, the Tudor conquest, the 1607 Flight of the Earls, the Plantations, the Penal Laws, the 1717 Transportation Act, the fraudulent 1800 Act of Union, the Great Famine, and the 1921 partition.',
  },
  cymru: {
    definedTerritory:
      'The historic land of Cymru (Wales), encompassing its ancient princedoms, cantrefi, valleys, and coasts within clear, longstanding territorial boundaries.',
    historicalRule:
      'Centuries of independent Welsh self-rule under native princes — from Hywel Dda to Prince Llywelyn ap Gruffudd and Owain Glyndŵr — governed by Cyfraith Hywel (the Laws of Hywel Dda).',
    abilityToGovern:
      'A complete, codified Indigenous legal system in Cyfraith Hywel, alongside historic parliamentary assemblies under Owain Glyndŵr and enduring local community stewardship.',
    distinctIdentity:
      'An ancient Brittonic people united by the Welsh language (Cymraeg), bardic tradition, and a living native title distinct from the Anglo-Norman Crown.',
    popularSupport:
      'A resilient popular consciousness across Cymru and its diaspora calling for true jurisdictional restoration — to be formally tested and adjudicated in Courts of Conscience by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic suppression and fraud: the 1282 conquest and fall of Prince Llywelyn ap Gruffudd, the Statute of Rhuddlan (1284), the Laws in Wales Acts (1535–1542) extinguishing Welsh law without consent, and the imposition of the Welsh Not to silence Cymraeg.',
  },
  kernow: {
    definedTerritory:
      'The historic peninsula of Kernow (Cornwall), bounded by the Tamar and the Atlantic and Celtic seas, holding a distinct territorial integrity recognised for centuries.',
    historicalRule:
      'Ancient Brittonic self-rule and the distinct constitutional status of the Stannaries, confirmed by the Stannary Charters (1305 and 1508) and the Cornish Stannary Parliament.',
    abilityToGovern:
      'A documented history of self-governing Stannary courts, customary lawmaking, and local stewardship capable of administering justice under Natural Law and Common Law.',
    distinctIdentity:
      'A distinct Celtic people with their own language — Cornish (Kernewek) — customary heritage, and maritime and mining kinship ("Cousin Jacks") recognised across the globe.',
    popularSupport:
      'Enduring Cornish civic resolve at home and across the worldwide diaspora — to be formally verified and adjudicated through Referendum by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic grievances: the suppression of the 1497 march to Blackheath led by Michael An Gof, the slaughter of the 1549 Prayer Book Rebellion, the silencing of Kernewek, and the economic gutting of Cornwall’s mines that forced mass emigration.',
  },
  mannin: {
    definedTerritory:
      'The island realm of Ellan Vannin (Isle of Man) in the Irish Sea, holding natural, unmistakable island borders.',
    historicalRule:
      'Over a thousand years of continuous customary self-rule proclaimed beneath the open sky at Tynwald Hill under the unwritten Breast Laws.',
    abilityToGovern:
      'One of the oldest continuous parliamentary and customary legal assemblies in the world (Tynwald), demonstrating unbroken institutional capacity to govern.',
    distinctIdentity:
      'A distinct Gaelic-Norse island people with their own language — Manx (Gaelg) — native customary law, and fierce tradition of local independence.',
    popularSupport:
      'Living Manx attachment to Tynwald’s true customary authority and the memory of Illiam Dhone — to be formally confirmed in Courts of Conscience by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic grievances and fraud: the execution of Illiam Dhone at Hango Hill in 1663, the 1765 Revestment Act imposed over the heads of the Manx people, and the sustained suffocation of Manx Gaelic.',
  },
  breizh: {
    definedTerritory:
      'The historic peninsula of Breizh (Brittany), defined by its ancient dioceses, marches, and maritime boundaries along the Atlantic and English Channel.',
    historicalRule:
      'Centuries of sovereign Breton rule forged under Nominoë at Ballon, maintained as the independent Duchy of Brittany, and protected by the Coutume de Bretagne and the sworn guarantees of the 1532 Treaty of Union.',
    abilityToGovern:
      'A well-documented constitutional order centred on the Estates and Parliament of Brittany and the Custom of Brittany, proving enduring capacity for lawful self-government.',
    distinctIdentity:
      'A distinct Celtic people bound by the Breton language (Brezhoneg), maritime and musical heritage, and a native legal identity separate from Parisian centralism.',
    popularSupport:
      'Persistent Breton cultural and civic solidarity across Breizh and its diaspora — to be formally established through Referendum by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic suppression and breach of treaty: the defeat at Saint-Aubin-du-Cormier (1488), the unilateral destruction of the Breton Parliament in 1789 in breach of the 1532 guarantees, the imposition of the Symbole to punish children for speaking Breton, and forced economic exile.',
  },
  'euskal-herria': {
    definedTerritory:
      'The seven historic Basque provinces united as Zazpiak Bat — Araba, Bizkaia, Gipuzkoa, Nafarroa, Lapurdi, Nafarroa Beherea, and Zuberoa — spanning the western Pyrenees and the Bay of Biscay.',
    historicalRule:
      'Centuries of sworn constitutional self-rule under the ancient Foruak (Fueros) and the Batzar Nagusiak, where monarchs themselves had to swear beneath the sacred Oak of Gernika (Gernikako Arbola) to obey Basque law before governing.',
    abilityToGovern:
      'A living tradition of provincial assemblies, local councils, and sworn pact-law (Foruak) demonstrating deep, proven capacity for self-government.',
    distinctIdentity:
      'Europe’s oldest living Indigenous tongue — Euskara — binding a distinct people with unbroken ancestral customs across all seven provinces.',
    popularSupport:
      'Deep, generational popular commitment across Euskal Herria and the Basque diaspora in Idaho, the American West, Argentina, Uruguay, Chile, and Mexico — to be formally adjudicated by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on severe, documented historic injustices: the Carlist Wars, the forced abolition of the Fueros in 1876 without consent, the 1937 aerial bombing of Gernika, and the Franco dictatorship’s banning of Euskara.',
  },
  catalunya: {
    definedTerritory:
      'The four historic regions under the Senyera: the Principality of Catalonia (Barcelona, Girona, Lleida, and Tarragona), the historic Kingdom and Land of Valencia, the Balearic Islands (Mallorca, Menorca, Eivissa, and Formentera), and Northern Catalonia (Roussillon), alongside Andorra.',
    historicalRule:
      'Constitutional self-rule predating Magna Carta: the eleventh-century Usatges de Barcelona, the Constitucions de Catalunya, the Corts Catalanes, and the Furs de València — sworn pacts binding rulers beneath the law of the people.',
    abilityToGovern:
      'Centuries of representative Corts, municipal self-rule, and codified constitutional pacts demonstrating mature, enduring capacity for lawful self-government.',
    distinctIdentity:
      'A distinct Mediterranean people united by the Catalan language (Català), shared constitutional family, and enduring civic traditions.',
    popularSupport:
      'Demonstrated by massive, peaceful popular mobilisation — including 2,286,217 ballots cast (90.18% Yes) on 1 October 2017 despite police raids on polling stations — to be formally adjudicated in Courts of Conscience by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic suppression and force: the 1659 Treaty of the Pyrenees severing Roussillon, the Battle of Almansa (1707) and fall of Barcelona (11 September 1714) followed by the Nueva Planta Decrees abolishing the Furs, Constitucions, and Corts, Franco’s suppression of Català, and state violence against peaceful voters on 1 October 2017.',
  },
  picts: {
    definedTerritory:
      'The ancestral northern lands of the Pictish peoples across northern and eastern Scotland — the historic heartlands of Mons Graupius and Dun Nechtain.',
    historicalRule:
      'Unconquered northern customary sovereignty, halting Roman expansion and forging independent Pictish kingship confirmed at the Battle of Dun Nechtain in 685 under Bridei mac Bili.',
    abilityToGovern:
      'Ancient Pictish customary law, matrilineal kinship governance, and tribal confederation demonstrating historic capacity for autonomous self-rule.',
    distinctIdentity:
      'A distinct ancestral northern people known in stone, symbol, and lineage — whose memory endures even though Pictish has no surviving written language.',
    popularSupport:
      'Living northern descendants and kin reclaiming their unbroken customary birthright — to be formally affirmed through Referendum by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic erasure: centuries of imperial walls, dynastic absorption, and official narratives attempting to write the Pictish peoples and their tongue out of living jurisdiction.',
  },
  gauls: {
    definedTerritory:
      'The ancestral lands of Gaul across Western Europe, centred on the historic tribal territories that gathered in the sacred grove of the Carnutes.',
    historicalRule:
      'Pre-imperial tribal self-rule under Gallic customary and druidic law and the pan-Gallic assembly of the Carnutes, defended at Gergovia and Alesia (52 BC) under Vercingetorix.',
    abilityToGovern:
      'A federated customary order of free tribes, assemblies, and peer arbitration that governed Gaul before Roman imperial statute.',
    distinctIdentity:
      'An Indigenous Continental Celtic heritage whose ancestral customs, place-names, and spirit of local liberty remain distinct from centralised Parisian or imperial administration.',
    popularSupport:
      'Modern heirs and local communities rejecting centralised overreach in favour of Natural Law self-rule — to be formally tested and adjudicated by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic conquest and assimilation: Caesar’s subjugation at Alesia in 52 BC, the erasure of the Gaulish tongue, and centuries of centralised imperial and state statute replacing tribal custom without popular consent.',
  },
  occitania: {
    definedTerritory:
      'The historic lands of Occitània across southern France and neighbouring valleys — from Béziers and Carcassonne to Toulouse, Muret, and the Pyrenean fortress of Montségur.',
    historicalRule:
      'A luminous medieval civilisation of self-governing counties, viscounties, and free towns bound by the ancient Occitan Furs, which held rulers beneath the custom of the people.',
    abilityToGovern:
      'Established municipal consulates, customary law courts, and civic charters proving longstanding capacity for tolerant, self-governing civic life.',
    distinctIdentity:
      'A distinct people united by the Occitan language, troubadour culture, and a historic devotion to freedom of conscience.',
    popularSupport:
      'Enduring Occitan cultural and civic memory across the historic Midi — to be formally affirmed in Courts of Conscience by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on one of Europe’s most severe documented atrocities: the Albigensian Crusade, including the 1209 massacre at Béziers, the fall of Carcassonne and Muret, the pyre of Montségur in 1244, the Inquisition, and the forced annexation of Occitan lands.',
  },
  celtiberians: {
    definedTerritory:
      'The ancestral lands of Celtiberia, Galicia, and Asturias across the Iberian interior and northwest — anchored in Numantia and the Atlantic and Cantabrian hills.',
    historicalRule:
      'Centuries of fierce tribal self-rule under Celtiberian customary law and local Fueros, defended for two centuries against Rome at Numantia (133 BC) and through the Cantabrian Wars.',
    abilityToGovern:
      'A deep-rooted Iberian tradition of free valley assemblies, tribal compacts, and local Fueros demonstrating enduring capacity for autonomous self-governance.',
    distinctIdentity:
      'Distinct Indigenous Iberian and Atlantic Celtic peoples expressed through Galician (Galego), local Iberian customs, music, and unbroken regional identity.',
    popularSupport:
      'Living regional solidarity across Galicia, Asturias, and historic Celtiberia — to be formally verified and adjudicated through Referendum by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic conquest and centralisation: the siege and destruction of Numantia (133 BC), the Cantabrian Wars, and centuries of centralised imperial and state edicts overriding local Fueros and suppressing native tongues.',
  },
  lepontii: {
    definedTerritory:
      'The historic Alpine valleys stretching from the Gotthard pass to the sub-Alpine lakes across northern Italy and southern Switzerland.',
    historicalRule:
      'Ancient Alpine customary sovereignty and free valley compacts predating Roman expansion, maintained by mountain communities governing their own passes and commons.',
    abilityToGovern:
      'A resilient Alpine tradition of valley compacts, communal assemblies, and customary arbitration demonstrating practical capacity for local self-rule.',
    distinctIdentity:
      'Builders of Europe’s earliest written Celtic culture (Lepontic), carrying a distinct mountain heritage across the Alpine valleys.',
    popularSupport:
      'Alpine communities and diaspora heirs committed to restoring valley autonomy over mind, body, and property — to be formally determined by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic subjugation: the 15 BC Alpine campaigns of Augustus commemorated on the Tropaeum Alpium, followed by centuries of imperial and centralised state administration overriding free valley compacts.',
  },
  galatians: {
    definedTerritory:
      'The historic Anatolian plateau of Galatia — the settled homelands of the Tectosages, Tolistobogii, and Trocmi.',
    historicalRule:
      'Independent federated self-rule governed beneath the sacred oaks at the Drynemeton through the Council of Three Hundred, where custom and peers stood above every ruler.',
    abilityToGovern:
      'A documented tri-tribal constitutional assembly (the Council of Three Hundred at the Drynemeton) exercising judicial and civic authority over its own realm.',
    distinctIdentity:
      'A distinct Anatolian Celtic heritage preserved in historical record, tribal lineage, and enduring memory across Anatolia and the Mediterranean.',
    popularSupport:
      'Modern heirs and friends of Galatian customary liberty standing for Natural Law jurisdiction — to be formally affirmed through Referendum by Authentic Trial by Jury.',
    extremeCircumstances:
      'Standing both on the five core tenets and on documented historic conquest: the Roman campaigns at Mount Olympus and Magaba in 189 BC, annexation under Augustus in 25 BC, and centuries of imperial absorption extinguishing tribal self-rule without consent.',
  },
  theholyland: {
    definedTerritory:
      'The historic Holy Land / Levant (historic Palestine and Israel) — from the Mediterranean to the Jordan Valley and its surrounding ancestral districts — a geographically identifiable, millennia-old natural region whose coherent territorial reality endures beneath overlapping 20th-century colonial, mandate, and partition lines (rebuttable under uti possidetis juris).',
    historicalRule:
      'Millennia of continuous indigenous communal, tribal, clan, municipal, and religious-judicial self-governance prior to 20th-century British imperial conquest (1917) and League of Nations mandate rule (1922–1948) — spanning Jewish rabbinic courts and Old Yishuv communities, ancient Eastern and Ethiopian Christian ecclesiastical custodianships (including Deir es-Sultan in Jerusalem), and Muslim qadi courts, waqf trusts, and village and clan councils.',
    abilityToGovern:
      "Enduring living capacity for family law, charitable waqf and communal trusts, religious courts, education, and local civic stewardship — unified without monopoly through Three Jurisdictions on One Shared Land, supported by JURIS's decentralised, ownerless Trust, multi-DAO regional governance, and impartial cross-jurisdictional adjudication by Authentic Trial by Jury in Courts of Conscience.",
    distinctIdentity:
      'Living indigenous peoples, tribes, clans, and traditional communities rooted in the Land — Palestinian Muslim and Christian families, ancient Levantine and Ethiopian Christian communities, traditional Old Yishuv and Torah-observant Jewish communities, Samaritans, Druze, and Bedouin tribes — explicitly distinguished as ordinary living souls from colonial, imperial, and corporate state apparatuses.',
    popularSupport:
      'Demonstrated and verified peacefully through a people-initiated Jurors\' United Referendum adjudicated by Authentic Trial by Jury — twelve equals drawn impartially from the jurisdiction\'s pool of peers hearing and determining the people\'s claim concerning the infringements committed against them, rather than party-state elections or armed faction rule.',
    extremeCircumstances:
      'Overwhelmingly documented historic and contemporary denial of meaningful internal self-determination, mass displacement (beginning with the 1948 Nakba and continuing across decades), prolonged military occupation and blockade, widespread destruction of civilian life and sacred sites, and persistent failure of statutory international and UN mechanisms — decisively engaging external self-determination under the Quebec Reference threshold, realised peacefully through Three Jurisdictions on One Shared Land.',
  },
  panjab: {
    definedTerritory:
      'Historic Panjab — the Land of the Five Rivers (Sutlej, Beas, Ravi, Chenab, Jhelum). Present-day Indian Punjab comprises a clearly demarcated territory of 50,362 km² (19,445 sq mi) across 22 districts with 27,704,236 inhabitants (2011 Census), with contiguous Panjabi-speaking areas and Chandigarh removed in 1947 and 1966 clearly identifiable in historical and administrative records.',
    historicalRule:
      "Unbroken documented sovereign self-governance: the 18th-century Sikh Confederacy (Misls) and Maharaja Ranjit Singh's Sovereign Empire of Panjab (1799–1849), with its capital at Lahore, standing army, currency, diplomacy, and formal recognition as a sovereign equal by the British East India Company in the Treaty of Amritsar (25 April 1809) — terminated only by coercive annexation on 29 March 1849.",
    abilityToGovern:
      'Demonstrated historically through fifty years of sovereign administration (1799–1849) and continuously through indigenous communal institutions — Sarbat Khalsa, Gurmata, Panj Pyare, traditional village Panchayats, the elected Shiromani Gurdwara Parbandhak Committee (SGPC, recognised since the Sikh Gurdwaras Act 1925), agrarian and economic stewardship, and global diaspora civic organisation — now strengthened by JURIS Courts of Conscience and multi-DAO local governance.',
    distinctIdentity:
      "A cohesive, unmistakably distinct people united by the Panjabi language (written in the Gurmukhi script), the Sikh faith and sovereign ethos inaugurated with the Khalsa in 1699, and a rich shared Panjabi cultural, agrarian, and martial heritage — unquestionably constituting a 'people' under UN Charter Articles 1(2) and 55 and ICCPR/ICESCR Common Article 1(1), while standing in neighbourly solidarity with ordinary families of all faiths across South Asia.",
    popularSupport:
      "Sustained, verifiable popular mobilisation across generations: the Punjabi Suba movement (1950s–1966), the Anandpur Sahib Resolution (1973, endorsed 1978), the historic 2020–2021 Panjab Farmers' Protest, and live today through the ongoing global Panjab Independence Referendum (31 October 2021 – present) across seven countries monitored by the Punjab Referendum Commission — to be formally adjudicated in JURIS Courts of Conscience by Authentic Trial by Jury.",
    extremeCircumstances:
      'Overwhelmingly documented historic and contemporary grievances engaging remedial external self-determination under UNGA Res. 2625 and the Quebec Reference (1998): unconsented 1947 Partition (Radcliffe Line) bisecting Panjab with mass displacement and bloodshed; repudiation of pre-1947 autonomy pledges and Article 25(2)(b) Explanation II; the Punjab Reorganisation Act 1966 removing Chandigarh, contiguous areas, and river-water control; Operation Blue Star (1–8 June 1984) at Sri Harmandir Sahib; the November 1984 anti-Sikh pogroms (investigated by the Justice Nanavati Commission, with independent diaspora sources citing over 30,000 killed while official commission tallies record far lower figures); and the 1984–1995/1996 counter-insurgency era of enforced disappearances and extrajudicial executions documented by Human Rights Watch and Ensaaf.',
  },
  texas: {
    definedTerritory:
      'The clearly bounded historic territory of Texas — over 268,000 square miles across 254 counties, defined by the sovereign borders of the Republic of Texas (1836–1845), the 1845 Annexation Compact, and the 1850 boundary settlement — encompassing distinct ecological and cultural regions from the Piney Woods and Gulf Coast to the Hill Country, Panhandle, Rio Grande Valley, and Trans-Pecos.',
    historicalRule:
      'Nine full years of internationally recognised sovereign statehood as the Republic of Texas (1836–1845), formally recognised by the United States, France, Great Britain, the Netherlands, and Belgium — preceded by centuries of sovereign Indigenous nations (Caddo, Comanche, Lipan and Mescalero Apache, Tonkawa, Karankawa, Coahuiltecan) and Spanish/Mexican municipal self-government under the Federal Constitution of 1824.',
    abilityToGovern:
      'Demonstrated historically through the 1836 Republic Constitution, the pioneering 1839 Homestead Act, diplomatic legations, courts, and frontier self-defence — and today through one of the world’s largest regional economies, vast agricultural and energy self-sufficiency, 254 local counties, and decentralised JURIS multi-DAO governance under One Common Law.',
    distinctIdentity:
      'A singular, deeply rooted regional identity forged from Indigenous First Peoples (whose Caddo word táyshaʼ gave Texas its name), founding Tejano families and Hispanic civic traditions, and Anglo-Celtic frontier settlers carrying English Common Law — united by fierce devotion to Trial by Jury, the Right to Bear Arms ("Come and Take It"), and constitutional Homestead stewardship.',
    popularSupport:
      'Sustained, cross-generational civic attachment to Texan self-governance, reflected in decades of public polling, hundreds of thousands of petition signatories for a peaceful self-determination vote, and Texas’s deeply rooted culture of local county autonomy, constitutional carry, and private property stewardship.',
    extremeCircumstances:
      'Over 155 years of federal judicial foreclosure (Texas v. White, 74 U.S. 700 (1869)), unchecked federal regulatory and fiscal encroachment, statutory erosion of the Second Amendment and Tenth Amendment, suppression of jury nullification (reducing juries to mere fact-finders forbidden to judge unjust law), and legislative gatekeeping that denies Texans even a peaceful referendum on their own constitutional consent.',
  },
};
