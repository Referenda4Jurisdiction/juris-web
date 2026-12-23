// Peoples & Regions scrolling banner — names for juris.earth.
// Source: /workspace/JURIS/00-JURIS-International/06-Legal-Cascade-and-Precedents/GLOBAL-INDIGENOUS-SELF-DETERMINATION-250-YEAR-INDEX.md
// (169 indexed peoples, tribes, clans and nations fighting for self-determination or independence, 1776–2026).
// The 18 active JURIS Regions lead the list (src/data/nations.ts order). The 13 indexed entries that are
// themselves JURIS Regions are shown under their JURIS Region names, so no people appears twice.
// Only trailing descriptive qualifiers were trimmed (e.g. "cross-listed with Oceania"); no name was added.

export interface BannerPeople {
  name: string;
  /** One of the 18 active JURIS Regions */
  jurisRegion: boolean;
}

export const bannerPeoples: BannerPeople[] = [
  {
    name: "Alba (Scotland)",
    jurisRegion: true
  },
  {
    name: "England",
    jurisRegion: true
  },
  {
    name: "Éire (Ireland)",
    jurisRegion: true
  },
  {
    name: "Cymru (Wales)",
    jurisRegion: true
  },
  {
    name: "Kernow (Cornwall)",
    jurisRegion: true
  },
  {
    name: "Mannin (Isle of Man)",
    jurisRegion: true
  },
  {
    name: "Breizh (Brittany)",
    jurisRegion: true
  },
  {
    name: "Euskal Herria (Basque Country)",
    jurisRegion: true
  },
  {
    name: "Catalunya (Catalonia)",
    jurisRegion: true
  },
  {
    name: "Pictland",
    jurisRegion: true
  },
  {
    name: "Gaul",
    jurisRegion: true
  },
  {
    name: "Occitania",
    jurisRegion: true
  },
  {
    name: "Celtiberia",
    jurisRegion: true
  },
  {
    name: "Lepontii",
    jurisRegion: true
  },
  {
    name: "Galatia",
    jurisRegion: true
  },
  {
    name: "Holy Land",
    jurisRegion: true
  },
  {
    name: "Panjab",
    jurisRegion: true
  },
  {
    name: "Texas",
    jurisRegion: true
  },
  {
    name: "Corsicans (Corsica)",
    jurisRegion: false
  },
  {
    name: "Sardinians (Sardinia)",
    jurisRegion: false
  },
  {
    name: "Sicilians (Sicily)",
    jurisRegion: false
  },
  {
    name: "Venetians (Veneto)",
    jurisRegion: false
  },
  {
    name: "South Tyroleans (Südtirol)",
    jurisRegion: false
  },
  {
    name: "Flemish (Flanders)",
    jurisRegion: false
  },
  {
    name: "Frisians (Frisia / Fryslân)",
    jurisRegion: false
  },
  {
    name: "Faroese (Faroe Islands)",
    jurisRegion: false
  },
  {
    name: "Sámi (Sápmi)",
    jurisRegion: false
  },
  {
    name: "Crimean Tatars (Qırımtatarlar)",
    jurisRegion: false
  },
  {
    name: "Gagauz (Gagauzia)",
    jurisRegion: false
  },
  {
    name: "Carpatho-Rusyns (Subcarpathian Rus')",
    jurisRegion: false
  },
  {
    name: "Silesians (Ślōnzoki)",
    jurisRegion: false
  },
  {
    name: "Sorbs (Lusatia) & Kashubians (Pomerania)",
    jurisRegion: false
  },
  {
    name: "Haudenosaunee (Iroquois Confederacy — Six Nations)",
    jurisRegion: false
  },
  {
    name: "Cherokee Nation (Tsalagi)",
    jurisRegion: false
  },
  {
    name: "Muscogee (Creek), Choctaw & Chickasaw Nations",
    jurisRegion: false
  },
  {
    name: "Seminole Nation",
    jurisRegion: false
  },
  {
    name: "Lakota, Dakota & Nakota (Oceti Sakowin / Sioux Nation)",
    jurisRegion: false
  },
  {
    name: "Cheyenne & Arapaho Nations",
    jurisRegion: false
  },
  {
    name: "Comanche Nation (Nʉmʉnʉʉ)",
    jurisRegion: false
  },
  {
    name: "Apache Nations (Chiricahua, Mescalero, Lipan, Western, Jicarilla)",
    jurisRegion: false
  },
  {
    name: "Navajo Nation (Diné)",
    jurisRegion: false
  },
  {
    name: "Hopi & Pueblo Peoples (incl. Ysleta del Sur / Tigua)",
    jurisRegion: false
  },
  {
    name: "Caddo Nation (Hasinai / Táyshaʼ)",
    jurisRegion: false
  },
  {
    name: "Shawnee & Tecumseh's Pan-Indigenous Confederacy",
    jurisRegion: false
  },
  {
    name: "Nez Perce (Nimiipuu)",
    jurisRegion: false
  },
  {
    name: "Modoc Nation",
    jurisRegion: false
  },
  {
    name: "Blackfoot Confederacy (Niitsitapi)",
    jurisRegion: false
  },
  {
    name: "Cree (Nēhiyawak) & Anishinaabe (Ojibwe)",
    jurisRegion: false
  },
  {
    name: "Mi'kmaq (Mi'kma'ki)",
    jurisRegion: false
  },
  {
    name: "Wet'suwet'en Nation",
    jurisRegion: false
  },
  {
    name: "Nisga'a & Haida Nations",
    jurisRegion: false
  },
  {
    name: "Inuit (Nunavut, Inuit Nunangat & Kalaallit of Greenland)",
    jurisRegion: false
  },
  {
    name: "Métis Nation",
    jurisRegion: false
  },
  {
    name: "Québécois",
    jurisRegion: false
  },
  {
    name: "Acadians (Acadie)",
    jurisRegion: false
  },
  {
    name: "Alaska Native Nations (Iñupiat, Yup'ik, Tlingit, Haida, Athabascan, Aleut)",
    jurisRegion: false
  },
  {
    name: "Cascadia & Second Vermont Republic Movements",
    jurisRegion: false
  },
  {
    name: "Alberta & Western Canada Independence Movements",
    jurisRegion: false
  },
  {
    name: "Maya Peoples (Chiapas / EZLN Zapatistas & Guatemala)",
    jurisRegion: false
  },
  {
    name: "Yaqui (Yoeme)",
    jurisRegion: false
  },
  {
    name: "Purépecha (Cherán Autonomous Municipality)",
    jurisRegion: false
  },
  {
    name: "Zapotec & Mixtec Peoples (Oaxaca Usos y Costumbres)",
    jurisRegion: false
  },
  {
    name: "Guna (Guna Yala)",
    jurisRegion: false
  },
  {
    name: "Miskito & Sumo/Mayangna (Mosquitia)",
    jurisRegion: false
  },
  {
    name: "Garifuna",
    jurisRegion: false
  },
  {
    name: "Puerto Ricans (Boricua) & Taíno Revival",
    jurisRegion: false
  },
  {
    name: "Mapuche (Wallmapu)",
    jurisRegion: false
  },
  {
    name: "Quechua & Aymara Nations (Tawantinsuyu Lineage)",
    jurisRegion: false
  },
  {
    name: "Shuar & Achuar Nations",
    jurisRegion: false
  },
  {
    name: "Waorani Nation",
    jurisRegion: false
  },
  {
    name: "Yanomami",
    jurisRegion: false
  },
  {
    name: "Kayapó (Mẽbêngôkre)",
    jurisRegion: false
  },
  {
    name: "Guaraní (incl. Guaraní-Kaiowá)",
    jurisRegion: false
  },
  {
    name: "Wayuu & Emberá Peoples",
    jurisRegion: false
  },
  {
    name: "Maroon Communities (Jamaica; Ndyuka & Saramaka of Suriname)",
    jurisRegion: false
  },
  {
    name: "Nasa (Páez) & CRIC (Cauca Indigenous Council)",
    jurisRegion: false
  },
  {
    name: "Rapa Nui (Easter Island)",
    jurisRegion: false
  },
  {
    name: "Kurds (Kurdistan — Bakur, Bashur, Rojhelat, Rojava)",
    jurisRegion: false
  },
  {
    name: "Amazigh / Berbers — Kabyle (Kabylia)",
    jurisRegion: false
  },
  {
    name: "Amazigh — Rifians (Rif)",
    jurisRegion: false
  },
  {
    name: "Tuareg (Kel Tamasheq — Azawad & Sahara)",
    jurisRegion: false
  },
  {
    name: "Sahrawi People (Western Sahara)",
    jurisRegion: false
  },
  {
    name: "Assyrians / Syriacs / Chaldeans (Beth Nahrain)",
    jurisRegion: false
  },
  {
    name: "Yazidis (Êzidî)",
    jurisRegion: false
  },
  {
    name: "Iranian Baloch (Western Balochistan / Sistan-Baluchestan)",
    jurisRegion: false
  },
  {
    name: "Ahwazi Arabs (Khuzestan / Arabistan)",
    jurisRegion: false
  },
  {
    name: "South Azerbaijanis (Iranian Azeris)",
    jurisRegion: false
  },
  {
    name: "South Yemenis (Southern Movement / Al-Hirak)",
    jurisRegion: false
  },
  {
    name: "Druze (Jabal al-Druze) & Maronite Mount Lebanon Autonomy",
    jurisRegion: false
  },
  {
    name: "Igbo & Eastern Peoples (Biafra)",
    jurisRegion: false
  },
  {
    name: "Southern Cameroonians (Ambazonia)",
    jurisRegion: false
  },
  {
    name: "Somalilanders (Isaaq & Allied Clans)",
    jurisRegion: false
  },
  {
    name: "Oromo (Oromia)",
    jurisRegion: false
  },
  {
    name: "Tigrayans (Tigray)",
    jurisRegion: false
  },
  {
    name: "Ogaden Somalis (Somali Region)",
    jurisRegion: false
  },
  {
    name: "Cabindans (Cabinda / Bakongo)",
    jurisRegion: false
  },
  {
    name: "Diola / Jola (Casamance)",
    jurisRegion: false
  },
  {
    name: "Lozi (Barotseland)",
    jurisRegion: false
  },
  {
    name: "Zulu (KwaZulu) & Xhosa Nations",
    jurisRegion: false
  },
  {
    name: "San (Bushmen) & Khoekhoe Peoples",
    jurisRegion: false
  },
  {
    name: "Herero & Nama Peoples",
    jurisRegion: false
  },
  {
    name: "Maasai",
    jurisRegion: false
  },
  {
    name: "Ogoni People (MOSOP)",
    jurisRegion: false
  },
  {
    name: "Yoruba Self-Determination Movement (Ilana Omo Oodua)",
    jurisRegion: false
  },
  {
    name: "Katangese (Katanga / Shaba)",
    jurisRegion: false
  },
  {
    name: "South Sudanese Peoples (Dinka, Nuer, Shilluk & 60+ Tribes)",
    jurisRegion: false
  },
  {
    name: "Eritreans (9 Recognised Nationalities)",
    jurisRegion: false
  },
  {
    name: "Western Togoland (Ewe & Volta Peoples)",
    jurisRegion: false
  },
  {
    name: "Caprivi / Zambezi (Lozi-speaking Mafwe & Subiya)",
    jurisRegion: false
  },
  {
    name: "Chagossians (Ilois)",
    jurisRegion: false
  },
  {
    name: "Zanzibaris (Unguja & Pemba)",
    jurisRegion: false
  },
  {
    name: "Anjouan & Mohéli (Comoros)",
    jurisRegion: false
  },
  {
    name: "Bakassi Peninsula Peoples (Efik / Oron)",
    jurisRegion: false
  },
  {
    name: "Kashmiris",
    jurisRegion: false
  },
  {
    name: "Baloch (Balochistan)",
    jurisRegion: false
  },
  {
    name: "Pashtuns (Pashtunistan / Durand Line)",
    jurisRegion: false
  },
  {
    name: "Sindhis (Sindhudesh)",
    jurisRegion: false
  },
  {
    name: "Nagas (Nagalim)",
    jurisRegion: false
  },
  {
    name: "Meitei & Kuki-Zo Peoples (Manipur)",
    jurisRegion: false
  },
  {
    name: "Assamese (Ahom Lineage / Assam)",
    jurisRegion: false
  },
  {
    name: "Bodo, Mizo & Tripuri Peoples",
    jurisRegion: false
  },
  {
    name: "Chakma & Jumma Peoples (Chittagong Hill Tracts)",
    jurisRegion: false
  },
  {
    name: "Gorkhas (Gorkhaland)",
    jurisRegion: false
  },
  {
    name: "Eelam Tamils (Tamil Eelam)",
    jurisRegion: false
  },
  {
    name: "Tibetans (Tibet / Bö)",
    jurisRegion: false
  },
  {
    name: "Uyghurs (East Turkestan / Xinjiang)",
    jurisRegion: false
  },
  {
    name: "Southern Mongols (Inner Mongolia)",
    jurisRegion: false
  },
  {
    name: "Hazaras (Hazarajat)",
    jurisRegion: false
  },
  {
    name: "Pamiris (Badakhshan)",
    jurisRegion: false
  },
  {
    name: "Karakalpaks (Karakalpakstan)",
    jurisRegion: false
  },
  {
    name: "Chechens (Chechen Republic of Ichkeria)",
    jurisRegion: false
  },
  {
    name: "Circassians (Adyghe)",
    jurisRegion: false
  },
  {
    name: "Ingush & Dagestani Peoples (Avars, Lezgins, Kumyks, Dargins)",
    jurisRegion: false
  },
  {
    name: "Abkhaz (Abkhazia)",
    jurisRegion: false
  },
  {
    name: "Ossetians (South Ossetia / Alania)",
    jurisRegion: false
  },
  {
    name: "Armenians of Artsakh (Nagorno-Karabakh)",
    jurisRegion: false
  },
  {
    name: "Tatars (Tatarstan) & Bashkirs (Bashkortostan)",
    jurisRegion: false
  },
  {
    name: "Sakha (Yakutia)",
    jurisRegion: false
  },
  {
    name: "Buryats, Tuvans & Kalmyks",
    jurisRegion: false
  },
  {
    name: "Nenets, Khanty, Mansi & Siberian Indigenous Peoples (RAIPON / Aborigen-Forum)",
    jurisRegion: false
  },
  {
    name: "Siraiki & Gilgit-Baltistan Peoples",
    jurisRegion: false
  },
  {
    name: "Karen (Kawthoolei)",
    jurisRegion: false
  },
  {
    name: "Kachin (Jinghpaw & Allied Tribes)",
    jurisRegion: false
  },
  {
    name: "Shan (Tai)",
    jurisRegion: false
  },
  {
    name: "Karenni (Kayah), Chin & Mon Peoples",
    jurisRegion: false
  },
  {
    name: "Arakanese / Rakhine (Arakan)",
    jurisRegion: false
  },
  {
    name: "Rohingya",
    jurisRegion: false
  },
  {
    name: "West Papuans (Melanesian Tribes of Papua)",
    jurisRegion: false
  },
  {
    name: "Acehnese (Aceh)",
    jurisRegion: false
  },
  {
    name: "South Moluccans (Republik Maluku Selatan — RMS)",
    jurisRegion: false
  },
  {
    name: "Dayak Peoples",
    jurisRegion: false
  },
  {
    name: "East Timorese (Timor-Leste)",
    jurisRegion: false
  },
  {
    name: "Bangsamoro / Moro Peoples (13 Islamised Ethnolinguistic Groups)",
    jurisRegion: false
  },
  {
    name: "Igorot (Cordillera Peoples) & Lumad (Mindanao Non-Moro Indigenous)",
    jurisRegion: false
  },
  {
    name: "Patani Malays",
    jurisRegion: false
  },
  {
    name: "Hmong (ChaoFa Resistance)",
    jurisRegion: false
  },
  {
    name: "Montagnards (Degar Peoples)",
    jurisRegion: false
  },
  {
    name: "Khmer Krom & Cham Peoples",
    jurisRegion: false
  },
  {
    name: "Ainu",
    jurisRegion: false
  },
  {
    name: "Ryukyuans (Okinawa / Uchinānchu)",
    jurisRegion: false
  },
  {
    name: "Taiwan Indigenous Peoples",
    jurisRegion: false
  },
  {
    name: "Hong Kong Self-Determination & Localist Movement",
    jurisRegion: false
  },
  {
    name: "Wa & Kokang Peoples (Northern Shan Borderlands)",
    jurisRegion: false
  },
  {
    name: "Māori (Aotearoa — Iwi & Hapū)",
    jurisRegion: false
  },
  {
    name: "Aboriginal & Torres Strait Islander Peoples (250+ Language Nations)",
    jurisRegion: false
  },
  {
    name: "Kanaka Maoli (Native Hawaiians — Kingdom of Hawaiʻi)",
    jurisRegion: false
  },
  {
    name: "Kanak People (Kanaky / New Caledonia)",
    jurisRegion: false
  },
  {
    name: "Bougainvilleans (Autonomous Region of Bougainville)",
    jurisRegion: false
  },
  {
    name: "Chuukese (Chuuk State)",
    jurisRegion: false
  },
  {
    name: "Māʻohi People (French Polynesia / Tahiti Nui)",
    jurisRegion: false
  },
  {
    name: "CHamoru / Chamorro (Guåhan / Guam)",
    jurisRegion: false
  },
  {
    name: "Rotumans (Rotuma)",
    jurisRegion: false
  },
  {
    name: "Banabans (Ocean Island / Rabi)",
    jurisRegion: false
  },
  {
    name: "Palauans, Marshallese & Federated States of Micronesia (Compact Nations)",
    jurisRegion: false
  }
];
