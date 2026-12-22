// Verified starter Historic Records archives for the 11 regions without an existing READING-AND-WATCHLIST.md,
// plus region-specific Pillar V (WHEN) calls to action for all 17 regions and native-tongue Pentagon labels.
// Every external URL was verified live (zero 404s, zero Wikipedia links).

export const STARTER_ARCHIVES = {
  '05-kernow': {
    what: [
      { author: 'Philip Payton', title: 'Cornwall: A History', year: '2004', note: 'Comprehensive history of Kernow from prehistoric and Celtic kingdoms through the Duchy and modern Cornish identity (Cornwall Editions).' },
      { author: 'Bernard Deacon', title: 'Cornwall: A Concise History', year: '2007', note: 'Traces Cornish distinctness, language, maritime economy, and constitutional continuity (University of Wales Press).' },
      { author: 'George R. Lewis', title: 'The Stannaries: A Study of the English Tin Miner', year: '1908', note: 'Classic legal-historical study of the Cornish Stannary Parliament, tinners\' courts, and customary stannary law (Harvard University Press).' },
    ],
    why: [
      { author: 'Mark Stoyle', title: 'West Britons: Cornish Identities and the Early Modern British State', year: '2002', note: 'Documents the 1497 Cornish Rebellion, the 1549 Prayer Book Rebellion, and Tudor suppression of Cornish autonomy (University of Exeter Press).' },
      { author: 'Ian Arthurson', title: 'The Cornish Rising of 1497', year: '1997', note: 'Examines the march of Michael An Gof and Thomas Flamank against Westminster war taxation.' },
      { author: 'Lysander Spooner', title: 'An Essay on the Trial by Jury', year: '1852', note: 'Foundational Common Law treatise proving that an impartial jury drawn by lot judges both fact and law.' },
    ],
    how: [
      { title: 'Kresen Kernow — Cornwall Archives & Library Collections', org: 'Kresen Kernow (Redruth)', url: 'https://kresenkernow.org/our-collections/', note: 'Home to 1.5 million documents covering 850 years of Cornish history, charters, and parish records.' },
      { title: 'Cornwall and Devon Stannaries Archival Records', org: 'The National Archives (UK)', url: 'https://discovery.nationalarchives.gov.uk/details/c/F119807', note: 'Primary archival series documenting Stannary Convocations, tinners\' charters, and stannary courts.' },
      { title: 'Cornish National Minority Recognition (FCNM, 2014)', org: 'Cornwall Council', url: 'https://www.cornwall.gov.uk/people-and-communities/equality-and-diversity/cornish-national-minority/', note: 'Official documentation of the Cornish people\'s recognition under the Council of Europe Framework Convention for the Protection of National Minorities.' },
      { title: 'Lysander Spooner — An Essay on the Trial by Jury (1852, full text)', org: 'Project Gutenberg', url: 'https://www.gutenberg.org/files/32984/32984-h/32984-h.htm', note: 'Full primary text of Common Law Constitutional Trial by Jury.' },
    ],
    whatIf: [
      { title: 'Kresen Kernow Exhibitions & Archival Talks', org: 'Kresen Kernow', url: 'https://kresenkernow.org/exhibitions/', note: 'Curated exhibitions and recorded historical resources on Kernow\'s constitutional, linguistic, and working heritage.' },
      { title: 'ICJ Kosovo Advisory Opinion (22 July 2010)', org: 'International Court of Justice', url: 'https://www.icj-cij.org/case/141', note: 'Official ICJ case record confirming that international law contains no prohibition on declarations of independence.' },
    ],
  },

  '06-mannin': {
    what: [
      { author: 'A. W. Moore', title: 'A History of the Isle of Man (2 vols.)', year: '1900', note: 'Foundational two-volume history of Ellan Vannin, the Kingdom of Mann and the Isles, and Tynwald.' },
      { author: 'R. H. Kinvig', title: 'The Isle of Man: A Social, Cultural, and Political History', year: '1975', note: 'Standard survey of Manx geography, Norse-Gaelic synthesis, and unbroken parliamentary self-government (Liverpool University Press).' },
      { author: 'John Belchem (ed.)', title: 'A New History of the Isle of Man, Vol. 5: The Modern Period 1830–1999', year: '2000', note: 'Scholarly study of modern Manx constitutional autonomy, economic transformation, and cultural revival (Liverpool University Press).' },
    ],
    why: [
      { author: 'Peter Edge', title: 'Manx Public Law', year: '1997', note: 'Legal analysis of the Isle of Man\'s constitutional relationship with the Crown, Revestment (1765), and Tynwald\'s legislative boundaries.' },
      { author: 'D. G. Kermode', title: 'Offshore Island Politics: The Constitutional and Political Development of the Isle of Man in the Twentieth Century', year: '2001', note: 'Examines how Manx institutions reclaimed domestic fiscal and constitutional control after the 1765 Revestment Act (Liverpool University Press).' },
      { author: 'Lysander Spooner', title: 'An Essay on the Trial by Jury', year: '1852', note: 'Establishes why popular sovereignty rests on an impartial jury of equals rather than Crown prerogative.' },
    ],
    how: [
      { title: 'Tynwald — Official Parliament of the Isle of Man', org: 'Tynwald (High Court of Tynwald)', url: 'https://tynwald.org.im/', note: 'Primary records, Hansard debates, and constitutional documentation of the world\'s oldest continuous parliament (established c. 979).' },
      { title: 'Manx National Heritage — Library & Archives', org: 'Manx National Heritage', url: 'https://manxnationalheritage.im/', note: 'National repository of Manx manuscripts, charters, Gaelg language collections, and archaeological records.' },
      { title: 'iMuseum — Isle of Man Digital Heritage Archive', org: 'Manx National Heritage', url: 'https://www.imuseum.im/', note: 'Searchable digital archive of historic Manx newspapers, manuscripts, maps, and oral-history collections.' },
      { title: 'United Nations Charter (Full Text — Arts. 1(2) & 55)', org: 'United Nations', url: 'https://www.un.org/en/about-us/un-charter/full-text', note: 'Codifies the principle of equal rights and self-determination of peoples in international law.' },
    ],
    whatIf: [
      { title: 'Tynwald Proceedings & Constitutional Heritage', org: 'Tynwald', url: 'https://tynwald.org.im/', note: 'Live and archived parliamentary proceedings, including Tynwald Day open-air promulgation of laws at St John\'s.' },
      { title: 'iMuseum Historic Collections & Oral Record', org: 'Manx National Heritage', url: 'https://www.imuseum.im/', note: 'Digitised Manx documentary, photographic, and recorded heritage collections.' },
    ],
  },

  '07-breizh': {
    what: [
      { author: 'Arthur de La Borderie', title: 'Histoire de Bretagne (6 vols.)', year: '1896–1914', note: 'Monumental foundational history of the Kingdom and Duchy of Brittany, Breton charters, and customary law.' },
      { author: 'Joël Cornette', title: 'Histoire de la Bretagne et des Bretons (2 vols.)', year: '2005', note: 'Comprehensive modern scholarship on Breton political autonomy, maritime culture, and identity (Éditions du Seuil).' },
      { author: 'Michael Jones', title: 'The Creation of Brittany: A Late Medieval State', year: '1988', note: 'Authoritative English-language study of ducal sovereignty, the Estates of Brittany, and independent Breton institutions (Hambledon Press).' },
    ],
    why: [
      { author: 'Michel de Mauny', title: '1532, le grand traité franco-breton', year: '1971', note: 'Examines the 1532 Edict of Union and the constitutional guarantees of Breton liberties later breached by Paris.' },
      { author: 'Jean-Yves Guiomar', title: 'Le Bretonisme: Les historiens bretons au XIXe siècle', year: '1987', note: 'Traces how centralising French state policy suppressed Breton institutions, the 1789 abolition of Breton liberties, and the Brezhoneg language.' },
      { author: 'Lysander Spooner', title: 'An Essay on the Trial by Jury', year: '1852', note: 'Restores the Common Law principle that no central statute can override a free people\'s jury.' },
    ],
    how: [
      { title: 'Édit d\'Union (1532) — Archival Dossier', org: 'Archives départementales de Loire-Atlantique', url: 'https://archives.loire-atlantique.fr/44/edit-d-union-1532/c_29617', note: 'Primary archival presentation of the 1532 Treaty and Edict of Union between the Duchy of Brittany and the Kingdom of France.' },
      { title: 'Bretagne — Collections Numériques', org: 'Bibliothèque nationale de France (Gallica)', url: 'https://gallica.bnf.fr/selections/fr/html/bretagne', note: 'Digitised Breton cartularies, medieval chronicles, parliamentary remonstrances, and historical maps.' },
      { title: '1532, le grand traité franco-breton (Digitised Text)', org: 'BnF Gallica', url: 'https://gallica.bnf.fr/ark:/12148/bpt6k3352628f', note: 'Online archival access to Michel de Mauny\'s study of the 1532 franco-Breton treaty.' },
      { title: 'Becedia / Bretagne Culture Diversité', org: 'Bretagne Culture Diversité (BCD)', url: 'https://www.bcd.bzh/', note: 'Public cultural and historical documentation centre for Brittany\'s heritage, language, and historical record.' },
    ],
    whatIf: [
      { title: 'Bretagne Culture Diversité — Documentaries & Oral Archives', org: 'BCD', url: 'https://www.bcd.bzh/', note: 'Audiovisual archives, lectures, and living testimony on Breton history, the Bonnets Rouges, and cultural continuity.' },
      { title: 'Lysander Spooner — An Essay on the Trial by Jury (1852)', org: 'Project Gutenberg', url: 'https://www.gutenberg.org/files/32984/32984-h/32984-h.htm', note: 'Primary legal text on jury nullification of unjust central statutes.' },
    ],
  },

  '08-euskal-herria': {
    what: [
      { author: 'Mark Kurlansky', title: 'The Basque History of the World', year: '1999', note: 'Accessible synthesis of Basque antiquity, Euskara, maritime law, and the Fueros tradition (Walker & Co.).' },
      { author: 'Roger Collins', title: 'The Basques', year: '1986', note: 'Scholarly history of the Basque peoples from antiquity through the Kingdom of Navarre and medieval customary charters (Blackwell).' },
      { author: 'Gregorio Monreal Zia', title: 'The Old Law of Bizkaia (1452): Introductory Study and Critical Edition', year: '2005', note: 'Definitive study of the Fuero Viejo of Bizkaia, the Tree of Gernika, and Basque constitutional self-rule (Center for Basque Studies, University of Nevada).' },
    ],
    why: [
      { author: 'Xabier Irujo', title: 'Gernika, 1937: The Market Day Massacre', year: '2015', note: 'Archival documentation of the April 1937 bombing of Gernika — the sacred seat of the Basque Fueros — and Francoist suppression (University of Nevada Press).' },
      { author: 'Paddy Woodworth', title: 'The Basque Country: A Cultural History', year: '2007', note: 'Examines the 19th-century abolition of the Fueros (1839, 1876), the Concierto Económico, and modern Basque civic institutions.' },
      { author: 'William Foote Whyte & Kathleen King Whyte', title: 'Making Mondragón: The Growth and Dynamics of the Worker Cooperative Complex', year: '1988', note: 'Documents Basque community self-governance and parallel cooperative institutions in practice (Cornell University Press).' },
    ],
    how: [
      { title: 'Fuentes Jurídicas Medievales del Señorío de Vizcaya — Fuero Viejo (1342–1506)', org: 'Eusko Ikaskuntza (Basque Studies Society)', url: 'https://www.eusko-ikaskuntza.eus/es/publicaciones/fuentes-juridicas-medievales-del-senorio-de-vizcaya-cuadernos-legales-capitulos-de-la-hermandad-y-fuero-viejo-1342-1506/art-9991/', note: 'Critical scholarly publication of the medieval legal charters and Fuero Viejo of Bizkaia.' },
      { title: 'El origen de las Juntas Generales de Álava, Bizkaia y Guipúzcoa', org: 'Eusko Ikaskuntza', url: 'https://www.eusko-ikaskuntza.eus/es/publicaciones/el-origen-de-las-juntas-generales-de-alava-bizkaia-y-guipuzcoa/art-11387/', note: 'Primary historical study of the Basque General Assemblies and customary self-government.' },
      { title: 'Juntas Generales de Bizkaia — Casa de Juntas de Gernika', org: 'Juntas Generales de Bizkaia', url: 'https://www.jjggbizkaia.eus/', note: 'Official parliamentary archive of the historic assembly seated beneath the Tree of Gernika.' },
      { title: 'Ad Concordiam — Economic Agreement (Concierto Económico) Archive', org: 'Centro de Documentación del Concierto Económico', url: 'https://www.conciertoeconomico.org/', note: 'Primary legal archive documenting Basque fiscal sovereignty and historic foral rights.' },
    ],
    whatIf: [
      { title: 'Juntas Generales de Bizkaia — Institutional & Historical Records', org: 'Casa de Juntas de Gernika', url: 'https://www.jjggbizkaia.eus/', note: 'Official historical documentation and virtual records of the Gernika assembly and Basque foral oath.' },
      { title: 'Montevideo Convention on the Rights and Duties of States (1933)', org: 'Yale Avalon Project', url: 'https://avalon.law.yale.edu/20th_century/intam03.asp', note: 'Declaratory criteria of statehood and territorial self-governance.' },
    ],
  },

  '09-catalunya': {
    what: [
      { author: 'J. H. Elliott', title: 'The Revolt of the Catalans: A Study in the Decline of Spain (1598–1640)', year: '1963', note: 'Landmark scholarship on the Catalan Corts, the Usatges de Barcelona, and constitutional pactism (Cambridge University Press).' },
      { author: 'Pierre Vilar', title: 'La Catalogne dans l\'Espagne moderne (3 vols.)', year: '1962', note: 'Classic historical analysis of Catalan social, economic, and institutional continuity.' },
      { author: 'Josep Fontana', title: 'La formació d\'una identitat: Una història de Catalunya', year: '2014', note: 'Authoritative history of Catalan self-government from the medieval Corts and Consolat de Mar to modern constitutional struggles (Eumo Editorial).' },
    ],
    why: [
      { author: 'Joaquim Albareda i Salvadó', title: 'La Guerra de Sucesión de España (1700–1714)', year: '2010', note: 'Detailed archival history of the 1714 Siege of Barcelona and the Nueva Planta Decrees that abolished Catalan constitutional law (Crítica).' },
      { author: 'Ferran Soldevila', title: 'Història de Catalunya', year: '1934–1935', note: 'Foundational Catalan historiography documenting the unbroken pactist constitutional order suppressed in 1714.' },
      { author: 'Lysander Spooner', title: 'An Essay on the Trial by Jury', year: '1852', note: 'Explains why a Natural Law Constitutional Trial by Jury stands above statutory courts that criminalised peaceful referenda.' },
    ],
    how: [
      { title: 'Corts Generals de Catalunya — Historical Parliamentary Archive', org: 'Parlament de Catalunya', url: 'https://www.parlament.cat/wp/pcat/parlament/historia-del-parlament/corts-generals-de-catalunya/', note: 'Official historical record of the Catalan Corts, one of Europe\'s earliest constitutional assemblies.' },
      { title: 'Fons i Col·leccions — Arxiu Nacional de Catalunya', org: 'Arxiu Nacional de Catalunya (Generalitat)', url: 'https://anc.gencat.cat/ca/coneix/Fons-i-col-leccions/index.html', note: 'Primary archival holdings of Catalan institutional, civic, and historical collections.' },
      { title: 'Llibre del Consolat de Mar — Digital Primary Record', org: 'Catalunya País d\'Arxius (Patrimoni Cultural)', url: 'https://patrimoni.gencat.cat/ca/catalunyapaisdarxius/recurs-digital/recurs/document/llibre-del-consolat-de-mar/', note: 'Digitised primary record of the medieval Catalan maritime customary law code that governed Mediterranean trade.' },
      { title: 'ICJ Kosovo Advisory Opinion (22 July 2010)', org: 'International Court of Justice', url: 'https://www.icj-cij.org/case/141', note: 'Official ICJ case dossier confirming international law contains no general prohibition on declarations of independence.' },
    ],
    whatIf: [
      { title: 'Parlament de Catalunya — Documentary & Archival Resources', org: 'Parlament de Catalunya', url: 'https://www.parlament.cat/web/documentacio/recursos-documentals/index.html', note: 'Primary legislative and historical documentation on Catalan constitutional history and self-determination.' },
      { title: 'Lysander Spooner — An Essay on the Trial by Jury (1852)', org: 'Project Gutenberg', url: 'https://www.gutenberg.org/files/32984/32984-h/32984-h.htm', note: 'Primary text demonstrating why Natural Law jury jurisdiction cannot be extinguished by central state tribunals.' },
    ],
  },

  '10-picts': {
    what: [
      { author: 'Gordon Noble & Nicholas Evans', title: 'The Picts: Scourge of Rome, Rulers of the North', year: '2022', note: 'Up-to-date archaeological and historical synthesis of the Pictish kingdoms, Burghead, Rhynie, and northern sovereignty (Birlinn).' },
      { author: 'James E. Fraser', title: 'From Caledonia to Pictland: Scotland to 795', year: '2009', note: 'Standard scholarly history of Pictland, Fortriu, and the Battle of Dun Nechtain (685) (Edinburgh University Press).' },
      { author: 'Isabel Henderson & George Henderson', title: 'The Art of the Picts: Sculpture and Metalwork in Early Medieval Scotland', year: '2004', note: 'Definitive study of the Pictish symbol stones, sacred geometry, and visual literacy (Thames & Hudson).' },
    ],
    why: [
      { author: 'Alex Woolf', title: 'From Pictland to Alba, 789–1070', year: '2007', note: 'Examines the transformation of Pictland into the Kingdom of Alba and how Pictish heritage was obscured in later medieval chronicles (Edinburgh University Press).' },
      { author: 'Sally M. Foster', title: 'Picts, Gaels and Scots: Early Historic Scotland', year: '2014', note: 'Reclaims the Picts from Roman and later imperial stereotypes as a sophisticated northern kingdom (Birlinn).' },
    ],
    how: [
      { title: 'Pictish Symbol-Stones Archival Collection (Cosmo Gordon)', org: 'National Library of Scotland — Archives & Manuscripts', url: 'https://manuscripts.nls.uk/repositories/2/resources/17446', note: 'Primary archival correspondence, photographs, and antiquarian records of Pictish symbol stones.' },
      { title: 'Canmore — National Record of the Historic Environment', org: 'Historic Environment Scotland', url: 'https://canmore.org.uk/site/search', note: 'Official national archaeological database documenting hundreds of Pictish symbol stones, forts, and hillfort sites.' },
      { title: 'Scottish Archaeological Research Framework (ScARF) — Carved Stones', org: 'Society of Antiquaries of Scotland', url: 'https://scarf.scot/thematic/future-thinking-on-carved-stones-in-scotland/', note: 'Peer-reviewed national research framework on Pictish and early medieval carved stone heritage.' },
      { title: 'Historic Environment Scotland — Archives & Research', org: 'Historic Environment Scotland', url: 'https://www.historicenvironment.scot/archives-and-research/', note: 'Primary archival access to survey drawings, site plans, and conservation records across Pictland.' },
    ],
    whatIf: [
      { title: 'Historic Environment Scotland — Pictish Research & Digital Archives', org: 'Historic Environment Scotland', url: 'https://www.historicenvironment.scot/archives-and-research/', note: 'Recorded field research, 3D stone surveys, and archaeological documentation of Pictish monuments.' },
      { title: 'United Nations Charter (Full Text)', org: 'United Nations', url: 'https://www.un.org/en/about-us/un-charter/full-text', note: 'Foundational international recognition of the self-determination of peoples.' },
    ],
  },

  '11-gauls': {
    what: [
      { author: 'Barry Cunliffe', title: 'The Ancient Celts (2nd ed.)', year: '2018', note: 'Leading archaeological synthesis of Continental Celtic and Gaulish civilisation, oppida, trade networks, and tribal assemblies (Oxford University Press).' },
      { author: 'Christian Goudineau', title: 'Regards sur la Gaule', year: '1998', note: 'Landmark French archaeological reassessment dismantling Roman imperial propaganda about pre-conquest Gaul (Éditions Errance).' },
      { author: 'Jean-Louis Brunaux', title: 'Les Gaulois', year: '2005', note: 'Scholarly study of Gaulish civic institutions, druidic jurisprudence, sacred sanctuaries, and confederated tribes (Les Belles Lettres).' },
    ],
    why: [
      { author: 'Julius Caesar (ed. / trans. Anne & Peter Wiseman)', title: 'The Battle for Gaul (Commentarii de Bello Gallico)', year: '58–50 BCE', note: 'Primary imperial account — read critically — documenting the Roman conquest of Gaul, Vercingetorix, and the siege of Alesia (52 BCE).' },
      { author: 'Greg Woolf', title: 'Becoming Roman: The Origins of Provincial Civilization in Gaul', year: '1998', note: 'Examines how Roman imperial administration absorbed and restructured Gaulish tribal jurisdictions (Cambridge University Press).' },
    ],
    how: [
      { title: 'Carte archéologique de la Gaule — Digitised Collections', org: 'Bibliothèque nationale de France (Gallica)', url: 'https://gallica.bnf.fr/selections/fr/html/carte-archeologique-de-la-gaule', note: 'Primary French national bibliographic and archival collections on Gaulish territories and oppida.' },
      { title: 'Dictionnaire archéologique de la Gaule : époque celtique (Tome I)', org: 'BnF Gallica', url: 'https://gallica.bnf.fr/ark:/12148/bpt6k97696550.texteImage', note: 'Digitised primary archaeological inventory of Celtic Gaul.' },
      { title: 'Bibracte — European Archaeological Centre & Museum of Celtic Civilisation', org: 'Bibracte (Mont Beuvray)', url: 'https://www.bibracte.fr/', note: 'Research centre at the capital oppidum of the Aedui where the pan-Gaulish assembly met in 52 BCE.' },
      { title: 'INRAP — Institut national de recherches archéologiques préventives', org: 'INRAP', url: 'https://www.inrap.fr/', note: 'National archaeological institute publishing primary excavation records of Gaulish towns, sanctuaries, and coinage.' },
    ],
    whatIf: [
      { title: 'Bibracte — Research Publications & Archaeological Documentation', org: 'Bibracte', url: 'https://www.bibracte.fr/', note: 'Living archaeological record proving Gaul was an urbanised, literate, and confederated civilisation long before Roman conquest.' },
      { title: 'Lysander Spooner — An Essay on the Trial by Jury (1852)', org: 'Project Gutenberg', url: 'https://www.gutenberg.org/files/32984/32984-h/32984-h.htm', note: 'Primary treatise on lawful jury jurisdiction rooted in the people rather than imperial edicts.' },
    ],
  },

  '12-occitania': {
    what: [
      { author: 'Fredric L. Cheyette', title: 'Ermengard of Narbonne and the World of the Troubadours', year: '2001', note: 'Rich historical reconstruction of independent Occitan civic life, customary oath-law, and troubadour culture prior to the northern crusade (Cornell University Press).' },
      { author: 'Linda M. Paterson', title: 'The World of the Troubadours: Medieval Occitan Society, c. 1100–c. 1300', year: '1993', note: 'Scholarly study of Occitan municipal consulates, tolerance, law, and language (Cambridge University Press).' },
      { author: 'Malcolm Barber', title: 'The Cathars: Dualist Heretics in Languedoc in the High Middle Ages (2nd ed.)', year: '2013', note: 'Standard scholarly study of the Good Men and Good Women of Languedoc and their social embeddedness in Occitània (Routledge).' },
    ],
    why: [
      { author: 'Mark Gregory Pegg', title: 'A Most Holy War: The Albigensian Crusade and the Battle for Christendom', year: '2008', note: 'Documents the 1209–1229 Albigensian Crusade, the massacre of Béziers, and the annexation of Languedoc by the French Crown (Oxford University Press).' },
      { author: 'Zoé Oldenbourg', title: 'Massacre at Montségur: A History of the Albigensian Crusade', year: '1961', note: 'Classic historical narrative of the 1244 siege and burning at Montségur and the destruction of Occitan autonomy.' },
      { author: 'Emmanuel Le Roy Ladurie', title: 'Montaillou: The Promised Land of Error', year: '1975', note: 'Reconstructs ordinary Occitan village life directly from the Inquisition registers of Jacques Fournier.' },
    ],
    how: [
      { title: 'CIRDOC — Institut occitan de cultura (Catalogues & Digital Resources)', org: 'CIRDOC (Béziers)', url: 'https://www.oc-cultura.eu/catalogues-et-ressources-numeriques/', note: 'Central public archive holding ~200,000 documents on Occitan history, literature, law, and language.' },
      { title: 'CIRDOC — Collections d\'excellence', org: 'CIRDOC', url: 'https://www.oc-cultura.eu/decouvrir-le-cirdoc/collections-d-excellence/', note: 'Rare manuscripts, troubadour corpora, and historical documentation of Occitània.' },
      { title: 'Occitanica — Portail collectif de la culture occitane', org: 'Occitanica / CIRDOC', url: 'https://occitanica.eu/', note: 'Open digital library of Occitan manuscripts, historical charters, songs, and oral archives.' },
      { title: 'Occitanie — Sélections Numériques', org: 'BnF Gallica', url: 'https://gallica.bnf.fr/selections/fr/html/occitanie', note: 'Digitised medieval chronicles, municipal charters, and historical documents from Languedoc and Provence.' },
    ],
    whatIf: [
      { title: 'Occitanica — Audiovisual & Oral Testimony Archive', org: 'CIRDOC / Occitanica', url: 'https://occitanica.eu/', note: 'Recorded Occitan testimony, lectures, and documentary collections preserving living language and memory.' },
      { title: 'United Nations Charter (Full Text)', org: 'United Nations', url: 'https://www.un.org/en/about-us/un-charter/full-text', note: 'International charter affirming the equal rights and self-determination of peoples.' },
    ],
  },

  '13-celtiberians': {
    what: [
      { author: 'Alberto J. Lorrio', title: 'Los Celtíberos', year: '1997', note: 'Standard archaeological and historical synthesis of the Celtiberian peoples, hillforts (castros), and civic pacts (Universidad Complutense / RAH).' },
      { author: 'Francisco Burillo Mozota', title: 'Los Celtíberos: Etnias y estados', year: '1998', note: 'Examines Celtiberian federations, hospitality tesserae, and bronze legal tablets such as the Botorrita inscriptions (Crítica).' },
      { author: 'Ramón Villares', title: 'Historia de Galicia', year: '2004', note: 'Authoritative history of Galicia from the Atlantic Castro culture and Kingdom of the Suebi through medieval and modern Galician autonomy (Editorial Galaxia).' },
    ],
    why: [
      { author: 'Appian of Alexandria', title: 'Roman History: The Spanish Wars (Iberike)', year: '2nd century CE', note: 'Primary classical narrative of the 20-year Celtiberian Wars and the heroic 133 BCE defence of Numantia against Rome.' },
      { author: 'Leonard A. Curchin', title: 'The Romanization of Central Spain: Complexity, Diversity and Change in a Provincial Hinterland', year: '2004', note: 'Analyses how Roman conquest and provincial administration transformed indigenous Celtiberian jurisdictions (Routledge).' },
    ],
    how: [
      { title: 'Arquivo da Real Academia Galega — Archival Holdings', org: 'Real Academia Galega (A Coruña)', url: 'https://academia.gal/arquivo/fondos', note: 'Primary archival holdings of 126 collections preserving Galician historical, linguistic, and civic records.' },
      { title: 'Museo Numantino de Soria — Celtiberian & Numantia Collections', org: 'Junta de Castilla y León', url: 'https://museoscastillayleon.jcyl.es/web/es/museosoria/museo/coleccion.html', note: 'Official museum archive of Numantia and the Celtiberian archaeological record.' },
      { title: 'Galiciana — Biblioteca Dixital de Galicia', org: 'Xunta de Galicia', url: 'https://biblioteca.galiciana.gal/', note: 'Digital library of historic Galician manuscripts, charters, periodicals, and foundational texts.' },
      { title: 'PARES — Portal de Archivos Españoles', org: 'Ministerio de Cultura (Spain)', url: 'https://pares.mcu.es/', note: 'National archival portal indexing historic charters, royal decrees, and regional records across Iberia.' },
    ],
    whatIf: [
      { title: 'Galiciana — Digital Heritage & Documentary Collections', org: 'Biblioteca Dixital de Galicia', url: 'https://biblioteca.galiciana.gal/', note: 'Open-access historical collections documenting Galician and northwestern Iberian continuity.' },
      { title: 'Montevideo Convention on the Rights and Duties of States (1933)', org: 'Yale Avalon Project', url: 'https://avalon.law.yale.edu/20th_century/intam03.asp', note: 'Declaratory legal standard for territorial self-governance.' },
    ],
  },

  '14-lepontii': {
    what: [
      { author: 'David Stifter', title: 'Cisalpine Celtic: Language, Writing, Epigraphy', year: '2020', note: 'Definitive scholarly study of the Lepontic language — the earliest attested Celtic language (from the 6th century BCE) — and its Alpine epigraphy (Prensas de la Universidad de Zaragoza).' },
      { author: 'Raffaele C. de Marinis (ed.)', title: 'La civiltà di Golasecca: I più antichi Celti d\'Italia', year: '1991', note: 'Foundational archaeological study of the Golasecca culture and the Alpine Lepontii across Lombardy, Piedmont, and Ticino.' },
      { author: 'John T. Koch (ed.)', title: 'Celtic Culture: A Historical Encyclopedia', year: '2006', note: 'Authoritative reference covering Lepontic inscriptions, Cisalpine Gaul, and the Alpine tribal confederacies (ABC-CLIO).' },
    ],
    why: [
      { author: 'J. H. C. Williams', title: 'Beyond the Rubicon: Romans and Gauls in Republican Italy', year: '2001', note: 'Analyses the Roman conquest of Cisalpine Gaul and the subjugation of the Alpine and Po Valley Celtic peoples (Oxford University Press).' },
      { author: 'Polybius', title: 'The Histories (Book II)', year: '2nd century BCE', note: 'Primary classical account of the Cisalpine Celtic tribes, their alliances, and Roman expansion into northern Italy.' },
    ],
    how: [
      { title: 'Lexicon Leponticum — Complete Corpus of Lepontic Inscriptions', org: 'University of Vienna (Department of Linguistics)', url: 'https://lexlep.univie.ac.at/wiki/Main_Page', note: 'Authoritative academic online corpus of every known Lepontic and Cisalpine Celtic inscription, alphabet, and archaeological findspot.' },
      { title: 'Museo Archeologico "Paolo Giovio" (Como) — Golasecca & Lepontic Collections', org: 'Lombardia Beni Culturali', url: 'https://lombardiabeniculturali.it/reperti-archeologici/collezioni/129/', note: 'Official regional cultural heritage inventory of the Golasecca and Lepontic archaeological collections in Como.' },
      { title: 'Historical Dictionary of Switzerland (HLS / DHS / DSS)', org: 'Swiss Academy of Humanities and Social Sciences', url: 'https://hls-dhs-dss.ch/', note: 'Peer-reviewed trilingual reference documenting the Lepontii, Ticino, Val Leventina, and Alpine communal self-governance.' },
      { title: 'Lysander Spooner — An Essay on the Trial by Jury (1852)', org: 'Project Gutenberg', url: 'https://www.gutenberg.org/files/32984/32984-h/32984-h.htm', note: 'Foundational Common Law treatise on jury-led popular jurisdiction.' },
    ],
    whatIf: [
      { title: 'Lexicon Leponticum — Epigraphic Maps & Site Documentation', org: 'University of Vienna', url: 'https://lexlep.univie.ac.at/wiki/Main_Page', note: 'Interactive epigraphic and archaeological evidence proving continuous Celtic literacy in the Alps centuries before Rome.' },
      { title: 'United Nations Charter (Full Text)', org: 'United Nations', url: 'https://www.un.org/en/about-us/un-charter/full-text', note: 'Codifies the equal rights and self-determination of peoples.' },
    ],
  },

  '15-galatians': {
    what: [
      { author: 'Stephen Mitchell', title: 'Anatolia: Land, Men, and Gods in Asia Minor, Vol. I: The Celts in Anatolia and the Impact of Roman Rule', year: '1993', note: 'The definitive modern scholarly history of the Tectosages, Trocmi, and Tolistobogii in Galatia, their federal council (Drynemeton), and Anatolian civic life (Oxford University Press).' },
      { author: 'Karl Strobel', title: 'Die Galater: Geschichte und Eigenart der keltischen Staatenbildung auf dem Boden des hellenistischen Kleinasien', year: '1996', note: 'Comprehensive study of Galatian state formation, tetrarchic law, and Hellenistic Anatolia (Akademie Verlag).' },
      { author: 'Philip Freeman', title: 'The Galatian Language: A Comprehensive Survey of the Language of the Ancient Celts in Greco-Roman Asia Minor', year: '2001', note: 'Documents the survival of the Galatian Celtic tongue in central Anatolia into late antiquity (Edwin Mellen Press).' },
    ],
    why: [
      { author: 'Strabo', title: 'Geography (Book XII, Chapter 5 — Galatia)', year: 'c. 7 BCE–23 CE', note: 'Primary classical description of the three Galatian tribes, the twelve tetrarchs, and the 300-member federal council at Drynemeton prior to Roman provincial annexation (25 BCE).' },
      { author: 'Titus Livius (Livy)', title: 'Ab Urbe Condita (Book XXXVIII)', year: '1st century BCE', note: 'Primary account of Gnaeus Manlius Vulso\'s 189 BCE campaign against the Galatians and the imposition of Roman hegemony in Anatolia.' },
    ],
    how: [
      { title: 'Strabo, Geography — Book XII, Chapter 5 (Galatia & Drynemeton)', org: 'Perseus Digital Library (Tufts University)', url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0239:book=12:chapter=5', note: 'Primary classical text describing the Galatian federal assembly at Drynemeton and tribal constitutional structure.' },
      { title: 'Museum of Anatolian Civilizations (Ankara)', org: 'Republic of Türkiye — General Directorate of Museums', url: 'https://muze.gov.tr/muze-detay?SectionId=AMM01&DistId=AMM', note: 'Official national museum in historic Ancyra (capital of the Tectosages) housing Anatolian and Galatian-era collections.' },
      { title: 'British Institute at Ankara (BIAA) — Digital Repository', org: 'British Institute at Ankara', url: 'https://digitalrepository.biaa.ac.uk/biaa-digital-repository', note: 'Primary epigraphic squeezes, archaeological surveys, and archival records from Galatia and central Anatolia.' },
      { title: 'United Nations Charter (Full Text)', org: 'United Nations', url: 'https://www.un.org/en/about-us/un-charter/full-text', note: 'International charter affirming the self-determination of peoples.' },
    ],
    whatIf: [
      { title: 'BIAA Digital Repository — Epigraphic & Archaeological Archives', org: 'British Institute at Ankara', url: 'https://digitalrepository.biaa.ac.uk/biaa-digital-repository', note: 'Digitised field surveys and inscription archives preserving the historical footprint of the Anatolian Celts.' },
      { title: 'Lysander Spooner — An Essay on the Trial by Jury (1852)', org: 'Project Gutenberg', url: 'https://www.gutenberg.org/files/32984/32984-h/32984-h.htm', note: 'Primary legal text on free, jury-led jurisdiction.' },
    ],
  },
};

export const PILLAR_FIVE_WHEN = {
  '01-alba': 'Examine the Declaration of Arbroath (1320), the Claim of Right (1689), and the primary Clearance records above for yourself. Stand with homeland and diaspora Scots in Alba\'s autonomous regional DAO, convene open Courts of Conscience, and prepare an impartial Common Law Constitutional Trial by Jury under JURIS Internatural.',
  '02-england': 'Verify the unbroken thread from King Alfred\'s Doom Book and Magna Carta (1215) to the Putney Debates—distinguishing the ordinary English people from the foreign 1066 Norman and 1688–1694 City of London apparatus. Stand in England\'s autonomous DAO and restore Authentic Common Law Trial by Jury under JURIS Internatural.',
  '03-eire': 'Test the record from Brehon Law and the 1916 Proclamation through the Famine and Partition archives directly from primary sources. Stand with Irish men and women at home and across the diaspora in Éire\'s autonomous DAO, convening Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '04-cymru': 'Read Cyfraith Hywel, the Pennal Letter (1406), and the National Library of Wales records of Tryweryn and the Blue Books firsthand. Stand in Cymru\'s autonomous DAO, convene open Courts of Conscience, and reclaim lawful jurisdiction through Constitutional Trial by Jury under JURIS Internatural.',
  '05-kernow': 'Verify Kernow\'s unbroken stannary charters, the 1508 Charter of Pardon, and Cornwall\'s historic records at Kresen Kernow. Stand in Kernow\'s autonomous DAO, convene open Courts of Conscience, and establish lawful jurisdiction by impartial Common Law Trial by Jury under JURIS Internatural.',
  '06-mannin': 'Examine Tynwald\'s millennium-old continuous record and the Manx National Heritage archives firsthand. Stand in Ellan Vannin\'s autonomous DAO, strengthening open-air customary accountability through Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '07-breizh': 'Verify the 1532 Treaty of Union and the Breton parliamentary archives directly from primary sources. Stand in Breizh\'s autonomous DAO, convene open Courts of Conscience, and reclaim Breton lawful self-determination through Common Law Trial by Jury under JURIS Internatural.',
  '08-euskal-herria': 'Examine the Fuero Viejo of Bizkaia, the Gernika assembly records, and Basque cooperative self-governance directly from primary sources. Stand in Euskal Herria\'s autonomous DAO, convening Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '09-catalunya': 'Verify the medieval Corts Generals, the Consolat de Mar, and the lessons of 1714 and 2017 from primary archives. Stand in Catalunya & València\'s autonomous DAO—anchoring peaceful self-determination in Natural Law Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '10-picts': 'Examine the Pictish symbol-stone corpus, Fortriu\'s historical record, and the northern Scottish archives directly. Stand in Pictland\'s autonomous DAO, uniting northern heritage with open Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '11-gauls': 'Verify the archaeological record of Bibracte, the Gaulish assemblies, and BnF Gallica\'s primary sources firsthand. Stand in Gaul\'s autonomous DAO, restoring confederated local self-governance through Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '12-occitania': 'Read the Occitan municipal charters, CIRDOC archives, and the record of Montségur directly from primary sources. Stand in Occitània\'s autonomous DAO, convening open Courts of Conscience and reclaiming lawful jurisdiction by Constitutional Trial by Jury under JURIS Internatural.',
  '13-celtiberians': 'Verify the primary archives of Numantia, the Real Academia Galega, and Galiciana firsthand. Stand in the Celtiberian & Galician autonomous DAO, uniting Iberian indigenous heritage through Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '14-lepontii': 'Examine the Lexicon Leponticum corpus and Alpine heritage archives directly from primary sources. Stand in the Lepontii autonomous DAO, pairing Alpine communal self-rule with Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '15-galatians': 'Verify Strabo\'s record of the Drynemeton council and the Anatolian epigraphic archives directly. Stand in the Galatians autonomous DAO, convening open Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '16-theholyland': 'Examine the Mandate-era instruments, indigenous clan histories, and sacred non-state traditions directly from primary archives. Stand with Indigenous peoples across the Holy Land in autonomous regional DAOs, convening open Courts of Conscience and Constitutional Trial by Jury under JURIS Internatural.',
  '17-panjab': 'Examine Sovereign Panjab\'s records, the 1947 Partition archives, Jaswant Singh Khalra\'s verified documentation, and the cross-border referendum precedent firsthand. Stand in Panjab\'s autonomous DAO—harmonising Panj Pyare, Sarbat Khalsa, and Gurmata with Common Law Constitutional Trial by Jury under JURIS Internatural.',
};

// Native-tongue 5-pillar Pentagon labels + full archive button text for all 17 native subpages
export const NATIVE_PENTAGON = {
  gd: {
    eyebrow: 'Modail a\' Phentagoin · Geoimeatraidh Naomh',
    heading: 'Clàran Eachdraidheil',
    intro: 'Tha na Clàran Eachdraidheil air an cur an òrdugh a rèir nan còig colbhan den Mhodail Phentagoin (Dè · Carson · Ciamar · Dè Ma · Cuin), air an togail air co-rèir an òir (φ = 1.618).',
    pillars: [
      ['I. DÈ (5%)', 'Dualchas Beò & Eachdraidh Bhunaiteach — leabhraichean dearbhte agus còir-sgrìobhainnean dùthchasach.'],
      ['II. CARSON (30%)', 'An Leòn & Briseadh Bun-reachdail — fianais air Aonadh 1707, Cùil Lodair, agus Fuadaichean nan Gàidheal.'],
      ['III. CIAMAR (40%)', 'Còir-sgrìobhainnean & Tasglannan Tùsail — ceanglaichean dearbhte ri tasglannan nàiseanta is laghail.'],
      ['IV. DÈ MA (15%)', 'Clàr Aithriseach & Fianais Bheò — filmichean aithriseach, òraidean, agus fianais chlàraichte.'],
      ['V. CUIN (10%)', 'Rannsaich, Dearbhaich & Seas ann an Uachdranas a-nis — Cùirtean Cogais agus Deuchainn le Diùraidh.'],
    ],
    cta: 'Fosgail an Tasglann Slàn de Chlàran Eachdraidheil (Beurla)',
  },
  ga: {
    eyebrow: 'Samhail an Pheantagóin · Céimseata Naofa',
    heading: 'Taifid Staire',
    intro: 'Tá na Taifid Staire eagraithe ar chúig cholún Shamhail an Pheantagóin (Cad · Cén Fáth · Conas · Cad Dá · Cathain) i gcomhréir an óir (φ = 1.618).',
    pillars: [
      ['I. CAD (5%)', 'Oidhreacht Bheo & Stair Bhunúsach — leabhair dheimhnithe, Féineachas, agus cairteacha dúchasacha.'],
      ['II. CÉN FÁTH (30%)', 'An Chréacht & Sárú Bunreachtúil — fianaise ar an nGorta Mór, an Phlandáil, agus an Chríochdheighilt.'],
      ['III. CONAS (40%)', 'Bunchairteacha & Cartlanna Príomha — naisc dheimhnithe le cartlanna náisiúnta agus ionstraimí dlí.'],
      ['IV. CAD DÁ (15%)', 'Cláir Fhaisnéise & Fianaise Bheo — scannáin faisnéise, léachtaí, agus fianaise thaifeadta.'],
      ['V. CATHAIN (10%)', 'Déan Staidéar, Deimhnigh & Seas sa Dlínse Anois — Cúirteanna Coinsiasa agus Triail le Giúiré.'],
    ],
    cta: 'Oscail Cartlann Iomlán na dTaifead Staire (Béarla)',
  },
  cy: {
    eyebrow: 'Model y Pentagon · Geometreg Sanctaidd',
    heading: 'Cofnodion Hanesyddol',
    intro: 'Mae\'r Cofnodion Hanesyddol wedi\'u trefnu ar bum colofn Model y Pentagon (Beth · Pam · Sut · Beth Pe · Pryd) yn unol â\'r gymhareb aur (φ = 1.618).',
    pillars: [
      ['I. BETH (5%)', 'Treftadaeth Fyw & Hanes Sylfaenol — Cyfraith Hywel, llyfrau wedi\'u gwirio, a siarteri brodorol.'],
      ['II. PAM (30%)', 'Y Clwyf & Torri Cyfansoddiadol — tystiolaeth o Statud Rhuddlan, Brad y Llyfrau Gleision, a Thryweryn.'],
      ['III. SUT (40%)', 'Siarteri Gwreiddiol & Archifau Cynradd — dolenni wedi\'u gwirio i Lyfrgell Genedlaethol Cymru a ffynonellau cyfreithiol.'],
      ['IV. BETH PE (15%)', 'Cofnod Dogfennol & Tystiolaeth Fyw — rhaglenni dogfen, darlithoedd, a hanes llafar.'],
      ['V. PRYD (10%)', 'Astudiwch, Gwiriwch a Sefwch mewn Awdurdodaeth Nawr — Llysoedd Cydwybod a Threial gan Reithgor.'],
    ],
    cta: 'Agor yr Archif Gyfan o Gofnodion Hanesyddol (Saesneg)',
  },
  kw: {
    eyebrow: 'Patron an Pempkornek · Doronieth Sans',
    heading: 'Kovadhow Istorek',
    intro: 'An Kovadhow Istorek yw restrys war bymp pyler Patron an Pempkornek (Pyth · Praga · Fatel · Pyth Mar · P\'eur) herwydh an keverang owr (φ = 1.618).',
    pillars: [
      ['I. PYTH (5%)', 'Ertach Bew & Istori Fondyans — lyvrow gwiryes ha chartours Kernow.'],
      ['II. PRAGA (30%)', 'An Goli & Torr Kyfansodhyansel — 1497, 1549, ha gwiryoneth an stenegow.'],
      ['III. FATEL (40%)', 'Chartours Kynsa & Kresennow Kov — kevrennow gwiryes dhe Kresen Kernow ha\'n Kresen Kov Kenedhlek.'],
      ['IV. PYTH MAR (15%)', 'Kovadhow Dogvennek & Dustuni Bew — fylmow, arethow, ha kovadhow istorek.'],
      ['V. P\'EUR (10%)', 'Studhyewgh, Gwirhewgh ha Sevel yn Gwirydhyans Lemmyn — Lysow Kessenyans ha Prevyans dre Juri.'],
    ],
    cta: 'Ygeri an Kovva Leun a Govadhow Istorek (Sowsnek)',
  },
  gv: {
    eyebrow: 'Cummey yn Phentagon · Geoimetraght Casherick',
    heading: 'Recortyssyn Shennaghys',
    intro: 'Ta ny Recortyssyn Shennaghys reaghit er queig colloo Chummey yn Phentagon (Cre · Cre\'n Fa · Kys · Cre My · Cuin) liorish y cho-earroo airh (φ = 1.618).',
    pillars: [
      ['I. CRE (5%)', 'Eiraght Vio & Shennaghys Bunneydagh — lioaryn shickyr as recortyssyn Tinvaal.'],
      ['II. CRE\'N FA (30%)', 'Yn Lhott & Brishey Bunraghtoil — shennaghys y Revestment (1765) as seyrsnys Vannin.'],
      ['III. KYS (40%)', 'Bunchairtyn & Tashtlannyn — kianglaghyn shickyr gys Tinvaal as Eiraght Ashoonagh Vannin.'],
      ['IV. CRE MY (15%)', 'Recortyssyn Fys & Feanish Vio — feanish recortyssit as tashtlannyn iMuseum.'],
      ['V. CUIN (10%)', 'Jannoo Studeyrys, Shickyree & Shass ayns Cairys Nish — Quaiyllyn Cooinsheanse as Eaishtagh liorish Juri.'],
    ],
    cta: 'Foshil Tashtlann Slane ny Recortyssyn Shennaghys (Baarle)',
  },
  br: {
    eyebrow: 'Patrom ar Pempkorn · Geometriezh Sakr',
    heading: 'Dielloù Istorel',
    intro: 'Aozennet eo an Dielloù Istorel war bemp piler Patrom ar Pempkorn (Petra · Perak · Penaos · Petra Ma · Pegoulz) hervez ar c\'henfeur aour (φ = 1.618).',
    pillars: [
      ['I. PETRA (5%)', 'Glad Bev & Istor Diazez — levrioù gwiriet ha kartennoù Breizh.'],
      ['II. PERAK (30%)', 'Ar Gloaz & Torradur Bonreizhel — Emglev 1532 ha distruj frankizioù Breizh.'],
      ['III. PENAOS (40%)', 'Dielloù Orin & Mammennoù Lezennel — liammoù gwiriet war-zu Dielloù Breizh, Gallica ha BCD.'],
      ['IV. PETRA MA (15%)', 'Teulfilmoù & Testenioù Bev — dielloù kleweled ha testennoù istorel.'],
      ['V. PEGOULZ (10%)', 'Studiañ, Gwiriañ & Savel er Gwir Bremañ — Lezioù Koustiañs ha Barnadenn dre Juri.'],
    ],
    cta: 'Digeriñ Diellaoueg Klok an Dielloù Istorel (Saozneg)',
  },
  eu: {
    eyebrow: 'Pentagonoaren Eredua · Geometria Sakratua',
    heading: 'Erregistro Historikoak',
    intro: 'Erregistro Historikoak Pentagonoaren Ereduaren bost zutabeen arabera antolatuta daude (Zer · Zergatik · Nola · Zer Baldin · Noiz), urrezko proportzioan (φ = 1.618).',
    pillars: [
      ['I. ZER (5%)', 'Ondare Bizia & Oinarrizko Historia — egiaztatutako liburuak eta Foruak.'],
      ['II. ZERGATIK (30%)', 'Zauria & Urraketa Konstituzionala — Foruen deuseztapena, Gernika 1937 eta autonomia historikoa.'],
      ['III. NOLA (40%)', 'Jatorrizko Foruak & Artxibo Nagusiak — Eusko Ikaskuntza, Bizkaiko Batzar Nagusiak eta Kontzertu Ekonomikoa.'],
      ['IV. ZER BALDIN (15%)', 'Dokumentazioa & Testigantza Bizia — erregistro historikoak eta herri-oroimena.'],
      ['V. NOIZ (10%)', 'Aztertu, Egiaztatu & Jurisdikzioan Zutik Jarri Orain — Kontzientzia Auzitegiak eta Epaimahai bidezko Epaiketa.'],
    ],
    cta: 'Ireki Erregistro Historikoen Artxibo Osoa (Ingelesez)',
  },
  ca: {
    eyebrow: 'Model del Pentàgon · Geometria Sagrada',
    heading: 'Registres Històrics',
    intro: 'Els Registres Històrics s\'estructuren segons els cinc pilars del Model del Pentàgon (Què · Per què · Com · Què passaria si · Quan) en proporció àuria (φ = 1.618).',
    pillars: [
      ['I. QUÈ (5%)', 'Patrimoni Viu & Història Fonamental — les Corts Generals, els Usatges i el Consolat de Mar.'],
      ['II. PER QUÈ (30%)', 'La Ferida & Ruptura Constitucional — 1714, la Nova Planta i els límits del marc estatutari.'],
      ['III. COM (40%)', 'Cartes Primàries & Arxius Oficials — Parlament de Catalunya, Arxiu Nacional de Catalunya i fonts de dret internacional.'],
      ['IV. QUÈ PASSARIA SI (15%)', 'Registre Documental & Testimoni Viu — documentació arxivística i testimonis verificats.'],
      ['V. QUAN (10%)', 'Estudia, Verifica i Planta\'t en Jurisdicció Ara — Tribunals de Consciència i Judici per Jurat.'],
    ],
    cta: 'Obre l\'Arxiu Complet de Registres Històrics (Anglès)',
  },
  fr: {
    eyebrow: 'Modèle du Pentagone · Géométrie Sacrée',
    heading: 'Archives Historiques',
    intro: 'Les Archives Historiques sont structurées selon les cinq piliers du Modèle du Pentagone (Quoi · Pourquoi · Comment · Et si · Quand) en proportion dorée (φ = 1,618).',
    pillars: [
      ['I. QUOI (5%)', 'Patrimoine Vivant & Histoire Fondatrice — ouvrages vérifiés sur la civilisation gauloise et ses assemblées.'],
      ['II. POURQUOI (30%)', 'La Blessure & Rupture Juridictionnelle — conquête romaine, Alésia et assimilation impériale.'],
      ['III. COMMENT (40%)', 'Chartes Primaires & Archives — BnF Gallica, Bibracte et archives archéologiques nationales.'],
      ['IV. ET SI (15%)', 'Mémoire Documentaire & Témoignage Vivant — dossiers scientifiques et preuves matérielles.'],
      ['V. QUAND (10%)', 'Étudier, Vérifier & Agir en Juridiction Maintenant — Cours de Conscience et Procès par Jury.'],
    ],
    cta: 'Ouvrir les Archives Historiques Complètes (Anglais)',
  },
  oc: {
    eyebrow: 'Modèl del Pentagòn · Geometria Sacrada',
    heading: 'Archius Istorics',
    intro: 'Los Archius Istorics son organizats segon los cinc pilars del Modèl del Pentagòn (Qué · Perqué · Cossí · Qué Se · Quora) en proporcion d\'aur (φ = 1,618).',
    pillars: [
      ['I. QUÉ (5%)', 'Patrimòni Viu & Istòria Fondadora — libres verificats sul mond dels trobadors e los consolats occitans.'],
      ['II. PERQUÉ (30%)', 'La Nafradura & Ruptura — la Crosada contra los Albigeses, Besièrs e Montsegur (1244).'],
      ['III. COSSÍ (40%)', 'Cartas Primàrias & Archius — CIRDOC, Occitanica e BnF Gallica.'],
      ['IV. QUÉ SE (15%)', 'Registre Documentari & Testimòni Viu — archius audiovisuals e memòria viva.'],
      ['V. QUORA (10%)', 'Estudiar, Verificar & Se Dreçar en Jurisdiccion Ara — Corts de Consciéncia e Jutjament per Jurat.'],
    ],
    cta: 'Dobrir l\'Archiu Complèt dels Archius Istorics (Anglés)',
  },
  es: {
    eyebrow: 'Modelo del Pentágono · Geometría Sagrada',
    heading: 'Registros Históricos',
    intro: 'Los Registros Históricos se estructuran en torno a los cinco pilares del Modelo del Pentágono (Qué · Por qué · Cómo · Qué pasaría si · Cuándo) en proporción áurea (φ = 1,618).',
    pillars: [
      ['I. QUÉ (5%)', 'Patrimonio Vivo e Historia Fundacional — federaciones celtíberas, castros y tradición gallega.'],
      ['II. POR QUÉ (30%)', 'La Herida y Ruptura Jurisdiccional — guerras celtibéricas, Numancia (133 a. C.) y absorción imperial.'],
      ['III. CÓMO (40%)', 'Fuentes Primarias y Archivos — Real Academia Galega, Museo Numantino, Galiciana y PARES.'],
      ['IV. QUÉ PASARÍA SI (15%)', 'Registro Documental y Testimonio Vivo — colecciones patrimoniales y textos clásicos.'],
      ['V. CUÁNDO (10%)', 'Estudia, Verifica y Actúa en Jurisdicción Ahora — Tribunales de Conciencia y Juicio por Jurado.'],
    ],
    cta: 'Abrir el Archivo Completo de Registros Históricos (Inglés)',
  },
  gl: {
    eyebrow: 'Modelo do Pentágono · Xeometría Sagrada',
    heading: 'Rexistros Históricos',
    intro: 'Os Rexistros Históricos organízanse segundo os cinco piares do Modelo do Pentágono (Que · Por que · Como · Que pasaría se · Cando) en proporción áurea (φ = 1,618).',
    pillars: [
      ['I. QUE (5%)', 'Patrimonio Vivo e Historia Fundacional — cultura castrexa, federacións celtíberas e historia de Galicia.'],
      ['II. POR QUE (30%)', 'A Ferida e Ruptura Xurisdicional — Numancia (133 a. C.) e sometemento imperial.'],
      ['III. COMO (40%)', 'Fontes Primarias e Arquivos — Real Academia Galega, Galiciana, Museo Numantino e PARES.'],
      ['IV. QUE PASARÍA SE (15%)', 'Rexistro Documental e Testemuño Vivo — coleccións dixitais e fontes clásicas.'],
      ['V. CANDO (10%)', 'Estuda, Verifica e Actúa en Xurisdición Agora — Tribunais de Conciencia e Xuízo por Xurado.'],
    ],
    cta: 'Abrir o Arquivo Completo de Rexistros Históricos (Inglés)',
  },
  it: {
    eyebrow: 'Modello del Pentagono · Geometria Sacra',
    heading: 'Archivi Storici',
    intro: 'Gli Archivi Storici sono organizzati secondo i cinque pilastri del Modello del Pentagono (Cosa · Perché · Come · E se · Quando) in proporzione aurea (φ = 1,618).',
    pillars: [
      ['I. COSA (5%)', 'Patrimonio Vivo e Storia Fondativa — i Leponti, la cultura di Golasecca e la più antica epigrafia celtica.'],
      ['II. PERCHÉ (30%)', 'La Ferita e Rottura Giurisdizionale — la conquista romana della Gallia Cisalpina e delle Alpi.'],
      ['III. COME (40%)', 'Fonti Primarie e Archivi — Lexicon Leponticum (Università di Vienna), Lombardia Beni Culturali e Dizionario Storico della Svizzera.'],
      ['IV. E SE (15%)', 'Registro Documentario e Testimonianza Viva — mappe epigrafiche e collezioni archeologiche.'],
      ['V. QUANDO (10%)', 'Studia, Verifica e Agisci in Giurisdizione Ora — Corti di Coscienza e Processo con Giuria.'],
    ],
    cta: 'Apri l\'Archivio Completo degli Archivi Storici (Inglese)',
  },
  tr: {
    eyebrow: 'Beşgen Modeli · Kutsal Geometri',
    heading: 'Tarihi Kayıtlar',
    intro: 'Tarihi Kayıtlar, altın oran (φ = 1,618) ilkeleriyle Beşgen Modelinin beş sütunu (Ne · Neden · Nasıl · Ya Olursa · Ne Zaman) üzerine kurulmuştur.',
    pillars: [
      ['I. NE (5%)', 'Yaşayan Miras ve Kurucu Tarih — Galatya boyları, Drynemeton meclisi ve Anadolu Kelt tarihi.'],
      ['II. NEDEN (30%)', 'Kırılma ve Egemenlik Kaybı — MÖ 189 Roma seferi ve MÖ 25 eyalet ilhakı.'],
      ['III. NASIL (40%)', 'Birincil Kaynaklar ve Arşivler — Strabon (Perseus), Anadolu Medeniyetleri Müzesi ve BIAA Dijital Arşivi.'],
      ['IV. YA OLURSA (15%)', 'Belgesel Kayıt ve Yaşayan Kanıt — epigrafik arşivler ve arkeolojik kayıtlar.'],
      ['V. NE ZAMAN (10%)', 'İncele, Doğrula ve Şimdi Hukuki Duruş Al — Vicdan Mahkemeleri ve Jüri Yargılaması.'],
    ],
    cta: 'Tam Tarihi Kayıtlar Arşivini Aç (İngilizce)',
  },
  ar: {
    eyebrow: 'نموذج الخماسي · الهندسة المقدسة',
    heading: 'السجلات التاريخية',
    intro: 'تُنظَّم السجلات التاريخية وفق الركائز الخمس لنموذج الخماسي (ماذا · لماذا · كيف · ماذا لو · متى) بالتناسب الذهبي (φ = 1.618).',
    pillars: [
      ['١. ماذا (5%)', 'التراث الحي والتاريخ التأسيسي — الكتب الموثّقة وتاريخ الشعوب الأصلية والعشائر.'],
      ['٢. لماذا (30%)', 'الجرح والانتهاك الدستوري — وثائق الانتداب والتقسيم والاحتيال الاستعماري.'],
      ['٣. كيف (40%)', 'المواثيق الأولية والأرشيفات — روابط موثّقة إلى الأرشيفات القانونية والوثائق الأصلية.'],
      ['٤. ماذا لو (15%)', 'السجل الوثائقي والشهادة الحية — أفلام وثائقية ومحاضرات وشهادات مسجّلة.'],
      ['٥. متى (10%)', 'ادرس وتحقّق وقف في الولاية القانونية الآن — محاكم الضمير والمحاكمة بهيئة محلفين.'],
    ],
    cta: 'افتح الأرشيف الكامل للسجلات التاريخية (بالإنجليزية)',
  },
  he: {
    eyebrow: 'מודל המחומש · גאומטריה מקודשת',
    heading: 'רשומות היסטוריות',
    intro: 'הרשומות ההיסטוריות ערוכות לפי חמשת עמודי מודל המחומש (מה · למה · איך · מה אם · מתי) ביחס הזהב (φ = 1.618).',
    pillars: [
      ['א׳. מה (5%)', 'מורשת חיה והיסטוריה מכוננת — ספרים מאומתים, מסורות ילידיות וכתבי יסוד.'],
      ['ב׳. למה (30%)', 'הפצע וההפרה החוקתית — מסמכי המנדט, החלוקה וההונאה הקולוניאלית.'],
      ['ג׳. איך (40%)', 'אמנות ראשוניות וארכיונים — קישורים מאומתים לארכיונים משפטיים ומסמכי מקור.'],
      ['ד׳. מה אם (15%)', 'תיעוד ועדות חיה — סרטים תיעודיים, הרצאות ועדויות מוקלטות.'],
      ['ה׳. מתי (10%)', 'למד, אמת ועמוד בסמכות המשפטית עכשיו — בתי משפט למצפון ומשפט מושבעים.'],
    ],
    cta: 'פתח את הארכיון המלא של הרשומות ההיסטוריות (באנגלית)',
  },
  pa: {
    eyebrow: 'ਪੈਂਟਾਗਨ ਮਾਡਲ · ਪਵਿੱਤਰ ਜਿਓਮੈਟਰੀ',
    heading: 'ਇਤਿਹਾਸਕ ਰਿਕਾਰਡ',
    intro: 'ਇਤਿਹਾਸਕ ਰਿਕਾਰਡ ਸੁਨਹਿਰੀ ਅਨੁਪਾਤ (φ = 1.618) ਅਨੁਸਾਰ ਪੈਂਟਾਗਨ ਮਾਡਲ ਦੇ ਪੰਜ ਥੰਮ੍ਹਾਂ (ਕੀ · ਕਿਉਂ · ਕਿਵੇਂ · ਜੇਕਰ · ਕਦੋਂ) ਉੱਤੇ ਆਧਾਰਿਤ ਹਨ।',
    pillars: [
      ['੧. ਕੀ (5%)', 'ਜੀਵਤ ਵਿਰਾਸਤ ਅਤੇ ਬੁਨਿਆਦੀ ਇਤਿਹਾਸ — ਖ਼ੁਦਮੁਖ਼ਤਿਆਰ ਪੰਜਾਬ, ਮਿਸਲਾਂ, ਅਤੇ ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ ਦਾ ਰਾਜ।'],
      ['੨. ਕਿਉਂ (30%)', 'ਜ਼ਖ਼ਮ ਅਤੇ ਸੰਵਿਧਾਨਕ ਉਲੰਘਣਾ — 1947 ਦੀ ਵੰਡ, 1984 ਅਤੇ ਦਸਤਾਵੇਜ਼ੀ ਰਾਜਕੀ ਜ਼ੁਲਮ।'],
      ['੩. ਕਿਵੇਂ (40%)', 'ਮੁੱਢਲੇ ਚਾਰਟਰ ਅਤੇ ਪੁਰਾਲੇਖ — ਪ੍ਰਮਾਣਿਤ ਕਾਨੂੰਨੀ, ਇਤਿਹਾਸਕ ਅਤੇ ਮਨੁੱਖੀ ਅਧਿਕਾਰ ਆਰਕਾਈਵ।'],
      ['੪. ਜੇਕਰ (15%)', 'ਦਸਤਾਵੇਜ਼ੀ ਰਿਕਾਰਡ ਅਤੇ ਜੀਵਤ ਗਵਾਹੀ — ਡਾਕੂਮੈਂਟਰੀਆਂ, ਭਾਸ਼ਣ ਅਤੇ ਜਸਵੰਤ ਸਿੰਘ ਖਾਲੜਾ ਦੀ ਗਵਾਹੀ।'],
      ['੫. ਕਦੋਂ (10%)', 'ਪੜ੍ਹੋ, ਪਰਖੋ ਅਤੇ ਹੁਣੇ ਅਧਿਕਾਰ ਖੇਤਰ ਵਿੱਚ ਖੜ੍ਹੇ ਹੋਵੋ — ਪੰਜ ਪਿਆਰੇ, ਸਰਬੱਤ ਖ਼ਾਲਸਾ ਅਤੇ ਜਿਊਰੀ ਦੁਆਰਾ ਮੁਕੱਦਮਾ।'],
    ],
    cta: 'ਪੂਰਾ ਇਤਿਹਾਸਕ ਰਿਕਾਰਡ ਆਰਕਾਈਵ ਖੋਲ੍ਹੋ (ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)',
  },
};
