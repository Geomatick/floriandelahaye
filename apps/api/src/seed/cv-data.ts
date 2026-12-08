/**
 * Contenu du CV (version de novembre 2026) et des publications.
 * Ce fichier est la source de vérité : `npm run db:seed` (et chaque déploiement)
 * réécrit les tables correspondantes à partir de lui.
 *
 * Données volontairement absentes du site public : date de naissance, adresse,
 * téléphone et coordonnées des personnes de référence.
 */
import type { PublicationCategory } from '../generated/prisma/enums.js';

export const profile = {
  fullName: 'Florian DELAHAYE',
  headline: 'Docteur en géographie — Expert SIG, télédétection et imagerie aérienne',
  summary:
    "Docteur en géographie, spécialiste des systèmes d'information géographique (SIG) et de la télédétection, " +
    "j'accompagne depuis 2009 institutions publiques, bailleurs internationaux et entreprises sur toute la chaîne " +
    "géomatique : de l'acquisition (satellite, drone, terrain) à la diffusion web, en passant par les bases de " +
    'données géographiques et la production cartographique automatisée. Président de la SAS GEOMAZONE depuis 2021 et ' +
    'de la SAS KERZATA, éditeur de plateformes SaaS B2B, depuis 2026 ; consultant indépendant en géomatique depuis 2017, ' +
    "j'ai été consultant de la Banque mondiale de 2020 à 2026.",
  location: 'Morbihan (Bretagne), France',
  email: 'contact@geomazone.com',
  linkedinUrl: 'https://www.linkedin.com/in/florian-delahaye-017514105/',
  companyName: 'SAS GEOMAZONE',
  companyUrl: 'https://geomazone.com',
  blogUrl: 'https://www.geomatick.com',
  yearsOfExperience: 17,
};

export const experiences = [
  {
    period: 'Depuis 04/2026',
    location: 'Erdeven (Morbihan, France)',
    organization: 'SAS KERZATA — éditeur de plateformes SaaS B2B',
    role: 'Président fondateur',
    current: true,
    summary:
      "Conception, édition et exploitation de plateformes SaaS B2B : données en temps réel et automatisation des flux métier.",
    highlights: [
      "NoteUrba (noteurba.fr) : notes de renseignements d'urbanisme pour toute parcelle cadastrale en France, à partir du " +
        "Géoportail de l'urbanisme, du cadastre et des bases de l'État.",
      'Architecture, développement et hébergement des plateformes sur serveurs en France.',
    ],
  },
  {
    period: 'Depuis 2021',
    location: 'Erdeven (Morbihan, France)',
    organization: "SAS GEOMAZONE — société de services et d'ingénierie géomatique",
    role: 'Président fondateur',
    current: true,
    summary:
      "Infrastructures de données géographiques ouvertes, traitement d'imagerie satellitaire, apprentissage automatique au " +
      'service des territoires et formations SIG.',
    highlights: [
      'Agrément Crédit d’Impôt Innovation (2026-2030).',
      'Organisme de formation enregistré (n° 53561036756).',
    ],
  },
  {
    period: '2025',
    location: 'Mauritanie',
    organization: 'Banque mondiale',
    role: 'Consultant géomaticien',
    current: false,
    summary: "Appui à l'analyse spatiale du Registre social de Mauritanie.",
    highlights: ['Intégration et géoréférencement des données du registre, analyses spatiales et production cartographique.'],
  },
  {
    period: '03/2020 – 06/2026',
    location: 'Cap-Vert',
    organization: 'Banque mondiale',
    role: 'Consultant géomaticien',
    current: false,
    summary: "Appui à l'Institut national de gestion du territoire (INGT).",
    highlights: [
      "Mise en place de l'infrastructure de données géographiques (IDG) de l'INGT sur des solutions libres.",
      "Appui à l'exploitation des données géographiques pour les thématiques agricoles, les risques et l'urbanisme.",
      "Accompagnement et formation des équipes de l'INGT.",
    ],
  },
  {
    period: '2019 – 2024',
    location: 'Guinée-Bissau',
    organization: 'Association Univers-Sel',
    role: 'Consultant SIG et télédétection',
    current: false,
    summary:
      'Programmes DEDURAM, DEDURAM II (AFD) et Ianda Guiné Arrus / ProGB (Union européenne, 11e FED) : ' +
      'agriculture de mangrove, restauration des écosystèmes, résilience climatique.',
    highlights: [
      'Formation Drone-SIG sur site (Bissau, 5 jours) : télépilotage, vols automatiques, traitement OpenDroneMap et QGIS.',
      'Conception et administration du SIG et de la base PostgreSQL/PostGIS du suivi-évaluation : géolocalisation de ' +
        "l'ensemble des données, calcul automatisé des indicateurs, cartographies et atlas.",
      "Analyse de l'occupation du sol des rizières à partir d'images satellitaires et d'images drone ; appui à la vérification terrain.",
      'Formation et accompagnement à distance des animateurs et cadres des ONG du consortium (QGIS, PostGIS, drone) ; ' +
        'productions cartographiques agricoles et foncières automatisées.',
    ],
  },
  {
    period: '11/2021 – 01/2022',
    location: 'Mauritanie (Gorgol, Guidimakha)',
    organization: 'Association GRDR',
    role: 'Consultant principal (équipe de 2 consultants)',
    current: false,
    summary:
      "Programmes SAP3C2, DECLIC et GITE : protocole de suivi de la dynamique d'occupation des sols par images drone, " +
      'pour l’évaluation des aménagements de gestion des ressources naturelles (avant / après).',
    highlights: [
      'Guide méthodologique de traitement et d’analyse des données drone (orthophotographies, MNT/MNE, analyses diachroniques).',
      'Note opérationnelle de pilotage (Mavic 2 Pro) et d’acquisition d’images géoréférencées ; photothèque structurée.',
      "Formation de l'équipe au télépilotage (sur site) et aux traitements ODM, ArcGIS et QGIS (à distance, hors connexion).",
    ],
  },
  {
    period: 'Depuis 2021',
    location: 'Mayotte (France)',
    organization: "Communes de Mamoudzou, Acoua, Ouangani, Bouéni, Pamandzi, M'tsangamouji",
    role: 'Chef de projet SIG',
    current: true,
    summary: null,
    highlights: [
      'WebSIG communaux et bases PostGIS (cadastre, adressage, suivi de projets), cartographie de terrain.',
      'Formation des agents municipaux aux serveurs cartographiques.',
    ],
  },
  {
    period: 'Depuis 2023',
    location: 'France',
    organization: 'Établissement public foncier PACA',
    role: 'Expert SIG',
    current: true,
    summary: null,
    highlights: [
      'Construction puis maintenance du SIG foncier (PostgreSQL/PostGIS, QGIS Server / Lizmap) ; titulaire du marché de maintenance depuis 2025.',
    ],
  },
  {
    period: 'Depuis 2020',
    location: 'France',
    organization: "SAS KARTHEO (bureau d'études en urbanisme)",
    role: 'Expert SIG',
    current: true,
    summary: null,
    highlights: [
      'Diagnostics socio-environnementaux et fonciers pour des PLU(i) et SCoT : traitements agricoles, risques, urbanisme et foncier.',
      "Télédétection des zones humides : cartographie et caractérisation à partir d'images satellitaires.",
      'Conception de la plateforme cartographique Karthesys et de son IDG.',
    ],
  },
  {
    period: 'Depuis 2017',
    location: 'France, Sénégal',
    organization:
      'Airbus Defence and Space, Orange Sonatel, Le Monde, DREAL Grand-Est, ministère de la Transition écologique, ENSG-IGN, ESIPE',
    role: 'Formateur',
    current: true,
    summary: null,
    highlights: [
      'Formations QGIS, PostgreSQL/PostGIS, serveurs cartographiques et télédétection pour des publics techniques et non spécialistes ; enseignement en école d’ingénieurs.',
    ],
  },
  {
    period: '08/2017 – 2021',
    location: 'France',
    organization: 'Geomatick (consultant indépendant) — Algoé, Adéquation, Elanos, Circom',
    role: 'Consultant géomaticien',
    current: false,
    summary: null,
    highlights: [
      "Bases de données géographiques massives (300 à 800 Go) et automatisation d'indicateurs territoriaux (foncier, environnement, agriculture) ; webSIG.",
    ],
  },
  {
    period: '09/2014 – 02/2017',
    location: 'France',
    organization: "Bureau d'études E3C / Safer Champagne-Ardenne",
    role: 'Cadre géomaticien',
    current: false,
    summary: null,
    highlights: ["Développement du SIG régional et d'un webSIG ; études foncières, agricoles et environnementales."],
  },
  {
    period: '07/2013 – 07/2014',
    location: 'France',
    organization: "Conservatoire d'espaces naturels de Poitou-Charentes",
    role: 'Chargé de mission bases de données et SIG',
    current: false,
    summary: null,
    highlights: ['Développement du SIG régional des espaces naturels et des bases de données naturalistes.'],
  },
  {
    period: '10/2009 – 04/2013',
    location: 'France, Brésil',
    organization: 'LETG-Rennes-COSTEL (CNRS) et INPE',
    role: 'Doctorant',
    current: false,
    summary: null,
    highlights: [
      "Base de données environnementales à l'échelle du bassin amazonien ; correction automatisée des estimations satellitaires des précipitations ; cartographie des régions vulnérables aux aléas climatiques.",
      'Programme DURAMAZ : indicateurs de durabilité socio-économiques et environnementaux.',
    ],
  },
];

export const education = [
  {
    period: '2009 – 2013',
    institution:
      'Université Rennes 2 — laboratoire LETG-Rennes-COSTEL (UMR CNRS 6554) et Institut national de recherches spatiales (INPE, Brésil)',
    degree: 'Doctorat de géographie (télédétection et SIG), mention Très Honorable',
    details:
      "Thèse : « Analyse comparative des différents produits satellitaires d'estimation des précipitations pour une meilleure gestion des ressources en eau en Amazonie brésilienne ».",
  },
  {
    period: '2009',
    institution: 'Université Rennes 2, co-habilitation Agrocampus Ouest',
    degree: 'Master Télédétection, Analyse Spatiale, Environnement (TASE), mention Bien',
    details: null,
  },
  {
    period: null,
    institution: "Direction générale de l'aviation civile (France)",
    degree: 'Certificat de télépilote de drone (scénarios professionnels)',
    details: null,
  },
];

export const skills = [
  {
    name: 'Télédétection et imagerie aérienne',
    items: [
      'ENVI, IDRISI, Orfeo ToolBox (OTB), GRASS GIS, QGIS',
      'Classification, indices de végétation, détection de changements',
      'Imagerie Sentinel / Landsat et très haute résolution',
      'Acquisition par drone : vols automatiques et manuels (DJI Phantom 4, Mavic 2 Pro)',
      'Photogrammétrie OpenDroneMap et Pix4Dmapper : orthophotographies, MNE/MNT, nuages de points',
    ],
  },
  {
    name: 'SIG et cartographie',
    items: ['ArcGIS, QGIS, MapInfo, GeoConcept', 'Analyse spatiale, géostatistiques', 'Atlas et production cartographique automatisée'],
  },
  {
    name: 'Bases de données et IDG',
    items: [
      'PostgreSQL / PostGIS (bases de plusieurs centaines de Go)',
      'GeoServer, MapServer, QGIS Server / Lizmap',
      'Flux OGC (WMS, WFS, WMTS), catalogage et diffusion',
    ],
  },
  {
    name: 'Programmation et automatisation',
    items: ['Python, SQL, R, GDAL/OGR, Shell', 'WebSIG et tableaux de bord : OpenLayers, Leaflet, MapLibre'],
  },
  {
    name: 'Collecte terrain',
    items: [
      'Relevés sous QField et KoboToolbox, relevés GPS',
      "Protocoles d'acquisition, photothèques structurées, contrôle qualité des données",
      'Développement d’applications mobiles de collecte à la carte',
    ],
  },
  {
    name: 'Renforcement des capacités',
    items: [
      "Formation des équipes d'institutions publiques et privées sur l'ensemble de la chaîne de traitements géomatiques",
      "De la mise en place d'infrastructures SIG interopérables jusqu'à la production cartographique",
    ],
  },
];

export const languages = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'Courant (lu, parlé, écrit)' },
  { name: 'Portugais', level: 'Courant (lu, parlé, écrit)' },
  { name: 'Espagnol', level: 'Intermédiaire' },
];

export const extras = [
  {
    title: 'Expérience internationale',
    content:
      'Mauritanie (2021-2022 avec le GRDR, Gorgol et Guidimakha ; 2025 avec la Banque mondiale) · Guinée-Bissau (2019-2024, ' +
      'Univers-Sel, programmes DEDURAM, DEDURAM II et ProGB, missions sur place) · Cap-Vert (2020-2026, Banque mondiale, INGT) · ' +
      'Sénégal (2023, Orange Sonatel, formations SIG).',
  },
  {
    title: 'Enseignement',
    content:
      'Serveurs de données cartographiques (ENSG-IGN, 2025-2026) ; serveurs cartographiques et analyse spatiale (ESIPE, depuis 2023) ; ' +
      'télédétection (Université Rennes 2, 2009-2010).',
  },
  {
    title: 'Communauté et organisations professionnelles',
    content:
      'Fondateur de la communauté en ligne Geomatick (depuis 2016, plus de 800 utilisateurs et 1 900 abonnés) ; co-modérateur du ' +
      'portail francophone de la géomatique GeoRezo (2017-2019). Organisme de formation enregistré (SAS GEOMAZONE, n° 53561036756).',
  },
  { title: 'Divers', content: 'Permis B ; mobilité internationale.' },
];

type PublicationSeed = {
  category: PublicationCategory;
  year: number;
  authors: string;
  title: string;
  venue: string | null;
  url: string | null;
};

export const publications: PublicationSeed[] = [
  {
    category: 'JOURNAL',
    year: 2015,
    authors: 'Delahaye F., Kirstetter P.E., Dubreuil V., Machado L.A.T., Vila D.',
    title: 'A consistent gauge database for daily rainfall analysis over the Legal Brazilian Amazon',
    venue: 'Journal of Hydrology, pp. 292-304',
    url: 'https://www.sciencedirect.com/science/article/pii/S0022169415002619',
  },
  {
    category: 'JOURNAL',
    year: 2015,
    authors: 'Debortoli N., Dubreuil V., Delahaye F., Henke C., Saito C., Fetter R., Rodrigues Filho S.',
    title: 'Rainfall Patterns in the Southern Amazon: a chronological perspective (1970-2010)',
    venue: 'Climatic Change 130(2), pp. 1-20',
    url: 'https://link.springer.com/article/10.1007/s10584-015-1415-1',
  },
  {
    category: 'JOURNAL',
    year: 2012,
    authors: 'Debortoli N., Dubreuil V., Delahaye F., Rodrigues Filho S.',
    title: 'Análise Temporal do Período Chuvoso na Amazônia Meridional Brasileira (1971-2010) (REDE CLIMA)',
    venue: 'Revista GeoNorte, v. 1, pp. 382-394',
    url: null,
  },
  {
    category: 'JOURNAL',
    year: 2010,
    authors: 'Oliveira N., Jacq C., Dolci M., Delahaye F.',
    title: 'Desenvolvimento Sustentável e Sistemas Agroflorestais na Amazônia matogrossense',
    venue: 'CONFINS, n°10',
    url: 'https://journals.openedition.org/confins/6778',
  },
  {
    category: 'INTERNATIONAL_CONFERENCE',
    year: 2012,
    authors: 'Debortoli N., Dubreuil V., Delahaye F., Rodrigues Filho S.',
    title: 'Análise Temporal do Período Chuvoso na Amazônia Meridional (1971-2010) (REDE CLIMA)',
    venue: 'X Simpósio Brasileiro de Climatologia Geográfica, Manaus : A Amazônia no Cenário Global do Clima, 2012',
    url: null,
  },
  {
    category: 'INTERNATIONAL_CONFERENCE',
    year: 2012,
    authors: 'Delahaye F., Dubreuil V., Machado L.A.T.',
    title:
      "Influence des surfaces terrestres sur l'erreur d'estimation des précipitations quotidiennes par satellite en Amazonie brésilienne",
    venue: "XXVe colloque de l'Association Internationale de Climatologie, Grenoble. Actes du XXVe colloque de l'AIC, p. 213-218",
    url: null,
  },
  {
    category: 'INTERNATIONAL_CONFERENCE',
    year: 2011,
    authors: 'Delahaye F., Dubreuil V., Machado L.A.T.',
    title: 'Controle de qualidade dos dados diários de chuva na Amazônia Legal brasileira (1998-2009)',
    venue: 'IV Simpósio Internacional de Climatologia, João Pessoa : SBMET, p. 1-5',
    url: null,
  },
  {
    category: 'INTERNATIONAL_CONFERENCE',
    year: 2011,
    authors: 'Delahaye F., Dubreuil V., Machado L.A.T.',
    title: 'Analyse comparative des données pluviométriques in-situ vs TRMM3B42(v6) pendant la saison des pluies au Mato Grosso',
    venue: "XXIVe Colloque de l'Association Internationale de Climatologie, Rovereto : AIC, p. 171-176",
    url: 'https://shs.hal.science/halshs-00623698',
  },
  {
    category: 'INTERNATIONAL_CONFERENCE',
    year: 2010,
    authors: 'Delahaye F., Dubreuil V., Machado L.A.T.',
    title: 'Análise geostástica das precipitações mensais na Amazônia brasileira',
    venue: 'IX Simpósio Brasileiro de Climatologia Geográfica, Fortaleza : ABClima, p. 1-14',
    url: null,
  },
  {
    category: 'INTERNATIONAL_CONFERENCE',
    year: 2010,
    authors: 'Delahaye F., Dubreuil V., Machado L.A.T.',
    title: 'Analyse géostatistique des précipitations en Amazonie Brésilienne',
    venue: "XXIIIe Colloque de l'Association Internationale de Climatologie, Rennes : COSTEL, v. 23, p. 167-172",
    url: null,
  },
  {
    category: 'NATIONAL_CONFERENCE',
    year: 2010,
    authors: 'Dubreuil V., Arvor D., Funatsu B., Delahaye F., Debortoli N.',
    title: 'Climat et occupation du sol par télédétection au Mato Grosso (Amazonie brésilienne)',
    venue:
      'Actes du colloque « Climat et Occupation du sol » de la Commission « Climat et Société » du Comité National Français de Géographie, Poitiers, mars 2010, p. 85-117',
    url: 'https://shs.hal.science/halshs-00578304',
  },
  {
    category: 'BOOK_CHAPTER',
    year: 2010,
    authors: 'Dubreuil V., Nédélec V., Arvor D., Delahaye F., Munhoz R., Mitouard S.',
    title: 'Treize terrains d’enquête : Projets AJOPAM, Ouro Verde et Sorriso Vivo',
    venue: "In : Le Tourneau F.M. & Droulers M. (dir.), L'Amazonie brésilienne et le développement durable, Belin, 2010, p. 73-174",
    url: 'https://www.amazon.fr/dp/270115877X',
  },
  {
    category: 'REPORT',
    year: 2013,
    authors: 'Delahaye F.',
    title: 'Analyse comparative des différents produits satellitaires d’estimation des précipitations en Amazonie brésilienne',
    venue:
      "Thèse de Doctorat en Géographie, Université de Haute Bretagne, sous la codirection de Dubreuil V. (LETG-Rennes-COSTEL) et Machado L.A.T. (Institut brésilien des Recherches Spatiales)",
    url: 'https://theses.hal.science/tel-00824885',
  },
  {
    category: 'REPORT',
    year: 2009,
    authors: 'Delahaye F., Dubreuil V., Nédélec V., Munhoz R., Arvor D.',
    title: 'Analyse du programme de développement durable Proambiente à Juina-MT',
    venue: 'Rapport de mission de terrain, programme de recherche DURAMAZ',
    url: 'https://shs.hal.science/halshs-00422609',
  },
  {
    category: 'REPORT',
    year: 2009,
    authors: 'Delahaye F.',
    title:
      "Analyse d'un programme de développement durable à Juina en Amazonie Matogrossense, par le suivi des dynamiques d'occupation des sols par télédétection (images Landsat et C-bers) et par enquêtes biogéographiques",
    venue: 'Mémoire de Master II, Université de Haute Bretagne, programme de recherche DURAMAZ, 48 p.',
    url: null,
  },
  {
    category: 'REPORT',
    year: 2009,
    authors:
      'Dubreuil V., Debortoli N., Lindoso D., Durieux L., Nédélec V., Arvor D., Delahaye F., Munhoz R., Rodrigues Filho S., Bursztyn M.',
    title: 'Percepções ao longo da BR 163 e no Noroeste do Mato Grosso : Sorriso, Alta Floresta, Juina',
    venue: 'Rapport de mission de terrain (juillet 2008, Mato Grosso), programmes de recherche DURAMAZ et LUPIS',
    url: 'https://shs.hal.science/halshs-00421854',
  },
];
