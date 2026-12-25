// Shared subdomain mobile-polish transform.
//
// Reproduces the approved 032056b rollout of the juris.earth mobile-first navigation and
// ivory, parchment and gold visual polish on the 24 JURIS subdomain sites (nations/* and
// subdomains/*): 56 px ivory mobile top bar with muted gold hairline, zero-JavaScript
// slide-over drawer with the page navigation and the collapsible 18-region Juris Regions
// accordion, language switcher in the top bar, and the compact 36 px desktop
// Peoples & Regions ribbon inside the header. Also keeps text-transform: uppercase out of
// the subdomain stylesheets and keeps nested pillar pages on root-relative /assets/ paths.
//
// Generator scripts call installPolishGuard() once, before writing any file. Every HTML
// or CSS file a generator writes (or copies) under nations/*/site or subdomains/*/site is
// passed through the polish transform, so a rebuild emits the live polished markup.
//
// Preservation: when the polished result differs from the file already on disk only in
// content that was edited after the generator was last updated (stale templates), the
// existing live file is kept (re-polished if needed) instead of being overwritten, and a
// notice is printed. Set JURIS_GENERATOR_OVERWRITE=1 to force the generator output.

import fs from 'node:fs';
import path from 'node:path';

const BANNER = "<a class=\"peoples-banner\" href=\"https://juris.earth/juris-regions/\" aria-label=\"Peoples and regions fighting for self-determination: view the Juris Regions\"><span class=\"peoples-banner-label\"><span>Peoples &amp; Regions <span aria-hidden=\"true\">&middot;</span> Self-Determination</span></span><span class=\"peoples-banner-viewport\"><span class=\"peoples-banner-track\"><span class=\"peoples-banner-list\"><span class=\"peoples-banner-item is-juris-region\">Alba (Scotland)</span><span class=\"peoples-banner-item is-juris-region\">England</span><span class=\"peoples-banner-item is-juris-region\">Éire (Ireland)</span><span class=\"peoples-banner-item is-juris-region\">Cymru (Wales)</span><span class=\"peoples-banner-item is-juris-region\">Kernow (Cornwall)</span><span class=\"peoples-banner-item is-juris-region\">Mannin (Isle of Man)</span><span class=\"peoples-banner-item is-juris-region\">Breizh (Brittany)</span><span class=\"peoples-banner-item is-juris-region\">Euskal Herria (Basque Country)</span><span class=\"peoples-banner-item is-juris-region\">Catalunya (Catalonia)</span><span class=\"peoples-banner-item is-juris-region\">Pictland</span><span class=\"peoples-banner-item is-juris-region\">Gaul</span><span class=\"peoples-banner-item is-juris-region\">Occitania</span><span class=\"peoples-banner-item is-juris-region\">Celtiberia</span><span class=\"peoples-banner-item is-juris-region\">Lepontii</span><span class=\"peoples-banner-item is-juris-region\">Galatia</span><span class=\"peoples-banner-item is-juris-region\">Holy Land</span><span class=\"peoples-banner-item is-juris-region\">Panjab</span><span class=\"peoples-banner-item is-juris-region\">Texas</span><span class=\"peoples-banner-item\">Corsicans (Corsica)</span><span class=\"peoples-banner-item\">Sardinians (Sardinia)</span><span class=\"peoples-banner-item\">Sicilians (Sicily)</span><span class=\"peoples-banner-item\">Venetians (Veneto)</span><span class=\"peoples-banner-item\">South Tyroleans (Südtirol)</span><span class=\"peoples-banner-item\">Flemish (Flanders)</span><span class=\"peoples-banner-item\">Frisians (Frisia / Fryslân)</span><span class=\"peoples-banner-item\">Faroese (Faroe Islands)</span><span class=\"peoples-banner-item\">Sámi (Sápmi)</span><span class=\"peoples-banner-item\">Crimean Tatars (Qırımtatarlar)</span><span class=\"peoples-banner-item\">Gagauz (Gagauzia)</span><span class=\"peoples-banner-item\">Carpatho-Rusyns (Subcarpathian Rus&#39;)</span><span class=\"peoples-banner-item\">Silesians (Ślōnzoki)</span><span class=\"peoples-banner-item\">Sorbs (Lusatia) &amp; Kashubians (Pomerania)</span><span class=\"peoples-banner-item\">Haudenosaunee (Iroquois Confederacy — Six Nations)</span><span class=\"peoples-banner-item\">Cherokee Nation (Tsalagi)</span><span class=\"peoples-banner-item\">Muscogee (Creek), Choctaw &amp; Chickasaw Nations</span><span class=\"peoples-banner-item\">Seminole Nation</span><span class=\"peoples-banner-item\">Lakota, Dakota &amp; Nakota (Oceti Sakowin / Sioux Nation)</span><span class=\"peoples-banner-item\">Cheyenne &amp; Arapaho Nations</span><span class=\"peoples-banner-item\">Comanche Nation (Nʉmʉnʉʉ)</span><span class=\"peoples-banner-item\">Apache Nations (Chiricahua, Mescalero, Lipan, Western, Jicarilla)</span><span class=\"peoples-banner-item\">Navajo Nation (Diné)</span><span class=\"peoples-banner-item\">Hopi &amp; Pueblo Peoples (incl. Ysleta del Sur / Tigua)</span><span class=\"peoples-banner-item\">Caddo Nation (Hasinai / Táyshaʼ)</span><span class=\"peoples-banner-item\">Shawnee &amp; Tecumseh&#39;s Pan-Indigenous Confederacy</span><span class=\"peoples-banner-item\">Nez Perce (Nimiipuu)</span><span class=\"peoples-banner-item\">Modoc Nation</span><span class=\"peoples-banner-item\">Blackfoot Confederacy (Niitsitapi)</span><span class=\"peoples-banner-item\">Cree (Nēhiyawak) &amp; Anishinaabe (Ojibwe)</span><span class=\"peoples-banner-item\">Mi&#39;kmaq (Mi&#39;kma&#39;ki)</span><span class=\"peoples-banner-item\">Wet&#39;suwet&#39;en Nation</span><span class=\"peoples-banner-item\">Nisga&#39;a &amp; Haida Nations</span><span class=\"peoples-banner-item\">Inuit (Nunavut, Inuit Nunangat &amp; Kalaallit of Greenland)</span><span class=\"peoples-banner-item\">Métis Nation</span><span class=\"peoples-banner-item\">Québécois</span><span class=\"peoples-banner-item\">Acadians (Acadie)</span><span class=\"peoples-banner-item\">Alaska Native Nations (Iñupiat, Yup&#39;ik, Tlingit, Haida, Athabascan, Aleut)</span><span class=\"peoples-banner-item\">Cascadia &amp; Second Vermont Republic Movements</span><span class=\"peoples-banner-item\">Alberta &amp; Western Canada Independence Movements</span><span class=\"peoples-banner-item\">Maya Peoples (Chiapas / EZLN Zapatistas &amp; Guatemala)</span><span class=\"peoples-banner-item\">Yaqui (Yoeme)</span><span class=\"peoples-banner-item\">Purépecha (Cherán Autonomous Municipality)</span><span class=\"peoples-banner-item\">Zapotec &amp; Mixtec Peoples (Oaxaca Usos y Costumbres)</span><span class=\"peoples-banner-item\">Guna (Guna Yala)</span><span class=\"peoples-banner-item\">Miskito &amp; Sumo/Mayangna (Mosquitia)</span><span class=\"peoples-banner-item\">Garifuna</span><span class=\"peoples-banner-item\">Puerto Ricans (Boricua) &amp; Taíno Revival</span><span class=\"peoples-banner-item\">Mapuche (Wallmapu)</span><span class=\"peoples-banner-item\">Quechua &amp; Aymara Nations (Tawantinsuyu Lineage)</span><span class=\"peoples-banner-item\">Shuar &amp; Achuar Nations</span><span class=\"peoples-banner-item\">Waorani Nation</span><span class=\"peoples-banner-item\">Yanomami</span><span class=\"peoples-banner-item\">Kayapó (Mẽbêngôkre)</span><span class=\"peoples-banner-item\">Guaraní (incl. Guaraní-Kaiowá)</span><span class=\"peoples-banner-item\">Wayuu &amp; Emberá Peoples</span><span class=\"peoples-banner-item\">Maroon Communities (Jamaica; Ndyuka &amp; Saramaka of Suriname)</span><span class=\"peoples-banner-item\">Nasa (Páez) &amp; CRIC (Cauca Indigenous Council)</span><span class=\"peoples-banner-item\">Rapa Nui (Easter Island)</span><span class=\"peoples-banner-item\">Kurds (Kurdistan — Bakur, Bashur, Rojhelat, Rojava)</span><span class=\"peoples-banner-item\">Amazigh / Berbers — Kabyle (Kabylia)</span><span class=\"peoples-banner-item\">Amazigh — Rifians (Rif)</span><span class=\"peoples-banner-item\">Tuareg (Kel Tamasheq — Azawad &amp; Sahara)</span><span class=\"peoples-banner-item\">Sahrawi People (Western Sahara)</span><span class=\"peoples-banner-item\">Assyrians / Syriacs / Chaldeans (Beth Nahrain)</span><span class=\"peoples-banner-item\">Yazidis (Êzidî)</span><span class=\"peoples-banner-item\">Iranian Baloch (Western Balochistan / Sistan-Baluchestan)</span><span class=\"peoples-banner-item\">Ahwazi Arabs (Khuzestan / Arabistan)</span><span class=\"peoples-banner-item\">South Azerbaijanis (Iranian Azeris)</span><span class=\"peoples-banner-item\">South Yemenis (Southern Movement / Al-Hirak)</span><span class=\"peoples-banner-item\">Druze (Jabal al-Druze) &amp; Maronite Mount Lebanon Autonomy</span><span class=\"peoples-banner-item\">Igbo &amp; Eastern Peoples (Biafra)</span><span class=\"peoples-banner-item\">Southern Cameroonians (Ambazonia)</span><span class=\"peoples-banner-item\">Somalilanders (Isaaq &amp; Allied Clans)</span><span class=\"peoples-banner-item\">Oromo (Oromia)</span><span class=\"peoples-banner-item\">Tigrayans (Tigray)</span><span class=\"peoples-banner-item\">Ogaden Somalis (Somali Region)</span><span class=\"peoples-banner-item\">Cabindans (Cabinda / Bakongo)</span><span class=\"peoples-banner-item\">Diola / Jola (Casamance)</span><span class=\"peoples-banner-item\">Lozi (Barotseland)</span><span class=\"peoples-banner-item\">Zulu (KwaZulu) &amp; Xhosa Nations</span><span class=\"peoples-banner-item\">San (Bushmen) &amp; Khoekhoe Peoples</span><span class=\"peoples-banner-item\">Herero &amp; Nama Peoples</span><span class=\"peoples-banner-item\">Maasai</span><span class=\"peoples-banner-item\">Ogoni People (MOSOP)</span><span class=\"peoples-banner-item\">Yoruba Self-Determination Movement (Ilana Omo Oodua)</span><span class=\"peoples-banner-item\">Katangese (Katanga / Shaba)</span><span class=\"peoples-banner-item\">South Sudanese Peoples (Dinka, Nuer, Shilluk &amp; 60+ Tribes)</span><span class=\"peoples-banner-item\">Eritreans (9 Recognised Nationalities)</span><span class=\"peoples-banner-item\">Western Togoland (Ewe &amp; Volta Peoples)</span><span class=\"peoples-banner-item\">Caprivi / Zambezi (Lozi-speaking Mafwe &amp; Subiya)</span><span class=\"peoples-banner-item\">Chagossians (Ilois)</span><span class=\"peoples-banner-item\">Zanzibaris (Unguja &amp; Pemba)</span><span class=\"peoples-banner-item\">Anjouan &amp; Mohéli (Comoros)</span><span class=\"peoples-banner-item\">Bakassi Peninsula Peoples (Efik / Oron)</span><span class=\"peoples-banner-item\">Kashmiris</span><span class=\"peoples-banner-item\">Baloch (Balochistan)</span><span class=\"peoples-banner-item\">Pashtuns (Pashtunistan / Durand Line)</span><span class=\"peoples-banner-item\">Sindhis (Sindhudesh)</span><span class=\"peoples-banner-item\">Nagas (Nagalim)</span><span class=\"peoples-banner-item\">Meitei &amp; Kuki-Zo Peoples (Manipur)</span><span class=\"peoples-banner-item\">Assamese (Ahom Lineage / Assam)</span><span class=\"peoples-banner-item\">Bodo, Mizo &amp; Tripuri Peoples</span><span class=\"peoples-banner-item\">Chakma &amp; Jumma Peoples (Chittagong Hill Tracts)</span><span class=\"peoples-banner-item\">Gorkhas (Gorkhaland)</span><span class=\"peoples-banner-item\">Eelam Tamils (Tamil Eelam)</span><span class=\"peoples-banner-item\">Tibetans (Tibet / Bö)</span><span class=\"peoples-banner-item\">Uyghurs (East Turkestan / Xinjiang)</span><span class=\"peoples-banner-item\">Southern Mongols (Inner Mongolia)</span><span class=\"peoples-banner-item\">Hazaras (Hazarajat)</span><span class=\"peoples-banner-item\">Pamiris (Badakhshan)</span><span class=\"peoples-banner-item\">Karakalpaks (Karakalpakstan)</span><span class=\"peoples-banner-item\">Chechens (Chechen Republic of Ichkeria)</span><span class=\"peoples-banner-item\">Circassians (Adyghe)</span><span class=\"peoples-banner-item\">Ingush &amp; Dagestani Peoples (Avars, Lezgins, Kumyks, Dargins)</span><span class=\"peoples-banner-item\">Abkhaz (Abkhazia)</span><span class=\"peoples-banner-item\">Ossetians (South Ossetia / Alania)</span><span class=\"peoples-banner-item\">Armenians of Artsakh (Nagorno-Karabakh)</span><span class=\"peoples-banner-item\">Tatars (Tatarstan) &amp; Bashkirs (Bashkortostan)</span><span class=\"peoples-banner-item\">Sakha (Yakutia)</span><span class=\"peoples-banner-item\">Buryats, Tuvans &amp; Kalmyks</span><span class=\"peoples-banner-item\">Nenets, Khanty, Mansi &amp; Siberian Indigenous Peoples (RAIPON / Aborigen-Forum)</span><span class=\"peoples-banner-item\">Siraiki &amp; Gilgit-Baltistan Peoples</span><span class=\"peoples-banner-item\">Karen (Kawthoolei)</span><span class=\"peoples-banner-item\">Kachin (Jinghpaw &amp; Allied Tribes)</span><span class=\"peoples-banner-item\">Shan (Tai)</span><span class=\"peoples-banner-item\">Karenni (Kayah), Chin &amp; Mon Peoples</span><span class=\"peoples-banner-item\">Arakanese / Rakhine (Arakan)</span><span class=\"peoples-banner-item\">Rohingya</span><span class=\"peoples-banner-item\">West Papuans (Melanesian Tribes of Papua)</span><span class=\"peoples-banner-item\">Acehnese (Aceh)</span><span class=\"peoples-banner-item\">South Moluccans (Republik Maluku Selatan — RMS)</span><span class=\"peoples-banner-item\">Dayak Peoples</span><span class=\"peoples-banner-item\">East Timorese (Timor-Leste)</span><span class=\"peoples-banner-item\">Bangsamoro / Moro Peoples (13 Islamised Ethnolinguistic Groups)</span><span class=\"peoples-banner-item\">Igorot (Cordillera Peoples) &amp; Lumad (Mindanao Non-Moro Indigenous)</span><span class=\"peoples-banner-item\">Patani Malays</span><span class=\"peoples-banner-item\">Hmong (ChaoFa Resistance)</span><span class=\"peoples-banner-item\">Montagnards (Degar Peoples)</span><span class=\"peoples-banner-item\">Khmer Krom &amp; Cham Peoples</span><span class=\"peoples-banner-item\">Ainu</span><span class=\"peoples-banner-item\">Ryukyuans (Okinawa / Uchinānchu)</span><span class=\"peoples-banner-item\">Taiwan Indigenous Peoples</span><span class=\"peoples-banner-item\">Hong Kong Self-Determination &amp; Localist Movement</span><span class=\"peoples-banner-item\">Wa &amp; Kokang Peoples (Northern Shan Borderlands)</span><span class=\"peoples-banner-item\">Māori (Aotearoa — Iwi &amp; Hapū)</span><span class=\"peoples-banner-item\">Aboriginal &amp; Torres Strait Islander Peoples (250+ Language Nations)</span><span class=\"peoples-banner-item\">Kanaka Maoli (Native Hawaiians — Kingdom of Hawaiʻi)</span><span class=\"peoples-banner-item\">Kanak People (Kanaky / New Caledonia)</span><span class=\"peoples-banner-item\">Bougainvilleans (Autonomous Region of Bougainville)</span><span class=\"peoples-banner-item\">Chuukese (Chuuk State)</span><span class=\"peoples-banner-item\">Māʻohi People (French Polynesia / Tahiti Nui)</span><span class=\"peoples-banner-item\">CHamoru / Chamorro (Guåhan / Guam)</span><span class=\"peoples-banner-item\">Rotumans (Rotuma)</span><span class=\"peoples-banner-item\">Banabans (Ocean Island / Rabi)</span><span class=\"peoples-banner-item\">Palauans, Marshallese &amp; Federated States of Micronesia (Compact Nations)</span></span><span class=\"peoples-banner-list\" aria-hidden=\"true\"><span class=\"peoples-banner-item is-juris-region\">Alba (Scotland)</span><span class=\"peoples-banner-item is-juris-region\">England</span><span class=\"peoples-banner-item is-juris-region\">Éire (Ireland)</span><span class=\"peoples-banner-item is-juris-region\">Cymru (Wales)</span><span class=\"peoples-banner-item is-juris-region\">Kernow (Cornwall)</span><span class=\"peoples-banner-item is-juris-region\">Mannin (Isle of Man)</span><span class=\"peoples-banner-item is-juris-region\">Breizh (Brittany)</span><span class=\"peoples-banner-item is-juris-region\">Euskal Herria (Basque Country)</span><span class=\"peoples-banner-item is-juris-region\">Catalunya (Catalonia)</span><span class=\"peoples-banner-item is-juris-region\">Pictland</span><span class=\"peoples-banner-item is-juris-region\">Gaul</span><span class=\"peoples-banner-item is-juris-region\">Occitania</span><span class=\"peoples-banner-item is-juris-region\">Celtiberia</span><span class=\"peoples-banner-item is-juris-region\">Lepontii</span><span class=\"peoples-banner-item is-juris-region\">Galatia</span><span class=\"peoples-banner-item is-juris-region\">Holy Land</span><span class=\"peoples-banner-item is-juris-region\">Panjab</span><span class=\"peoples-banner-item is-juris-region\">Texas</span><span class=\"peoples-banner-item\">Corsicans (Corsica)</span><span class=\"peoples-banner-item\">Sardinians (Sardinia)</span><span class=\"peoples-banner-item\">Sicilians (Sicily)</span><span class=\"peoples-banner-item\">Venetians (Veneto)</span><span class=\"peoples-banner-item\">South Tyroleans (Südtirol)</span><span class=\"peoples-banner-item\">Flemish (Flanders)</span><span class=\"peoples-banner-item\">Frisians (Frisia / Fryslân)</span><span class=\"peoples-banner-item\">Faroese (Faroe Islands)</span><span class=\"peoples-banner-item\">Sámi (Sápmi)</span><span class=\"peoples-banner-item\">Crimean Tatars (Qırımtatarlar)</span><span class=\"peoples-banner-item\">Gagauz (Gagauzia)</span><span class=\"peoples-banner-item\">Carpatho-Rusyns (Subcarpathian Rus&#39;)</span><span class=\"peoples-banner-item\">Silesians (Ślōnzoki)</span><span class=\"peoples-banner-item\">Sorbs (Lusatia) &amp; Kashubians (Pomerania)</span><span class=\"peoples-banner-item\">Haudenosaunee (Iroquois Confederacy — Six Nations)</span><span class=\"peoples-banner-item\">Cherokee Nation (Tsalagi)</span><span class=\"peoples-banner-item\">Muscogee (Creek), Choctaw &amp; Chickasaw Nations</span><span class=\"peoples-banner-item\">Seminole Nation</span><span class=\"peoples-banner-item\">Lakota, Dakota &amp; Nakota (Oceti Sakowin / Sioux Nation)</span><span class=\"peoples-banner-item\">Cheyenne &amp; Arapaho Nations</span><span class=\"peoples-banner-item\">Comanche Nation (Nʉmʉnʉʉ)</span><span class=\"peoples-banner-item\">Apache Nations (Chiricahua, Mescalero, Lipan, Western, Jicarilla)</span><span class=\"peoples-banner-item\">Navajo Nation (Diné)</span><span class=\"peoples-banner-item\">Hopi &amp; Pueblo Peoples (incl. Ysleta del Sur / Tigua)</span><span class=\"peoples-banner-item\">Caddo Nation (Hasinai / Táyshaʼ)</span><span class=\"peoples-banner-item\">Shawnee &amp; Tecumseh&#39;s Pan-Indigenous Confederacy</span><span class=\"peoples-banner-item\">Nez Perce (Nimiipuu)</span><span class=\"peoples-banner-item\">Modoc Nation</span><span class=\"peoples-banner-item\">Blackfoot Confederacy (Niitsitapi)</span><span class=\"peoples-banner-item\">Cree (Nēhiyawak) &amp; Anishinaabe (Ojibwe)</span><span class=\"peoples-banner-item\">Mi&#39;kmaq (Mi&#39;kma&#39;ki)</span><span class=\"peoples-banner-item\">Wet&#39;suwet&#39;en Nation</span><span class=\"peoples-banner-item\">Nisga&#39;a &amp; Haida Nations</span><span class=\"peoples-banner-item\">Inuit (Nunavut, Inuit Nunangat &amp; Kalaallit of Greenland)</span><span class=\"peoples-banner-item\">Métis Nation</span><span class=\"peoples-banner-item\">Québécois</span><span class=\"peoples-banner-item\">Acadians (Acadie)</span><span class=\"peoples-banner-item\">Alaska Native Nations (Iñupiat, Yup&#39;ik, Tlingit, Haida, Athabascan, Aleut)</span><span class=\"peoples-banner-item\">Cascadia &amp; Second Vermont Republic Movements</span><span class=\"peoples-banner-item\">Alberta &amp; Western Canada Independence Movements</span><span class=\"peoples-banner-item\">Maya Peoples (Chiapas / EZLN Zapatistas &amp; Guatemala)</span><span class=\"peoples-banner-item\">Yaqui (Yoeme)</span><span class=\"peoples-banner-item\">Purépecha (Cherán Autonomous Municipality)</span><span class=\"peoples-banner-item\">Zapotec &amp; Mixtec Peoples (Oaxaca Usos y Costumbres)</span><span class=\"peoples-banner-item\">Guna (Guna Yala)</span><span class=\"peoples-banner-item\">Miskito &amp; Sumo/Mayangna (Mosquitia)</span><span class=\"peoples-banner-item\">Garifuna</span><span class=\"peoples-banner-item\">Puerto Ricans (Boricua) &amp; Taíno Revival</span><span class=\"peoples-banner-item\">Mapuche (Wallmapu)</span><span class=\"peoples-banner-item\">Quechua &amp; Aymara Nations (Tawantinsuyu Lineage)</span><span class=\"peoples-banner-item\">Shuar &amp; Achuar Nations</span><span class=\"peoples-banner-item\">Waorani Nation</span><span class=\"peoples-banner-item\">Yanomami</span><span class=\"peoples-banner-item\">Kayapó (Mẽbêngôkre)</span><span class=\"peoples-banner-item\">Guaraní (incl. Guaraní-Kaiowá)</span><span class=\"peoples-banner-item\">Wayuu &amp; Emberá Peoples</span><span class=\"peoples-banner-item\">Maroon Communities (Jamaica; Ndyuka &amp; Saramaka of Suriname)</span><span class=\"peoples-banner-item\">Nasa (Páez) &amp; CRIC (Cauca Indigenous Council)</span><span class=\"peoples-banner-item\">Rapa Nui (Easter Island)</span><span class=\"peoples-banner-item\">Kurds (Kurdistan — Bakur, Bashur, Rojhelat, Rojava)</span><span class=\"peoples-banner-item\">Amazigh / Berbers — Kabyle (Kabylia)</span><span class=\"peoples-banner-item\">Amazigh — Rifians (Rif)</span><span class=\"peoples-banner-item\">Tuareg (Kel Tamasheq — Azawad &amp; Sahara)</span><span class=\"peoples-banner-item\">Sahrawi People (Western Sahara)</span><span class=\"peoples-banner-item\">Assyrians / Syriacs / Chaldeans (Beth Nahrain)</span><span class=\"peoples-banner-item\">Yazidis (Êzidî)</span><span class=\"peoples-banner-item\">Iranian Baloch (Western Balochistan / Sistan-Baluchestan)</span><span class=\"peoples-banner-item\">Ahwazi Arabs (Khuzestan / Arabistan)</span><span class=\"peoples-banner-item\">South Azerbaijanis (Iranian Azeris)</span><span class=\"peoples-banner-item\">South Yemenis (Southern Movement / Al-Hirak)</span><span class=\"peoples-banner-item\">Druze (Jabal al-Druze) &amp; Maronite Mount Lebanon Autonomy</span><span class=\"peoples-banner-item\">Igbo &amp; Eastern Peoples (Biafra)</span><span class=\"peoples-banner-item\">Southern Cameroonians (Ambazonia)</span><span class=\"peoples-banner-item\">Somalilanders (Isaaq &amp; Allied Clans)</span><span class=\"peoples-banner-item\">Oromo (Oromia)</span><span class=\"peoples-banner-item\">Tigrayans (Tigray)</span><span class=\"peoples-banner-item\">Ogaden Somalis (Somali Region)</span><span class=\"peoples-banner-item\">Cabindans (Cabinda / Bakongo)</span><span class=\"peoples-banner-item\">Diola / Jola (Casamance)</span><span class=\"peoples-banner-item\">Lozi (Barotseland)</span><span class=\"peoples-banner-item\">Zulu (KwaZulu) &amp; Xhosa Nations</span><span class=\"peoples-banner-item\">San (Bushmen) &amp; Khoekhoe Peoples</span><span class=\"peoples-banner-item\">Herero &amp; Nama Peoples</span><span class=\"peoples-banner-item\">Maasai</span><span class=\"peoples-banner-item\">Ogoni People (MOSOP)</span><span class=\"peoples-banner-item\">Yoruba Self-Determination Movement (Ilana Omo Oodua)</span><span class=\"peoples-banner-item\">Katangese (Katanga / Shaba)</span><span class=\"peoples-banner-item\">South Sudanese Peoples (Dinka, Nuer, Shilluk &amp; 60+ Tribes)</span><span class=\"peoples-banner-item\">Eritreans (9 Recognised Nationalities)</span><span class=\"peoples-banner-item\">Western Togoland (Ewe &amp; Volta Peoples)</span><span class=\"peoples-banner-item\">Caprivi / Zambezi (Lozi-speaking Mafwe &amp; Subiya)</span><span class=\"peoples-banner-item\">Chagossians (Ilois)</span><span class=\"peoples-banner-item\">Zanzibaris (Unguja &amp; Pemba)</span><span class=\"peoples-banner-item\">Anjouan &amp; Mohéli (Comoros)</span><span class=\"peoples-banner-item\">Bakassi Peninsula Peoples (Efik / Oron)</span><span class=\"peoples-banner-item\">Kashmiris</span><span class=\"peoples-banner-item\">Baloch (Balochistan)</span><span class=\"peoples-banner-item\">Pashtuns (Pashtunistan / Durand Line)</span><span class=\"peoples-banner-item\">Sindhis (Sindhudesh)</span><span class=\"peoples-banner-item\">Nagas (Nagalim)</span><span class=\"peoples-banner-item\">Meitei &amp; Kuki-Zo Peoples (Manipur)</span><span class=\"peoples-banner-item\">Assamese (Ahom Lineage / Assam)</span><span class=\"peoples-banner-item\">Bodo, Mizo &amp; Tripuri Peoples</span><span class=\"peoples-banner-item\">Chakma &amp; Jumma Peoples (Chittagong Hill Tracts)</span><span class=\"peoples-banner-item\">Gorkhas (Gorkhaland)</span><span class=\"peoples-banner-item\">Eelam Tamils (Tamil Eelam)</span><span class=\"peoples-banner-item\">Tibetans (Tibet / Bö)</span><span class=\"peoples-banner-item\">Uyghurs (East Turkestan / Xinjiang)</span><span class=\"peoples-banner-item\">Southern Mongols (Inner Mongolia)</span><span class=\"peoples-banner-item\">Hazaras (Hazarajat)</span><span class=\"peoples-banner-item\">Pamiris (Badakhshan)</span><span class=\"peoples-banner-item\">Karakalpaks (Karakalpakstan)</span><span class=\"peoples-banner-item\">Chechens (Chechen Republic of Ichkeria)</span><span class=\"peoples-banner-item\">Circassians (Adyghe)</span><span class=\"peoples-banner-item\">Ingush &amp; Dagestani Peoples (Avars, Lezgins, Kumyks, Dargins)</span><span class=\"peoples-banner-item\">Abkhaz (Abkhazia)</span><span class=\"peoples-banner-item\">Ossetians (South Ossetia / Alania)</span><span class=\"peoples-banner-item\">Armenians of Artsakh (Nagorno-Karabakh)</span><span class=\"peoples-banner-item\">Tatars (Tatarstan) &amp; Bashkirs (Bashkortostan)</span><span class=\"peoples-banner-item\">Sakha (Yakutia)</span><span class=\"peoples-banner-item\">Buryats, Tuvans &amp; Kalmyks</span><span class=\"peoples-banner-item\">Nenets, Khanty, Mansi &amp; Siberian Indigenous Peoples (RAIPON / Aborigen-Forum)</span><span class=\"peoples-banner-item\">Siraiki &amp; Gilgit-Baltistan Peoples</span><span class=\"peoples-banner-item\">Karen (Kawthoolei)</span><span class=\"peoples-banner-item\">Kachin (Jinghpaw &amp; Allied Tribes)</span><span class=\"peoples-banner-item\">Shan (Tai)</span><span class=\"peoples-banner-item\">Karenni (Kayah), Chin &amp; Mon Peoples</span><span class=\"peoples-banner-item\">Arakanese / Rakhine (Arakan)</span><span class=\"peoples-banner-item\">Rohingya</span><span class=\"peoples-banner-item\">West Papuans (Melanesian Tribes of Papua)</span><span class=\"peoples-banner-item\">Acehnese (Aceh)</span><span class=\"peoples-banner-item\">South Moluccans (Republik Maluku Selatan — RMS)</span><span class=\"peoples-banner-item\">Dayak Peoples</span><span class=\"peoples-banner-item\">East Timorese (Timor-Leste)</span><span class=\"peoples-banner-item\">Bangsamoro / Moro Peoples (13 Islamised Ethnolinguistic Groups)</span><span class=\"peoples-banner-item\">Igorot (Cordillera Peoples) &amp; Lumad (Mindanao Non-Moro Indigenous)</span><span class=\"peoples-banner-item\">Patani Malays</span><span class=\"peoples-banner-item\">Hmong (ChaoFa Resistance)</span><span class=\"peoples-banner-item\">Montagnards (Degar Peoples)</span><span class=\"peoples-banner-item\">Khmer Krom &amp; Cham Peoples</span><span class=\"peoples-banner-item\">Ainu</span><span class=\"peoples-banner-item\">Ryukyuans (Okinawa / Uchinānchu)</span><span class=\"peoples-banner-item\">Taiwan Indigenous Peoples</span><span class=\"peoples-banner-item\">Hong Kong Self-Determination &amp; Localist Movement</span><span class=\"peoples-banner-item\">Wa &amp; Kokang Peoples (Northern Shan Borderlands)</span><span class=\"peoples-banner-item\">Māori (Aotearoa — Iwi &amp; Hapū)</span><span class=\"peoples-banner-item\">Aboriginal &amp; Torres Strait Islander Peoples (250+ Language Nations)</span><span class=\"peoples-banner-item\">Kanaka Maoli (Native Hawaiians — Kingdom of Hawaiʻi)</span><span class=\"peoples-banner-item\">Kanak People (Kanaky / New Caledonia)</span><span class=\"peoples-banner-item\">Bougainvilleans (Autonomous Region of Bougainville)</span><span class=\"peoples-banner-item\">Chuukese (Chuuk State)</span><span class=\"peoples-banner-item\">Māʻohi People (French Polynesia / Tahiti Nui)</span><span class=\"peoples-banner-item\">CHamoru / Chamorro (Guåhan / Guam)</span><span class=\"peoples-banner-item\">Rotumans (Rotuma)</span><span class=\"peoples-banner-item\">Banabans (Ocean Island / Rabi)</span><span class=\"peoples-banner-item\">Palauans, Marshallese &amp; Federated States of Micronesia (Compact Nations)</span></span></span></span></a>";

const POLISH_START = '/* SUBDOMAIN-MOBILE-POLISH:START';
const POLISH_BLOCK = "/* SUBDOMAIN-MOBILE-POLISH:START\n   Juris subdomain rollout of the approved juris.earth mobile-first navigation and visual polish.\n   Zero JavaScript, no inline styles: strict CSP (script-src 'none') safe.\n   Palette: Deep Navy #0A2240, Ivory #FAF8F4, Warm Parchment #F3EFE6, Muted Gold #B08D57. */\n\n/* Desktop and no-support default: mobile controls are not rendered. */\n.m-nav-state,\n.m-bar,\n.m-backdrop,\n.m-drawer { display: none; }\n\n/* ---------- Desktop (960px and up): compact Peoples & Regions ribbon inside the header ---------- */\n@media (min-width: 960px) {\n  .site-header > .peoples-banner {\n    display: flex;\n    align-items: stretch;\n    width: 100%;\n    max-width: none;\n    height: 36px;\n    margin: 0;\n    border: 0;\n    border-top: 1px solid rgba(176, 141, 87, 0.55);\n    border-bottom: 1px solid #b08d57;\n    background: #f3efe6;\n    color: #0a2240;\n    box-shadow: none;\n    text-decoration: none;\n    cursor: pointer;\n    transition: background-color 150ms ease;\n  }\n  .site-header > .peoples-banner:hover,\n  .site-header > .peoples-banner:focus-visible { background: #efece3; }\n  .site-header > .peoples-banner:focus-visible { outline: 2px solid #0a2240; outline-offset: -3px; }\n  .site-header .peoples-banner-label {\n    display: flex;\n    align-items: center;\n    flex: none;\n    margin: 0;\n    padding: 0 1.1rem 0 max(1.25rem, calc((100% - 72rem) / 2));\n    border-bottom: 0;\n    border-right: 1px solid rgba(176, 141, 87, 0.45);\n    font-family: var(--serif);\n    font-size: 0.8rem;\n    font-weight: 600;\n    letter-spacing: 0.03em;\n    color: #7a5f33;\n    white-space: nowrap;\n  }\n  [dir=\"rtl\"] .site-header .peoples-banner-label {\n    padding: 0 max(1.25rem, calc((100% - 72rem) / 2)) 0 1.1rem;\n    border-right: 0;\n    border-left: 1px solid rgba(176, 141, 87, 0.45);\n  }\n  .site-header .peoples-banner-label > span { color: inherit; }\n  .site-header .peoples-banner:hover .peoples-banner-label { color: #0a2240; text-decoration: underline; text-underline-offset: 0.2em; }\n  .site-header .peoples-banner-viewport {\n    display: block;\n    flex: 1 1 auto;\n    min-width: 0;\n    overflow: hidden;\n    padding-block: 0;\n    align-self: center;\n    -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);\n    mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);\n  }\n  .site-header .peoples-banner-track {\n    display: flex;\n    width: max-content;\n    animation: subdomain-peoples-scroll 452s linear infinite;\n  }\n  [dir=\"rtl\"] .site-header .peoples-banner-track { animation-name: subdomain-peoples-scroll-rtl; }\n  .site-header .peoples-banner-list { display: flex; flex: none; align-items: center; }\n  .site-header .peoples-banner-item {\n    display: flex;\n    align-items: center;\n    white-space: nowrap;\n    font-family: var(--serif);\n    font-size: 0.82rem;\n    letter-spacing: 0.02em;\n    color: #0a2240;\n  }\n  .site-header .peoples-banner-item.is-juris-region { color: #7a5f33; }\n  .site-header .peoples-banner-item::after {\n    content: \"\\00B7\";\n    margin-inline: 0.7rem;\n    font-size: 1rem;\n    line-height: 1;\n    color: #b08d57;\n    opacity: 1;\n  }\n  .site-header .peoples-banner:hover .peoples-banner-track,\n  .site-header .peoples-banner:focus-within .peoples-banner-track { animation-play-state: paused; }\n}\n@keyframes subdomain-peoples-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }\n@keyframes subdomain-peoples-scroll-rtl { from { transform: translateX(0); } to { transform: translateX(50%); } }\n@media (prefers-reduced-motion: reduce) {\n  .site-header .peoples-banner-track { animation: none; }\n  .site-header .peoples-banner-viewport { overflow-x: auto; }\n  .site-header .peoples-banner-list[aria-hidden=\"true\"] { display: none; }\n}\n\n/* ---------- Mobile (below 960px): ivory app-style top bar and navy slide-over drawer ---------- */\n@media (max-width: 959.98px) {\n  :root {\n    --m-ivory: #faf8f4;\n    --m-parchment: #f3efe6;\n    --m-sand: #efece3;\n    --m-navy: #0a2240;\n    --m-gold: #b08d57;\n    --m-gold-ink: #7a5f33;\n    --m-gold-line: rgba(176, 141, 87, 0.45);\n    --m-bar-h: 56px;\n    --m-hairline: rgba(176, 141, 87, 0.22);\n  }\n\n  .site-header {\n    position: sticky;\n    top: 0;\n    z-index: 90;\n    background: var(--m-ivory);\n    border-bottom: 0;\n    box-shadow: 0 1px 0 rgba(176, 141, 87, 0.9), 0 6px 18px -10px rgba(10, 34, 64, 0.35);\n  }\n  .site-header > .header-inner,\n  .site-header > .peoples-banner,\n  body > .primary-nav,\n  body > .section-nav,\n  .primary-nav,\n  .section-nav { display: none; }\n\n  .m-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    height: var(--m-bar-h);\n    padding: 0 0.5rem 0 0.85rem;\n    background: var(--m-ivory);\n    border-bottom: 2px solid var(--m-gold);\n    color: var(--m-navy);\n  }\n  [dir=\"rtl\"] .m-bar { padding: 0 0.85rem 0 0.5rem; }\n\n  .m-brand {\n    display: inline-flex;\n    align-items: center;\n    align-self: stretch;\n    min-height: 48px;\n    gap: 0.55rem;\n    min-width: 0;\n    flex: 0 1 auto;\n    color: var(--m-navy);\n    text-decoration: none;\n    white-space: nowrap;\n  }\n  .m-brand:hover { color: var(--m-navy); }\n  .m-brand-emblem {\n    width: 38px;\n    height: 38px;\n    flex: none;\n    border-radius: 50%;\n    box-shadow: 0 0 0 1px rgba(176, 141, 87, 0.7);\n  }\n  .m-brand-text { display: flex; flex-direction: column; line-height: 1; min-width: 0; }\n  .m-brand-name {\n    font-family: var(--serif);\n    font-size: 1.08rem;\n    letter-spacing: 0.04em;\n    color: var(--m-navy);\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .m-brand-sub {\n    margin-top: 0.22rem;\n    font-size: 0.66rem;\n    letter-spacing: 0.04em;\n    color: var(--m-gold-ink);\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .m-bar-tools {\n    display: flex;\n    align-items: center;\n    gap: 0.4rem;\n    flex: none;\n    margin-inline-start: auto;\n  }\n\n  /* Language switcher on ivory */\n  .m-bar .m-lang {\n    display: inline-flex;\n    flex-wrap: nowrap;\n    align-items: center;\n    gap: 0.1rem;\n    padding: 0.1rem;\n    border: 1px solid var(--m-gold-line);\n    border-radius: 10px;\n    background: var(--m-parchment);\n    max-width: 100%;\n  }\n  .m-bar .m-lang .lang-pill {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    min-height: 48px;\n    min-width: 44px;\n    padding: 0.22rem 0.5rem;\n    font-size: 0.76rem;\n    line-height: 1.3;\n    border-radius: 8px;\n    border: 0;\n    color: var(--m-navy);\n    background: transparent;\n  }\n  .m-bar .m-lang a.lang-pill:hover,\n  .m-bar .m-lang a.lang-pill:focus-visible { color: var(--m-gold-ink); background: var(--m-sand); }\n  .m-bar .m-lang .lang-pill.is-active,\n  .m-bar .m-lang .lang-pill[aria-current=\"page\"] {\n    background: var(--m-navy);\n    color: var(--m-ivory);\n    box-shadow: inset 0 -2px 0 var(--m-gold);\n  }\n\n  /* Menu toggle */\n  .m-toggle {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 48px;\n    height: 48px;\n    flex: none;\n    cursor: pointer;\n    border: 1px solid var(--m-gold-line);\n    border-radius: 6px;\n    background: var(--m-parchment);\n    -webkit-tap-highlight-color: transparent;\n  }\n  .m-toggle-icon { position: relative; display: block; width: 20px; height: 14px; }\n  .m-toggle-icon span {\n    position: absolute;\n    left: 0;\n    width: 20px;\n    height: 1.5px;\n    background: var(--m-navy);\n    transition: transform 220ms ease, top 220ms ease, background 220ms ease;\n  }\n  .m-toggle-icon span:first-child { top: 2px; }\n  .m-toggle-icon span:last-child { top: 10px; }\n  .m-toggle-text,\n  .m-drawer-close-text {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    overflow: hidden;\n    clip: rect(0 0 0 0);\n    white-space: nowrap;\n  }\n\n  /* Visually hidden state checkbox, kept keyboard-focusable */\n  .m-nav-state {\n    display: block;\n    position: fixed;\n    top: 4px;\n    inset-inline-end: 8px;\n    width: 48px;\n    height: 48px;\n    margin: 0;\n    opacity: 0;\n    z-index: 120;\n    pointer-events: none;\n  }\n  .m-nav-state:focus-visible + .site-header .m-toggle { outline: 2px solid var(--m-navy); outline-offset: 2px; }\n\n  /* Slide-over drawer */\n  .m-backdrop {\n    display: block;\n    position: fixed;\n    inset: 0;\n    z-index: 100;\n    background: rgba(5, 16, 32, 0.55);\n    opacity: 0;\n    visibility: hidden;\n    transition: opacity 240ms ease, visibility 0s linear 240ms;\n    cursor: pointer;\n  }\n  .m-drawer {\n    display: flex;\n    flex-direction: column;\n    position: fixed;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    z-index: 110;\n    width: min(86vw, 350px);\n    background: #0a2240;\n    color: var(--m-ivory);\n    border-left: 1px solid #b08d57;\n    box-shadow: -18px 0 40px rgba(5, 16, 32, 0.45);\n    overflow-y: auto;\n    overscroll-behavior: contain;\n    -webkit-overflow-scrolling: touch;\n    transform: translateX(100%);\n    visibility: hidden;\n    transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), visibility 0s linear 280ms;\n  }\n  [dir=\"rtl\"] .m-drawer {\n    right: auto;\n    left: 0;\n    border-left: 0;\n    border-right: 1px solid #b08d57;\n    box-shadow: 18px 0 40px rgba(5, 16, 32, 0.45);\n    transform: translateX(-100%);\n  }\n  .m-nav-state:checked ~ .m-backdrop { opacity: 1; visibility: visible; transition: opacity 240ms ease, visibility 0s; }\n  .m-nav-state:checked ~ .m-drawer { transform: translateX(0); visibility: visible; transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), visibility 0s; }\n  .m-nav-state:checked ~ .site-header .m-toggle-icon span { background: var(--m-gold-ink); }\n  .m-nav-state:checked ~ .site-header .m-toggle-icon span:first-child { top: 6px; transform: rotate(45deg); }\n  .m-nav-state:checked ~ .site-header .m-toggle-icon span:last-child { top: 6px; transform: rotate(-45deg); }\n  .m-nav-state:checked ~ .site-header .m-toggle { border-color: var(--m-gold); background: var(--m-sand); }\n\n  .m-drawer-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    min-height: var(--m-bar-h);\n    padding: 0 0.5rem 0 1.15rem;\n    border-bottom: 1px solid #b08d57;\n    flex: none;\n  }\n  [dir=\"rtl\"] .m-drawer-head { padding: 0 1.15rem 0 0.5rem; }\n  .m-drawer-title {\n    font-family: var(--serif);\n    font-size: 1.05rem;\n    letter-spacing: 0.02em;\n    color: #ffffff;\n    min-width: 0;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .m-drawer-close {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    min-width: 48px;\n    height: 48px;\n    cursor: pointer;\n    color: #b08d57;\n    font-size: 1.7rem;\n    line-height: 1;\n    border-radius: 6px;\n    flex: none;\n  }\n  .m-drawer-list { list-style: none; margin: 0; padding: 0.4rem 0; }\n  .m-drawer-list > li { border-bottom: 1px solid var(--m-hairline); }\n  .m-drawer-link,\n  .m-regions-summary {\n    display: flex;\n    align-items: center;\n    justify-content: flex-start;\n    gap: 0.5rem;\n    min-height: 48px;\n    padding: 0.6rem 1.15rem 0.6rem calc(1.15rem - 3px);\n    border-left: 3px solid transparent;\n    color: var(--m-ivory);\n    text-decoration: none;\n    font-family: var(--serif);\n    font-size: 1.05rem;\n    line-height: 1.3;\n  }\n  .m-regions-summary { justify-content: space-between; }\n  [dir=\"rtl\"] .m-drawer-link,\n  [dir=\"rtl\"] .m-regions-summary {\n    padding: 0.6rem calc(1.15rem - 3px) 0.6rem 1.15rem;\n    border-left: 0;\n    border-right: 3px solid transparent;\n  }\n  .m-drawer-link .num { font-family: var(--serif); font-size: 0.78rem; color: #d8c39a; flex: none; }\n  .m-drawer-link:hover,\n  .m-regions-summary:hover { color: #ffffff; background: rgba(176, 141, 87, 0.1); }\n  .m-drawer-link[aria-current=\"page\"] { border-inline-start-color: #b08d57; background: rgba(176, 141, 87, 0.12); color: #ffffff; }\n  .m-drawer-return { color: #d8c39a; }\n  .m-regions-summary { cursor: pointer; list-style: none; user-select: none; }\n  .m-regions-summary::-webkit-details-marker { display: none; }\n  .m-regions-chevron {\n    width: 9px;\n    height: 9px;\n    margin-inline-end: 0.25rem;\n    border-right: 1.5px solid #b08d57;\n    border-bottom: 1.5px solid #b08d57;\n    transform: rotate(45deg) translate(-2px, -2px);\n    transition: transform 200ms ease;\n    flex: none;\n  }\n  .m-regions[open] > .m-regions-summary .m-regions-chevron { transform: rotate(-135deg) translate(-2px, -2px); }\n  .m-regions-panel { padding: 0.1rem 0.9rem 0.9rem; }\n  .m-regions-all,\n  .m-regions-home {\n    display: flex;\n    align-items: center;\n    min-height: 48px;\n    padding: 0.4rem 0.7rem;\n    margin-bottom: 0.45rem;\n    border: 1px solid rgba(176, 141, 87, 0.45);\n    color: #d8c39a;\n    text-decoration: none;\n    font-size: 0.92rem;\n  }\n  .m-regions-home { border-color: rgba(176, 141, 87, 0.25); }\n  .m-regions-grid {\n    list-style: none;\n    margin: 0;\n    padding: 0;\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 1px;\n    background: var(--m-hairline);\n    border: 1px solid var(--m-hairline);\n  }\n  .m-regions-grid li { background: #0a2240; min-width: 0; }\n  .m-regions-grid a {\n    display: flex;\n    align-items: center;\n    gap: 0.4rem;\n    min-height: 48px;\n    padding: 0.35rem 0.5rem 0.35rem calc(0.5rem - 3px);\n    border-left: 3px solid transparent;\n    color: var(--m-ivory);\n    text-decoration: none;\n    font-size: 0.88rem;\n    line-height: 1.2;\n  }\n  [dir=\"rtl\"] .m-regions-grid a { padding: 0.35rem calc(0.5rem - 3px) 0.35rem 0.5rem; border-left: 0; border-right: 3px solid transparent; }\n  .m-regions-grid a:hover { background: rgba(176, 141, 87, 0.12); color: #ffffff; }\n  .m-regions-grid a.is-current { border-inline-start-color: #b08d57; background: rgba(176, 141, 87, 0.16); color: #ffffff; font-weight: 700; }\n  .m-regions-num { font-family: var(--serif); font-size: 0.74rem; color: #d8c39a; flex: none; }\n  .m-regions-name { min-width: 0; overflow-wrap: anywhere; }\n  .m-drawer-foot {\n    margin: auto 0 0;\n    padding: 0.9rem 1.15rem 1.2rem;\n    font-size: 0.8rem;\n    letter-spacing: 0.04em;\n    color: rgba(216, 195, 154, 0.8);\n  }\n  .m-drawer :focus-visible,\n  .m-bar :focus-visible { outline: 2px solid #d8c39a; outline-offset: -2px; }\n  .m-bar :focus-visible { outline-color: var(--m-navy); }\n\n  html:has(.m-nav-state:checked),\n  html:has(.m-nav-state:checked) body { overflow: hidden; }\n\n  /* ---------- Mobile visual polish: contrast breaks and calm rhythm ---------- */\n  html { -webkit-text-size-adjust: 100%; }\n  body { background: var(--m-ivory); }\n  main, .site-footer { overflow-wrap: break-word; }\n  .wrap { width: min(var(--max), calc(100% - 2 * 1.15rem)); }\n  h1 { font-size: clamp(1.9rem, 8.2vw, 2.4rem); line-height: 1.18; }\n  h2 { font-size: clamp(1.45rem, 6vw, 1.8rem); line-height: 1.25; }\n  h3 { font-size: 1.25rem; }\n\n  .page-head {\n    background: var(--m-ivory);\n    padding-block: 2.1rem 2.4rem;\n    border-bottom: 1px solid var(--m-gold-line);\n  }\n  .page-head .eyebrow,\n  .hero .eyebrow {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 0.7rem;\n    margin: 0.2rem 0 1.1rem;\n    color: var(--m-gold-ink);\n    letter-spacing: 0.06em;\n  }\n  .page-head .eyebrow::before,\n  .hero .eyebrow::before {\n    content: \"\";\n    flex: none;\n    width: 2.25rem;\n    height: 1px;\n    background: var(--m-gold);\n  }\n  .page-head .lead { line-height: 1.58; }\n  .page-body { padding-block: 1.9rem 2.6rem; }\n  .section { padding-block: 2.6rem; }\n\n  .meta-list {\n    background: var(--m-parchment);\n    border: 1px solid var(--m-gold-line);\n    border-top: 3px solid var(--m-gold);\n    padding: 0.4rem 1.15rem;\n    margin-bottom: 1.6rem;\n  }\n  .panel, .hub-card, .nation-card, .arms-summary-card, .toc, .note, .fraud-card, .error-404-card {\n    border-radius: 4px;\n  }\n  .panel, .arms-summary-card, .toc {\n    border-color: rgba(176, 141, 87, 0.35);\n    border-top: 3px solid var(--m-gold);\n    background: #ffffff;\n  }\n  .toc { background: var(--m-parchment); padding: 1.25rem 1.25rem 1.35rem; }\n  .note { background: var(--m-parchment); border-inline-start: 3px solid var(--m-gold); }\n  .arms-summary-card { background: var(--m-parchment); }\n  .arms-btn, .arms-btn-ghost, .archive-btn, .error-404-btn-primary, .error-404-btn-secondary, .btn {\n    min-height: 48px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n  }\n  .table-wrap { max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }\n  pre, code { max-width: 100%; overflow-x: auto; white-space: pre-wrap; overflow-wrap: anywhere; }\n  img, svg, video, iframe { max-width: 100%; }\n  .footer-links a, .footer-laws-list a, .error-404-sublinks a { display: inline-flex; align-items: center; min-height: 48px; }\n}\n\n/* Narrow phones: keep brand, language switcher and menu on one 56px row */\n@media (max-width: 599.98px) {\n  .m-bar:has(.m-lang) .m-brand-sub { display: none; }\n  .m-bar .m-brand-sub { display: none; }\n}\n@media (max-width: 479.98px) {\n  .m-bar { padding-left: 0.6rem; padding-right: 0.4rem; gap: 0.35rem; }\n  [dir=\"rtl\"] .m-bar { padding-left: 0.4rem; padding-right: 0.6rem; }\n  .m-brand { gap: 0.4rem; }\n  .m-brand-emblem { width: 32px; height: 32px; }\n  .m-brand-name { font-size: 0.98rem; letter-spacing: 0.02em; }\n  .m-bar-tools { gap: 0.3rem; }\n  .m-bar .m-lang .lang-pill { padding: 0.2rem 0.4rem; font-size: 0.72rem; }\n}\n@media (max-width: 359.98px) {\n  .m-brand-emblem { width: 28px; height: 28px; }\n  .m-brand-name { font-size: 0.9rem; }\n  .m-bar .m-lang .lang-pill { padding-left: 0.3rem; padding-right: 0.3rem; font-size: 0.68rem; min-width: 40px; }\n  .m-bar:has(.m-lang) .m-brand-emblem { display: none; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .m-drawer, .m-backdrop, .m-toggle-icon span, .m-regions-chevron { transition: none; }\n}\n/* SUBDOMAIN-MOBILE-POLISH:END */\n\n/* ---------- Many-language sites (cannabis.juris.earth, 18 editions): compact language menu in the mobile top bar ---------- */\n@media (max-width: 959.98px) {\n  .m-lang-menu { position: relative; flex: none; }\n  .m-lang-summary {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.35rem;\n    min-height: 48px;\n    min-width: 48px;\n    padding: 0 0.7rem;\n    border: 1px solid rgba(176, 141, 87, 0.45);\n    border-radius: 10px;\n    background: #f3efe6;\n    color: #0a2240;\n    font-size: 0.8rem;\n    font-weight: 600;\n    cursor: pointer;\n    list-style: none;\n    white-space: nowrap;\n  }\n  .m-lang-summary::-webkit-details-marker { display: none; }\n  .m-lang-caret { color: #7a5f33; font-size: 0.75rem; }\n  .m-lang-menu[open] > .m-lang-summary { background: #0a2240; color: #faf8f4; border-color: #b08d57; }\n  .m-lang-menu[open] > .m-lang-summary .m-lang-caret { color: #d8c39a; }\n  .m-lang-menu > .m-lang {\n    position: absolute;\n    top: calc(100% + 8px);\n    inset-inline-end: 0;\n    z-index: 95;\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 4px;\n    width: min(88vw, 330px);\n    padding: 8px;\n    border: 1px solid #b08d57;\n    border-radius: 8px;\n    background: #faf8f4;\n    box-shadow: 0 14px 30px -12px rgba(10, 34, 64, 0.45);\n  }\n  .m-lang-menu > .m-lang .lang-pill {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    min-height: 48px;\n    padding: 0.3rem 0.4rem;\n    border-radius: 6px;\n    font-size: 0.82rem;\n    text-align: center;\n  }\n}\n\n/* ---------- Rollout fixes: closed drawer must not widen the page; full brand names on narrow phones ---------- */\n@media (max-width: 959.98px) {\n  html, body { overflow-x: clip; }\n  .m-brand { flex: 1 1 auto; }\n  .m-brand-name {\n    white-space: normal;\n    overflow: visible;\n    text-overflow: clip;\n    overflow-wrap: anywhere;\n    line-height: 1.08;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 479.98px) {\n  .m-brand-name { font-size: 0.92rem; }\n  .m-bar:has(.m-lang) .m-brand-emblem,\n  .m-bar:has(.m-lang-menu) .m-brand-emblem { display: block; }\n}\n@media (max-width: 359.98px) {\n  .m-brand-name { font-size: 0.86rem; }\n  .m-bar:has(.m-lang) .m-brand-emblem { display: none; }\n}\n\n/* ---------- Language menu panel (18-edition sites): override the inline top-bar pill row ---------- */\n@media (max-width: 959.98px) {\n  .m-bar .m-lang-menu > .m-lang {\n    position: absolute;\n    top: calc(100% + 8px);\n    inset-inline-end: 0;\n    z-index: 95;\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 4px;\n    width: min(86vw, 330px);\n    max-width: none;\n    padding: 8px;\n    border: 1px solid #b08d57;\n    border-radius: 8px;\n    background: #faf8f4;\n    box-shadow: 0 14px 30px -12px rgba(10, 34, 64, 0.45);\n  }\n  .m-bar .m-lang-menu > .m-lang .lang-pill {\n    display: flex;\n    min-height: 48px;\n    min-width: 0;\n    padding: 0.3rem 0.35rem;\n    border-radius: 6px;\n    font-size: 0.82rem;\n    text-align: center;\n    white-space: normal;\n  }\n}\n\n/* ---------- 48px minimum tap targets for language pills and the brand link ---------- */\n@media (max-width: 959.98px) {\n  .m-bar .m-lang .lang-pill,\n  .m-bar .m-lang-menu > .m-lang .lang-pill { min-width: 48px; }\n  .m-brand { min-width: 48px; }\n}\n";

const UI = {
  en: ['Menu', 'Close', 'All 18 Juris Regions &amp; counting'],
  ar: ['القائمة', 'إغلاق', 'جميع أقاليم Juris الثمانية عشر &amp; المزيد'],
  he: ['תפריט', 'סגירה', 'כל 18 אזורי Juris &amp; עוד'],
};

function labelRegions(lang) {
  return { ar: 'أقاليم Juris', he: 'אזורי Juris' }[lang] || 'Juris Regions';
}

function langOf(s) {
  const m = s.match(/<html[^>]*\blang="([^"]+)"/);
  return (m ? m[1] : 'en').split('-')[0];
}

function balancedBlock(s, start, tag) {
  const re = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'g');
  re.lastIndex = start;
  let depth = 0;
  let m;
  while ((m = re.exec(s)) !== null) {
    if (m[1] === '/') {
      depth -= 1;
      if (depth === 0) return m.index + m[0].length;
    } else {
      depth += 1;
    }
  }
  throw new Error('unbalanced ' + tag);
}

const collapse = (t) => t.replace(/\s+/g, ' ').trim();


const EDITORIAL_START = '/* SUBDOMAIN-EDITORIAL-TIGHTENING:START';
const EDITORIAL_BLOCK = "/* SUBDOMAIN-EDITORIAL-TIGHTENING:START\n   Matches juris.earth (336c6c5) mobile-first civic editorial tightening:\n   restrained page-head type scale, zero-JS Editorial Action & Jump Strip,\n   tightened briefing/callout spacing, and executive desktop header proportions.\n   Zero JavaScript, zero inline styles, zero block capitals: strict CSP safe. */\n\n.action-strip {\n  background: #f3efe6;\n  border-bottom: 1px solid rgba(176, 141, 87, 0.55);\n  padding-block: 0.72rem;\n}\n.page-body > .action-strip {\n  border-top: 0;\n  border-inline: 1px solid rgba(176, 141, 87, 0.45);\n  padding-inline: 1rem;\n  margin-bottom: 1.25rem;\n}\n.page-body > .action-strip > .wrap {\n  padding-inline: 0;\n  max-width: none;\n}\n.action-strip-inner {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.65rem 1.15rem;\n}\n.action-strip-primary {\n  display: inline-flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.6rem;\n  min-height: 48px;\n  padding: 0.58rem 1.05rem;\n  background: #0a2240;\n  color: #faf8f4;\n  border: 1px solid #0a2240;\n  border-bottom: 2px solid #b08d57;\n  font-family: var(--sans);\n  font-size: 0.89rem;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  text-decoration: none;\n  flex: none;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.action-strip-primary:hover,\n.action-strip-primary:focus-visible {\n  background: #133159;\n  color: #ffffff;\n  border-bottom-color: #d8c39a;\n}\n.action-strip-primary:focus-visible {\n  outline: 2px solid #0a2240;\n  outline-offset: 2px;\n}\n.action-strip-arrow {\n  color: #d8c39a;\n  font-size: 1rem;\n  line-height: 1;\n  flex: none;\n}\n.action-strip-jumps {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.45rem 0.6rem;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.action-strip-label {\n  font-family: var(--serif);\n  font-size: 0.84rem;\n  font-weight: 600;\n  color: #7a5f33;\n  letter-spacing: 0.02em;\n  margin-inline-end: 0.1rem;\n  white-space: nowrap;\n}\n.action-strip-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.action-strip-pill {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 48px;\n  padding: 0.42rem 0.8rem;\n  background: #faf8f4;\n  color: #0a2240;\n  border: 1px solid rgba(176, 141, 87, 0.55);\n  font-family: var(--sans);\n  font-size: 0.84rem;\n  font-weight: 500;\n  line-height: 1.25;\n  text-decoration: none;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.action-strip-pill:hover,\n.action-strip-pill:focus-visible {\n  background: #ffffff;\n  color: #0a2240;\n  border-color: #0a2240;\n}\n.action-strip-pill:focus-visible {\n  outline: 2px solid #0a2240;\n  outline-offset: 2px;\n}\n\n@media (max-width: 959.98px) {\n  .section-nav {\n    display: none;\n  }\n  .m-bar .m-lang a {\n    min-height: 48px;\n    display: inline-flex;\n    align-items: center;\n  }\n  .page-head {\n    background: #faf8f4;\n    padding-block: 0.88rem 0.95rem;\n    border-bottom: 1px solid rgba(176, 141, 87, 0.5);\n  }\n  .page-body > .page-head {\n    padding-top: 0.25rem;\n  }\n  .page-head .eyebrow {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    margin: 0 0 0.45rem;\n    font-size: 0.76rem;\n    line-height: 1.35;\n    color: #7a5f33;\n    letter-spacing: 0.04em;\n  }\n  .page-head .eyebrow::before {\n    content: \"\";\n    flex: none;\n    width: 1.35rem;\n    height: 1px;\n    background: #b08d57;\n  }\n  .page-head h1 {\n    font-size: clamp(1.68rem, 7vw, 1.85rem);\n    line-height: 1.16;\n    margin: 0 0 0.55rem;\n    letter-spacing: -0.006em;\n    color: #0a2240;\n  }\n  .page-head .lead {\n    font-size: 1.02rem;\n    line-height: 1.46;\n    color: #2c3749;\n    margin: 0;\n  }\n  .page-head p:not(.eyebrow):not(.lead):not(.latin-line) {\n    font-size: 0.89rem;\n    line-height: 1.45;\n    color: #364152;\n    margin: 0.42rem 0 0;\n  }\n  .page-head .latin-line {\n    font-size: 0.9rem;\n    line-height: 1.45;\n    margin: 0.5rem 0 0;\n  }\n  .fraud-hero {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 0.65rem;\n  }\n  .fraud-hero-emblem {\n    width: 56px;\n    height: 56px;\n    margin: 0;\n    justify-self: start;\n  }\n  .arms-breadcrumb {\n    margin: 0 0 0.35rem;\n    font-size: 0.82rem;\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.35rem;\n  }\n  .arms-breadcrumb a {\n    min-height: 48px;\n    display: inline-flex;\n    align-items: center;\n  }\n  .arms-upward-bar {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    margin-top: 0.55rem;\n    gap: 0.35rem;\n  }\n  .arms-upward-bar > a:last-child:nth-child(odd) {\n    grid-column: 1 / -1;\n  }\n  .arms-upward-bar a {\n    min-height: 48px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    text-align: center;\n    padding: 0.35rem 0.5rem;\n    font-size: 0.78rem;\n    line-height: 1.25;\n  }\n  .action-strip {\n    padding-block: 0.68rem 0.75rem;\n  }\n  .page-body > .action-strip {\n    margin-inline: 0;\n    padding-inline: 0.75rem;\n  }\n  .action-strip-inner {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 0.55rem;\n  }\n  .action-strip-primary {\n    width: 100%;\n    justify-content: center;\n    text-align: center;\n  }\n  .action-strip-jumps {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 0.35rem;\n  }\n  .action-strip-list {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 0.38rem;\n  }\n  .action-strip-list > li:last-child:nth-child(odd) {\n    grid-column: 1 / -1;\n  }\n  .action-strip-pill {\n    width: 100%;\n    text-align: center;\n    padding: 0.42rem 0.5rem;\n    font-size: 0.82rem;\n    overflow-wrap: anywhere;\n  }\n  .briefing,\n  .fraud-quote {\n    font-size: 1.08rem;\n    line-height: 1.52;\n    padding: 0.55rem 0 0.55rem 0.9rem;\n    margin-block: 0.75rem 1.15rem;\n  }\n  [dir=\"rtl\"] .briefing,\n  [dir=\"rtl\"] .fraud-quote {\n    padding: 0.55rem 0.9rem 0.55rem 0;\n  }\n  .page-body {\n    padding-block: 1.15rem 2rem;\n  }\n  .meta-list {\n    padding: 0.85rem 1rem;\n    margin-block: 0 1.2rem;\n  }\n  .toc,\n  .edition-note {\n    padding: 0.85rem 1rem;\n    margin-block: 0 1.2rem;\n  }\n}\n\n@media (max-width: 359.98px) {\n  .action-strip-list,\n  .arms-upward-bar {\n    grid-template-columns: 1fr;\n  }\n}\n\n@media (min-width: 960px) {\n  .header-inner {\n    padding-block: 0.45rem;\n    gap: 0.5rem 1rem;\n  }\n  .header-brand img {\n    width: 2.3rem;\n    height: 2.3rem;\n  }\n  .header-wordmark-name {\n    font-size: 1.08rem;\n    letter-spacing: 0.14em;\n  }\n  .header-wordmark-sub {\n    font-size: 0.7rem;\n    letter-spacing: 0.08em;\n  }\n  .lang-switch {\n    gap: 0.25rem;\n  }\n  .lang-pill {\n    padding: 0.2rem 0.5rem;\n    font-size: 0.76rem;\n    min-height: 30px;\n  }\n  .primary-nav .nav-list {\n    gap: 0 1.15rem;\n    padding: 0 1rem;\n  }\n  .primary-nav .nav-list a {\n    padding: 0.48rem 0 0.42rem;\n    font-size: 0.76rem;\n    letter-spacing: 0.06em;\n  }\n  .section-nav ul {\n    gap: 0.2rem 0.8rem;\n    padding-block: 0.35rem;\n  }\n  .page-head {\n    padding-block: 1.45rem 1.35rem;\n  }\n  .page-head .eyebrow {\n    margin-bottom: 0.45rem;\n    font-size: 0.78rem;\n  }\n  .page-head h1 {\n    font-size: clamp(1.95rem, 2.75vw, 2.55rem);\n    line-height: 1.15;\n    margin: 0 0 0.6rem;\n  }\n  .page-head .lead {\n    font-size: 1.14rem;\n    line-height: 1.52;\n    max-width: 54rem;\n    margin: 0;\n  }\n  .page-head p:not(.eyebrow):not(.lead):not(.latin-line) {\n    font-size: 0.98rem;\n    line-height: 1.55;\n    max-width: 54rem;\n    margin: 0.55rem 0 0;\n  }\n  .fraud-hero {\n    gap: 1.5rem;\n    align-items: center;\n  }\n  .fraud-hero-emblem {\n    width: 118px;\n    height: 118px;\n  }\n  .page-body {\n    padding-block: 1.65rem 3rem;\n  }\n}\n/* SUBDOMAIN-EDITORIAL-TIGHTENING:END */";

const ACTION_UI = {
  en: ['On this page', 'Key sections'],
  gd: ['Air an duilleag seo', 'Prìomh earrannan'],
  ga: ['Ar an leathanach seo', 'Príomhchodanna'],
  cy: ['Ar y dudalen hon', 'Prif adrannau'],
  kw: ['War an folen ma', 'Penn-rannow'],
  gv: ['Er y duillag shoh', 'Ard-rheynnyn'],
  br: ['War ar bajenn-mañ', 'Rannoù pennañ'],
  eu: ['Orrialde honetan', 'Atal nagusiak'],
  ca: ['En aquesta pàgina', 'Seccions principals'],
  fr: ['Sur cette page', 'Sections clés'],
  oc: ['Sus aquesta pagina', 'Seccions clau'],
  es: ['En esta página', 'Secciones clave'],
  gl: ['Nesta páxina', 'Seccións clave'],
  it: ['In questa pagina', 'Sezioni principali'],
  tr: ['Bu sayfada', 'Ana bölümler'],
  ar: ['في هذه الصفحة', 'الأقسام الرئيسية'],
  he: ['בעמוד זה', 'מדורים מרכזיים'],
  pa: ['ਇਸ ਪੰਨੇ ’ਤੇ', 'ਮੁੱਖ ਭਾਗ'],
};

function stripTags(t) {
  return collapse(t.replace(/<span class="num">[^<]*<\/span>/g, '').replace(/<[^>]+>/g, ''));
}

function shortHeading(t) {
  let s = stripTags(t);
  if (s.length <= 42) return s;
  const colon = s.indexOf(':');
  if (colon >= 10 && colon <= 40) return s.slice(0, colon).trim();
  const dash = s.search(/\s(?:—|–|&mdash;|&ndash;|-)\s/);
  if (dash >= 10 && dash <= 40) return s.slice(0, dash).trim();
  const words = s.split(' ');
  let out = '';
  for (const w of words) {
    if ((out + ' ' + w).trim().length > 38) break;
    out = (out + ' ' + w).trim();
  }
  return out ? out + '…' : s.slice(0, 38) + '…';
}

function extractNavItems(html, cls) {
  const m = html.match(new RegExp('<nav class="' + cls + '"[^>]*>([\\s\\S]*?)<\\/nav>'));
  if (!m) return [];
  const items = [];
  for (const a of m[1].matchAll(/<a\s+([^>]*)>([\s\S]*?)<\/a>/g)) {
    const attrs = a[1];
    const hrefM = attrs.match(/href="([^"]*)"/);
    if (!hrefM) continue;
    items.push({
      href: hrefM[1],
      label: stripTags(a[2]),
      current: attrs.includes('aria-current="page"'),
      external: hrefM[1].startsWith('http'),
    });
  }
  return items;
}

function buildActionStrip(s, filePath = '') {
  const norm = String(filePath).split(path.sep).join('/');
  if (norm.endsWith('/404.html') || norm.endsWith('404.html')) return '';
  if (!s.includes('<header class="page-head"')) return '';

  const lang = langOf(s);
  const isRtl = /<html[^>]*\bdir="rtl"/.test(s) || lang === 'ar' || lang === 'he';
  const [onPageLabel, sectionsLabel] = ACTION_UI[lang] || ACTION_UI.en;
  const arrow = isRtl ? '&larr;' : '&rarr;';

  const primaryItems = extractNavItems(s, 'primary-nav');
  const sectionItems = extractNavItems(s, 'section-nav');
  const allNav = sectionItems.length ? sectionItems : primaryItems;

  const hasId = (href) => {
    if (!href.startsWith('#')) return true;
    const id = href.slice(1);
    return s.includes('id="' + id + '"');
  };

  // 1. Verified #hash links from nav
  const navHashes = allNav.filter((x) => x.href.startsWith('#') && !x.current && hasId(x.href));

  // 2. Verified <h2 id="..."> inside <main>
  const mainIdx = s.indexOf('<main');
  const mainHtml = mainIdx !== -1 ? s.slice(mainIdx) : '';
  const mainH2s = [];
  for (const m of mainHtml.matchAll(/<h2[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/gi)) {
    const id = m[1];
    const lbl = shortHeading(m[2]);
    if (lbl && !mainH2s.some((x) => x.href === '#' + id)) {
      mainH2s.push({ href: '#' + id, label: lbl, external: false });
    }
  }

  let primary = null;
  let jumps = [];
  let labelText = onPageLabel;

  if (navHashes.length >= 2) {
    primary = navHashes[0];
    jumps = navHashes.slice(1, 5);
    labelText = onPageLabel;
  } else if (sectionItems.length >= 2) {
    // Multi-page hub (article61, fraud)
    const siblings = sectionItems.filter((x) => !x.current);
    const remedy = siblings.find((x) => x.href.includes('remedy')) || siblings[0];
    primary = remedy;
    jumps = siblings.filter((x) => x.href !== primary.href).slice(0, 4);
    labelText = sectionsLabel;
  } else if (mainH2s.length >= 2) {
    // Regional pillar pages with h2 IDs (right-to-bear-arms, private-trust-law)
    const nonCurrentNav = primaryItems.filter((x) => !x.current);
    const sister = nonCurrentNav.find((x) => x.href.includes('private-trust-law') || x.href.includes('right-to-bear-arms'))
      || nonCurrentNav.find((x) => !x.external)
      || mainH2s[0];
    primary = sister;
    jumps = mainH2s.filter((x) => x.href !== primary.href).slice(0, 4);
    labelText = onPageLabel;
  } else {
    // Translated cannabis summaries or texas/es pillar pages without h2 IDs
    const nonCurrentNav = primaryItems.filter((x) => !x.current);
    const localFirst = nonCurrentNav.find((x) => !x.external) || nonCurrentNav[0];
    if (!localFirst) return '';
    primary = localFirst;
    jumps = nonCurrentNav.filter((x) => x.href !== primary.href).slice(0, 4);
    labelText = sectionsLabel;
  }

  if (!primary) return '';

  const extRel = primary.external ? ' rel="noopener noreferrer"' : '';
  const pillsHtml = jumps.map((j) => {
    const jRel = j.external ? ' rel="noopener noreferrer"' : '';
    return '          <li><a class="action-strip-pill" href="' + j.href + '"' + jRel + '>' + j.label + '</a></li>';
  }).join('\n');

  return (
    '\n  <div class="action-strip" data-editorial-strip="1">\n' +
    '    <div class="wrap action-strip-inner">\n' +
    '      <a class="action-strip-primary" href="' + primary.href + '"' + extRel + '><span>' + primary.label + '</span><span class="action-strip-arrow" aria-hidden="true">' + arrow + '</span></a>\n' +
    (jumps.length ? (
      '      <nav class="action-strip-jumps" aria-label="' + labelText + '">\n' +
      '        <span class="action-strip-label">' + labelText + '</span>\n' +
      '        <ul class="action-strip-list">\n' +
      pillsHtml + '\n' +
      '        </ul>\n' +
      '      </nav>\n'
    ) : '') +
    '    </div>\n' +
    '  </div>'
  );
}

export function stripEditorial(s) {
  let idx = s.indexOf('<div class="action-strip" data-editorial-strip="1">');
  while (idx !== -1) {
    const end = balancedBlock(s, idx, 'div');
    const lineStart = s.lastIndexOf('\n', idx);
    s = s.slice(0, lineStart === -1 ? idx : lineStart) + s.slice(end);
    idx = s.indexOf('<div class="action-strip" data-editorial-strip="1">');
  }
  return s;
}

function processHtml(s) {
  const lang = langOf(s);
  const [menu, close, allregions] = UI[lang] || UI.en;
  const hs = s.indexOf('<header class="site-header">');
  const he = balancedBlock(s, hs, 'header');
  const header = s.slice(hs, he);

  const brand = header.match(/<a class="header-brand" href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/);
  const bhref = brand[1];
  const binner = brand[2];
  const img = binner.match(/<img src="([^"]*)"/)[1];
  const name = binner.match(/header-wordmark-name">([\s\S]*?)<\/span>/)[1];
  const subm = binner.match(/header-wordmark-sub">([\s\S]*?)<\/span>/);
  const sub = subm ? subm[1] : '';
  const aria = header.match(/<a class="header-brand"[^>]*aria-label="([^"]*)"/);
  const baria = aria ? aria[1] : name;

  const langnav = header.match(/<nav class="lang-switch"[^>]*>[\s\S]*?<\/nav>/);
  let langhtml = '';
  if (langnav) {
    langhtml = langnav[0].replace('class="lang-switch"', 'class="lang-switch m-lang"');
    langhtml = langhtml.replace('lang-pill is-active', 'lang-pill is-active lang-pill-active');
    const npills = langhtml.split('class="lang-pill').length - 1;
    if (npills > 3) {
      const act = langhtml.match(/<a class="lang-pill is-active[^"]*"[^>]*>([\s\S]*?)<\/a>/);
      const curLabel = act ? act[1].trim() : 'Language';
      langhtml = '<details class="m-lang-menu"><summary class="m-lang-summary" aria-label="Language"><span>' + curLabel + '</span><span class="m-lang-caret" aria-hidden="true">&#9662;</span></summary>' + langhtml + '</details>';
    }
  }

  const navlinks = [];
  const navm = s.match(/<nav class="(?:primary-nav|section-nav)"[^>]*>[\s\S]*?<\/nav>/);
  const anchors = (frag) => [...frag.matchAll(/<a\s+([^>]*)>([\s\S]*?)<\/a>/g)];
  if (navm) {
    for (const a of anchors(navm[0])) {
      const attrs = a[1];
      const href = attrs.match(/href="([^"]*)"/)[1];
      const cur = attrs.includes('aria-current="page"') ? ' aria-current="page"' : '';
      navlinks.push([href, collapse(a[2]), cur]);
    }
  } else {
    const subM = s.match(/<nav class="error-404-sublinks"[^>]*>([\s\S]*?)<\/nav>/);
    const home = s.match(/<a class="error-404-btn-primary" href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/);
    if (home) navlinks.push([home[1], collapse(home[2]), '']);
    const errm = s.match(/<div class="err-actions">([\s\S]*?)<\/div>/);
    if (errm && !subM) {
      for (const a of anchors(errm[1])) {
        const href = a[1].match(/href="([^"]*)"/)[1];
        navlinks.push([href, collapse(a[2]), '']);
      }
    }
    if (subM) {
      for (const a of anchors(subM[1])) {
        const href = a[1].match(/href="([^"]*)"/)[1];
        if (href.includes('juris-regions')) continue;
        navlinks.push([href, collapse(a[2]), '']);
      }
    }
  }

  const extra = [];
  for (const cls of ['header-return', 'header-umbrella']) {
    const m = header.match(new RegExp('<a class="' + cls + '" href="([^"]*)"[^>]*>([\\s\\S]*?)<\\/a>'));
    if (m) extra.push([m[1], collapse(m[2])]);
  }

  let regionsHtml;
  const rn = header.match(/<details class="region-nav">/);
  if (rn) {
    const rnEnd = balancedBlock(header, rn.index, 'details');
    const block = header.slice(rn.index, rnEnd);
    const label = block.match(/region-nav-trigger">([\s\S]*?)<span/)[1].trim();
    const home = block.match(/<a class="region-nav-home" href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/);
    const list = block.match(/<ol class="region-nav-list">([\s\S]*?)<\/ol>/)[1];
    const items = [...list.matchAll(/<li>(<a\s[^>]*>[\s\S]*?<\/a>)<\/li>/g)].map((m) => m[1]);
    const lis = items.map((it) => {
      it = it.replace(/region-nav-num/g, 'm-regions-num');
      it = it.replace(/(<\/span>)<span>/, '$1<span class="m-regions-name">');
      return '                    <li>' + it + '</li>';
    });
    regionsHtml =
      '        <li class="m-drawer-regions">\n' +
      '          <details class="m-regions">\n' +
      '            <summary class="m-regions-summary"><span>' + label + '</span><span class="m-regions-chevron" aria-hidden="true"></span></summary>\n' +
      '            <div class="m-regions-panel">\n' +
      '              <a class="m-regions-all" href="https://juris.earth/juris-regions/">' + allregions + '</a>\n' +
      (home ? '              <a class="m-regions-home" href="' + home[1] + '">' + home[2].trim() + '</a>\n' : '') +
      '              <ol class="m-regions-grid">\n' + lis.join('\n') + '\n              </ol>\n' +
      '            </div>\n' +
      '          </details>\n' +
      '        </li>\n';
  } else {
    regionsHtml =
      '        <li><a class="m-drawer-link" href="https://juris.earth/juris-regions/">' + labelRegions(lang) + '</a></li>\n' +
      '        <li><a class="m-drawer-link" href="https://juris.earth/">Juris Internatural (juris.earth)</a></li>\n';
  }

  const bar =
    '\n    <div class="m-bar">\n' +
    '      <a class="m-brand" href="' + bhref + '" aria-label="' + baria + '">\n' +
    '        <img class="m-brand-emblem" src="' + img + '" width="38" height="38" alt="" />\n' +
    '        <span class="m-brand-text"><span class="m-brand-name">' + name + '</span>' + (sub ? '<span class="m-brand-sub">' + sub + '</span>' : '') + '</span>\n' +
    '      </a>\n' +
    '      <div class="m-bar-tools">\n' +
    (langhtml ? '        ' + langhtml + '\n' : '') +
    '        <label class="m-toggle" for="m-nav-state">\n' +
    '          <span class="m-toggle-icon" aria-hidden="true"><span></span><span></span></span>\n' +
    '          <span class="m-toggle-text">' + menu + '</span>\n' +
    '        </label>\n' +
    '      </div>\n' +
    '    </div>';

  let drawerItems = navlinks.map(([h, t, c]) => '        <li><a class="m-drawer-link" href="' + h + '"' + c + '>' + t + '</a></li>\n').join('');
  drawerItems += regionsHtml;
  drawerItems += extra.map(([h, t]) => '        <li><a class="m-drawer-link m-drawer-return" href="' + h + '">' + t + '</a></li>\n').join('');

  const drawer =
    '\n  <label class="m-backdrop" for="m-nav-state" aria-hidden="true"></label>\n' +
    '  <nav class="m-drawer" id="m-nav-drawer" aria-label="' + menu + '">\n' +
    '    <div class="m-drawer-head">\n' +
    '      <span class="m-drawer-title">' + name + '</span>\n' +
    '      <label class="m-drawer-close" for="m-nav-state"><span aria-hidden="true">&times;</span><span class="m-drawer-close-text">' + close + '</span></label>\n' +
    '    </div>\n' +
    '    <ul class="m-drawer-list">\n' + drawerItems + '    </ul>\n' +
    '    <p class="m-drawer-foot">juris.earth</p>\n' +
    '  </nav>';

  const checkbox = '  <input class="m-nav-state" type="checkbox" id="m-nav-state" aria-label="' + menu + '" aria-controls="m-nav-drawer" />\n  ';

  let newHeader = header.slice(0, '<header class="site-header">'.length) + bar + header.slice('<header class="site-header">'.length);
  const closeIdx = newHeader.lastIndexOf('</header>');
  newHeader = newHeader.slice(0, closeIdx) + '  ' + BANNER + '\n  ' + newHeader.slice(closeIdx);

  return s.slice(0, hs) + checkbox + newHeader + drawer + s.slice(he);
}

export function stripPolish(s) {
  s = s.replace(/\n[ \t]*<input class="m-nav-state"[^>]*>/, '');
  let i = s.indexOf('<div class="m-bar">');
  if (i !== -1) {
    const e = balancedBlock(s, i, 'div');
    const j = s.lastIndexOf('\n', i);
    s = s.slice(0, j) + s.slice(e);
  }
  s = s.replace(/\n[ \t]*<a class="peoples-banner" href="https:\/\/juris.earth\/juris-regions\/"[\s\S]*?<\/a>/, '');
  i = s.indexOf('<label class="m-backdrop"');
  if (i !== -1) {
    const e = s.indexOf('</nav>', i) + '</nav>'.length;
    const j = s.lastIndexOf('\n', i);
    s = s.slice(0, j) + s.slice(e);
  }
  return s;
}

function isNestedPage(filePath) {
  const p = filePath.split(path.sep).join('/');
  const m = p.match(/\/(?:nations|subdomains)\/[^/]+\/site\/(.+)$/);
  return Boolean(m && m[1].includes('/'));
}

export function polishHtml(s, filePath = '') {
  s = stripEditorial(stripPolish(s));
  if (isNestedPage(filePath)) {
    // Nested pillar pages must reference shared assets root-relatively.
    s = s.replace(/src="\.\/assets\//g, 'src="/assets/');
  }
  if (!s.includes('<header class="site-header">')) return s;
  let out = processHtml(s);
  const norm = String(filePath).split(path.sep).join('/');
  if (norm.endsWith('/subdomains/trust/site/404.html')) {
    // The live trust 404 drawer lists only the Juris Regions and juris.earth links.
    const extras = [
      '        <li><a class="m-drawer-link" href="/">Return to Private Trust Law &rarr;</a></li>\n',
      '        <li><a class="m-drawer-link" href="https://juris.earth/">JURIS Internatural (juris.earth)</a></li>\n',
    ];
    const listStart = out.indexOf('<ul class="m-drawer-list">\n');
    if (listStart !== -1) {
      let pos = listStart + '<ul class="m-drawer-list">\n'.length;
      for (const extra of extras) {
        if (out.startsWith(extra, pos)) {
          out = out.slice(0, pos) + out.slice(pos + extra.length);
        }
      }
    }
  }
  const strip = buildActionStrip(out, filePath);
  if (strip) {
    const phStart = out.indexOf('<header class="page-head"');
    if (phStart !== -1) {
      const phEnd = balancedBlock(out, phStart, 'header');
      out = out.slice(0, phEnd) + strip + out.slice(phEnd);
    }
  }
  return out;
}

export function polishCss(css) {
  if (!css.includes(POLISH_START)) {
    css = css.replace(/\n+$/, '') + '\n\n' + POLISH_BLOCK;
  }
  const edIdx = css.indexOf(EDITORIAL_START);
  if (edIdx !== -1) {
    css = css.slice(0, edIdx).replace(/\n+$/, '') + '\n\n' + EDITORIAL_BLOCK + '\n';
  } else {
    css = css.replace(/\n+$/, '') + '\n\n' + EDITORIAL_BLOCK + '\n';
  }
  return css.split('text-transform: uppercase').join('text-transform: none');
}

// ---------------------------------------------------------------------------
// Write guard
// ---------------------------------------------------------------------------

const SITE_FILE_RE = /\/(nations|subdomains)\/[^/]+\/site\/.+\.(html|css)$/;
const FORCE = process.env.JURIS_GENERATOR_OVERWRITE === '1';
const notices = [];

function toText(data, options) {
  if (typeof data === 'string') return data;
  if (data instanceof Uint8Array) {
    const enc = typeof options === 'string' ? options : (options && options.encoding) || 'utf8';
    return Buffer.from(data).toString(enc === 'utf8' || enc === 'utf-8' ? 'utf8' : enc);
  }
  return null;
}

function relName(p) {
  const s = p.split(path.sep).join('/');
  const i = s.search(/\/(nations|subdomains)\//);
  return i === -1 ? s : s.slice(i + 1);
}

function decide(filePath, incoming) {
  const abs = path.resolve(String(filePath));
  const norm = abs.split(path.sep).join('/');
  if (!SITE_FILE_RE.test(norm)) return incoming;
  const text = toText(incoming.data, incoming.options);
  if (text === null) return incoming;
  const polished = norm.endsWith('.css') ? polishCss(text) : polishHtml(text, norm);
  let out = polished;
  if (!FORCE && fs.existsSync(abs)) {
    const existing = fs.readFileSync(abs, 'utf8');
    if (polished !== existing) {
      const alreadyPolished = norm.endsWith('.css') ? (existing.includes(POLISH_START) && existing.includes(EDITORIAL_START)) : (existing.includes('class="m-nav-state"') && (norm.endsWith('/404.html') || existing.includes('data-editorial-strip="1"')));
      // A live file that already carries the polish is kept byte-for-byte; an unpolished
      // existing file is kept but polished so the layout is never lost.
      const kept = alreadyPolished ? existing : (norm.endsWith('.css') ? polishCss(existing) : polishHtml(existing, norm));
      out = kept;
      notices.push(relName(norm) + (kept === existing ? ' (kept existing live file)' : ' (kept existing live file, re-polished)'));
    }
  }
  return { ...incoming, data: out };
}

let installed = false;
export function installPolishGuard() {
  if (installed) return;
  installed = true;
  const origWrite = fs.writeFileSync;
  const origCopy = fs.copyFileSync;
  fs.writeFileSync = function (file, data, options) {
    if (typeof file === 'string' || file instanceof URL) {
      const d = decide(file instanceof URL ? file.pathname : file, { data, options });
      return origWrite.call(fs, file, d.data, options);
    }
    return origWrite.call(fs, file, data, options);
  };
  fs.copyFileSync = function (src, dest, mode) {
    const destStr = dest instanceof URL ? dest.pathname : String(dest);
    const norm = path.resolve(destStr).split(path.sep).join('/');
    if (SITE_FILE_RE.test(norm)) {
      const data = fs.readFileSync(src);
      const d = decide(destStr, { data, options: 'utf8' });
      if (typeof d.data === 'string') return origWrite.call(fs, dest, d.data, 'utf8');
    }
    return origCopy.call(fs, src, dest, mode);
  };
  process.on('exit', () => {
    if (notices.length) {
      console.log('Mobile polish guard: ' + notices.length + ' generated file(s) differed from the live content and were not overwritten:');
      for (const n of notices) console.log('  - ' + n);
    }
  });
}
