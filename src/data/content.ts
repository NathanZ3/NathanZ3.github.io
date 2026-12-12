/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONTENU DU SITE (hors projets → voir projects.ts)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Tout le texte affiché vit ici. Dans les chaînes, *mot* est rendu en italique
 *  éditorial (Bodoni) — pratique pour mettre un terme en valeur.
 *  `null` = information manquante (listée dans le README).
 */
import type { ImageKey } from './projects'

export const site = {
  firstName: 'Nathan',
  lastName: 'Trichet',
  fullName: 'Nathan Trichet',
  role: 'Gestionnaire IML',
  employer: 'CPAM de la Somme',
  employerLong: 'Caisse Primaire d’Assurance Maladie de la Somme',
  service: 'Service informatique',
  since: 'septembre 2025',
  location: 'Amiens, France',
  timeZone: 'Europe/Paris',
  email: 'nathan.trichet33@gmail.com',
  /**
   * CV en PDF (chemin dans public/). null = liens « CV » masqués partout.
   * Le CV de 2024 n'est pas publié (téléphone, adresse, infos périmées) : déposer un CV à jour dans
   * public/documents/nathan-trichet-cv.pdf puis remettre 'documents/nathan-trichet-cv.pdf' ici.
   */
  cv: null as string | null,
  socials: [
    { label: 'GitHub', href: 'https://github.com/NathanZ3/', handle: '@NathanZ3' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nathan-trichet-413b282bb/', handle: 'nathan-trichet' },
  ],
}

export const hero = {
  kicker: 'Portfolio — Édition 2026',
  title: 'Portfolio',
  tagline: 'Diplômé d’un BTS SIO option SLAM, passionné par les nouvelles technologies, la cybersécurité et l’IA.',
  status: 'Gestionnaire IML · Service informatique de la CPAM de la Somme',
  cta: 'Entrez dans mon univers',
}

/** Grand texte qui se « remplit » au scroll. */
export const manifesto =
  'Diplômé d’un BTS SIO, je travaille depuis septembre 2025 au *service informatique de la CPAM de la Somme* en tant que *gestionnaire IML* : au contact des agents, je les dépanne et j’apprends chaque jour en équipe. Curieux et impliqué, je continue d’évoluer — en particulier en *cybersécurité* et en *intelligence artificielle*.'

export const about = {
  title: 'De l’école au *terrain*.',
  paragraphs: [
    'Depuis septembre 2025, ma passion est devenue mon métier : je suis gestionnaire IML au service informatique de la CPAM de la Somme. En clair, je fais de l’informatique au contact direct des agents : je prends en charge leurs tickets, je cherche d’où vient le problème et je les dépanne, au quotidien.',
    'Ce poste m’a énormément appris, à commencer par le travail en équipe : partager ce que l’on sait, s’appuyer les uns sur les autres, avancer ensemble. Être au contact des agents m’a aussi appris à écouter un besoin et à expliquer les choses simplement — des compétences qu’aucun cours ne remplace vraiment.',
    'L’IA est devenue un outil très puissant dans nos métiers, et je m’en sers beaucoup : pour programmer, pour le réseau, et jusque dans le dépannage, quand je traite les tickets des agents. Bien utilisée — en gardant un œil critique sur ce qu’elle propose —, elle fait gagner un temps précieux. Je me suis d’ailleurs formé à son usage avec la Claude Academy d’Anthropic.',
    'Côté développement aussi, le cap a changé : après les projets d’études du BTS, je conçois aujourd’hui B&R, un logiciel de migration de postes Windows pensé pour un vrai usage, avec ce que cela exige de rapidité et de fiabilité.',
    'Tout a commencé par un intérêt précoce pour la programmation et la cybersécurité. Après un Bac pro Systèmes Numériques (option réseaux), j’ai choisi le BTS SIO — Services Informatiques aux Organisations, option SLAM — au lycée Edouard Gand d’Amiens, obtenu en 2025. J’y ai exploré plusieurs langages : C#, Python et ceux du web (HTML, CSS, JavaScript, PHP).',
    'La cybersécurité reste ma boussole. Je m’initie au pentesting pour comprendre les failles de sécurité de l’intérieur et, à terme, mieux sécuriser mes propres applications. Le cap ne change pas : continuer d’apprendre et construire, pas à pas, une vraie expertise en sécurité informatique — un domaine en constante évolution, et un enjeu majeur pour toutes les organisations.',
  ],
  portrait: {
    src: 'portrait/nathan' as ImageKey,
    alt: 'Portrait de Nathan Trichet, en chemise blanche devant un mur bleu',
  },
  facts: [
    { label: 'Poste', value: 'Gestionnaire IML · CPAM de la Somme, depuis septembre 2025' },
    { label: 'Au quotidien', value: 'Tickets et dépannage des agents, en équipe' },
    { label: 'Diplôme', value: 'BTS SIO option SLAM (2025)' },
    { label: 'Basé à', value: 'Amiens, France' },
    { label: 'Langues', value: 'Français (natif) · Anglais (B1)' },
    { label: 'Hors écran', value: 'Jeux vidéo · Cybersécurité · Musique' },
  ],
  values: [
    { title: 'Curiosité', text: 'J’explore constamment de nouvelles technologies et de nouvelles méthodes — l’IA en tête.' },
    {
      title: 'Adaptabilité',
      text: 'Je m’adapte rapidement aux nouveaux environnements techniques, comme à chaque agent que je dépanne.',
    },
    {
      title: 'Rigueur',
      text: 'J’accorde une attention particulière à la sécurité et à la qualité, dans le code comme dans le dépannage.',
    },
    { title: 'Esprit d’équipe', text: 'Mon poste me l’a appris : on va plus loin à plusieurs, en partageant ce que l’on sait.' },
  ],
}

export const vision = [
  {
    title: 'Technologie',
    text: 'Développer des applications performantes en m’appuyant sur des technologies modernes et adaptées aux besoins réels.',
  },
  {
    title: 'Innovation',
    text: 'Explorer les nouvelles tendances du numérique, comme l’IA, et les mettre au service du travail de tous les jours.',
  },
  { title: 'Impact', text: 'Créer des solutions numériques qui améliorent concrètement le quotidien des utilisateurs.' },
]

export interface JourneyItem {
  date: string
  type: 'Poste' | 'Formation' | 'Stage' | 'Projet' | 'Formation continue'
  title: string
  org: string | null
  place: string | null
  description: string
  current?: boolean
  /** Lien interne optionnel (ex. '/projets/br') : le titre devient cliquable. */
  link?: string
}

/** Du plus récent au plus ancien. */
export const journey: JourneyItem[] = [
  {
    date: 'sept. 2026',
    type: 'Formation continue',
    title: 'Formation IA · Claude Academy',
    org: 'Anthropic',
    place: null,
    description:
      'Montée en compétences sur l’IA générative et le développement assisté par IA : Claude 101, Claude Code 101, capacités et limites de l’IA.',
  },
  {
    date: 'depuis juin 2026',
    type: 'Projet',
    title: 'B&R · migration de postes Windows',
    org: 'Outil interne',
    place: null,
    description:
      'Conception et développement, seul, d’un logiciel qui transfère tout l’environnement d’un utilisateur vers son nouveau PC, en local ou par le réseau. Une cinquantaine de versions, de la v1.1 à la v3.5.',
    link: '/projets/br',
  },
  {
    date: 'sept. 2025 — aujourd’hui',
    type: 'Poste',
    title: 'Gestionnaire IML',
    org: 'CPAM de la Somme',
    place: 'Amiens',
    description:
      'Au sein du service informatique de la Caisse Primaire d’Assurance Maladie de la Somme : prise en charge des tickets et dépannage des agents, en équipe. Un poste au contact des utilisateurs, qui m’a énormément appris.',
    current: true,
  },
  {
    date: 'mai — juin 2024',
    type: 'Stage',
    title: 'Sites web Harmonie',
    org: 'Harmonie Beauté & gîtes Harmonie',
    place: 'Amiens',
    description:
      'Maquette HTML/CSS servant de prototype pour leur futur site, puis modifications des sites WordPress de l’institut et des gîtes de la responsable.',
  },
  {
    date: '2024',
    type: 'Projet',
    title: 'Projet SIO Connect',
    org: 'BTS SIO — Lycée Edouard Gand',
    place: 'Amiens',
    description: 'Plateforme web de mise en relation entre les étudiants du BTS SIO et les anciens diplômés.',
    link: '/projets/sio-connect',
  },
  {
    date: 'oct. — nov. 2023',
    type: 'Stage',
    title: 'Courant basse tension',
    org: 'EPSMD de Prémontré',
    place: 'Prémontré',
    description: 'Programmation de PTI (Protection du Travailleur Isolé) et raccordements téléphone / basse tension.',
  },
  {
    date: 'sept. 2023 — juin 2025',
    type: 'Formation',
    title: 'BTS SIO option SLAM · Diplômé',
    org: 'Lycée Edouard Gand',
    place: 'Amiens',
    description:
      'Services Informatiques aux Organisations, option Solutions Logicielles et Applications Métiers : développement d’applications, bases de données, cybersécurité.',
  },
  {
    date: 'mars — avr. 2023',
    type: 'Stage',
    title: 'Création de site web',
    org: '3AMC',
    place: 'Crécy-au-Mont',
    description: 'Conception d’un site internet marchand avec WordPress.',
  },
  {
    date: 'janv. — fév. 2022',
    type: 'Stage',
    title: 'Montage & réparation PC',
    org: 'Discount Micro 02',
    place: 'Soissons',
    description:
      'Stage de 4 semaines : montage de PC de A à Z, diagnostic et réparation de composants, suppression de virus et remise en état de systèmes d’exploitation.',
  },
  {
    date: 'sept. 2020 — juin 2023',
    type: 'Formation',
    title: 'Bac pro Systèmes Numériques',
    org: 'Lycée professionnel Saint Charles',
    place: 'Chauny',
    description:
      'Option RISC (Réseaux Informatiques et Systèmes Communicants), mention assez bien. Bases de l’électronique, des réseaux et de l’informatique.',
  },
  {
    date: '2015',
    type: 'Formation',
    title: 'Brevet des collèges',
    org: 'Collège Léon Droussent',
    place: 'Coucy-le-Château',
    description: 'Diplôme national du brevet.',
  },
]

export const skills = [
  {
    name: 'Support & dépannage',
    text: 'Prise en charge des tickets, diagnostic et dépannage des agents au quotidien, en équipe avec le service informatique.',
  },
  {
    name: 'HTML / PHP',
    text: 'Bases du HTML et du PHP : structure de pages web (titres, paragraphes, liens, images, formulaires).',
  },
  {
    name: 'CSS',
    text: 'Fondamentaux de la mise en forme : couleurs, polices, marges, flexbox de base pour le responsive.',
  },
  { name: 'JavaScript', text: 'Scripts simples pour rendre une page interactive ou l’animer.' },
  {
    name: 'C#',
    text: 'Applications console et WinForms, concepts fondamentaux de la programmation orientée objet (classes, méthodes, variables).',
  },
  {
    name: 'SQL',
    text: 'Création de tables, requêtes simples (SELECT, INSERT, UPDATE, DELETE), jointures simples.',
  },
  {
    name: 'Python',
    text: 'Des scripts d’automatisation et de manipulation de données jusqu’à une application de bureau complète : B&R, avec une interface PyQt6.',
  },
  {
    name: 'Cybersécurité',
    text: 'Bases de la sécurité informatique et du web, initiation au pentesting et à l’analyse de vulnérabilités, sensibilisation au RGPD.',
  },
  {
    name: 'Réseaux',
    text: 'Conception et simulation de réseaux sous Cisco Packet Tracer, acquises pendant le Bac pro SN (option RISC) et le BTS SIO.',
  },
  {
    name: 'IA · Claude Code',
    text: 'L’IA générative au quotidien — programmation, réseau, aide au dépannage — avec Claude et Claude Code, en connaissant leurs capacités et leurs limites (certifié Claude Academy).',
  },
]

export const skillTags = {
  cyber: { title: 'Intérêts en cybersécurité', items: ['Pentesting', 'Sécurité Web', 'Analyse de vulnérabilités', 'Ethical Hacking'] },
  key: {
    title: 'Compétences clés',
    items: [
      'Support utilisateurs',
      'Travail en équipe',
      'Cybersécurité',
      'Cisco Packet Tracer',
      'HTML',
      'CSS',
      'PHP',
      'SQL',
      'C#',
      'Python',
      'IA / Claude Code',
    ],
  },
}

export const marquee = [
  'Support & dépannage',
  'Cybersécurité',
  'C#',
  'Python',
  'PHP',
  'SQL',
  'JavaScript',
  'Réseaux',
  'IA / Claude Code',
  'HTML / CSS',
]

export interface Certification {
  title: string
  issuer: string
  date: string
  description: string
  url: string | null
}

export const certifications: Certification[] = [
  {
    title: 'Claude 101',
    issuer: 'Claude Academy · Anthropic',
    date: 'sept. 2026',
    description:
      'Prise en main de Claude : usages, bonnes pratiques de rédaction de prompts et intégration de l’IA dans le travail au quotidien.',
    url: 'https://academy.claude.com/verify/efe24dccff70ef76b6e645b2cbf558ba',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Claude Academy · Anthropic',
    date: 'sept. 2026',
    description:
      'Développement assisté par IA avec Claude Code : travailler dans un projet, éditer du code et automatiser des tâches de développement.',
    url: 'https://academy.claude.com/verify/9777e8cc15fa39e2ec982de3fc83fc3c',
  },
  {
    title: 'AI capabilities and limitations',
    issuer: 'Claude Academy · Anthropic',
    date: 'sept. 2026',
    description:
      'Ce que l’IA générative sait faire, ses limites, et comment l’utiliser de façon fiable et responsable.',
    url: 'https://academy.claude.com/verify/59e7913cefd8ed6c01bcddaf5772bde1',
  },
  {
    title: 'Certification Pix',
    issuer: 'Pix · dans le cadre du BTS SIO',
    date: '2025',
    description:
      'Atteste de la maîtrise des compétences numériques essentielles : sécurité informatique, traitement de l’information, collaboration en ligne, culture numérique et production de contenus multimédias.',
    url: null,
  },
  {
    title: 'Atelier RGPD',
    issuer: 'CNIL',
    date: '2023 — 2024',
    description:
      'Obtenue à l’issue d’une formation en ligne : compréhension des principes du RGPD et des bonnes pratiques en matière de protection des données personnelles.',
    url: null,
  },
]

export const afterBts = {
  title: 'Et après le BTS SIO ?',
  subtitle: 'Les opportunités professionnelles qui s’offrent après le diplôme.',
  /** Mon propre choix à la sortie du BTS, affiché sous le sous-titre. */
  note: 'Pour ma part, à la sortie du BTS en 2025 : direction la vie active, au service informatique de la CPAM de la Somme.',
  groups: [
    {
      title: 'Poursuite d’études',
      items: [
        'Licence professionnelle en informatique',
        'Bachelor en développement web ou cybersécurité',
        'École d’ingénieur (sur concours ou dossier)',
        'Master en informatique',
      ],
    },
    {
      title: 'Débouchés pro SLAM',
      items: [
        'Développeur d’applications',
        'Développeur web / mobile',
        'Intégrateur web',
        'Analyste programmeur',
        'Chargé d’études informatiques',
      ],
    },
    {
      title: 'Débouchés pro SISR',
      items: [
        'Administrateur systèmes et réseaux',
        'Technicien d’infrastructure',
        'Technicien support',
        'Responsable cybersécurité',
        'Administrateur cloud',
      ],
    },
    {
      title: 'Secteurs d’activité',
      items: [
        'ESN (Entreprises de Services du Numérique)',
        'Startups technologiques',
        'Services informatiques des entreprises',
        'Administrations et collectivités',
        'Freelance / auto-entrepreneur',
      ],
    },
  ],
  conclusion:
    'Le BTS SIO offre de nombreuses perspectives professionnelles dans un secteur en constante évolution et à forte demande.',
  link: {
    label: 'En savoir plus sur l’Onisep',
    href: 'https://www.onisep.fr/ressources/univers-formation/formations/post-bac/bts-services-informatiques-aux-organisations-option-a-solutions-d-infrastructure-systemes-et-reseaux',
  },
}

export interface VeilleTerm {
  term: string
  text: string
}

export interface VeilleSection {
  title: string
  paragraphs?: string[]
  items?: VeilleTerm[]
}

export const veille = {
  kicker: 'Veille technologique',
  title: 'Le Cloud',
  /** Date de rédaction — absente de l'ancien site (champ vide). */
  date: null as string | null,
  lead:
    'Stockage distant, datacenters, IaaS, PaaS, SaaS : tour d’horizon du cloud computing, de ses avantages, de ses limites et de ses principaux acteurs.',
  image: {
    src: 'veille/cloud-computing' as ImageKey,
    alt: 'Illustration du Cloud Computing',
  },
  sections: [
    {
      title: 'Le cloud, c’est quoi ?',
      paragraphs: [
        'Le terme cloud (« nuage » en anglais), particulièrement dans l’air du temps, recouvre l’ensemble des solutions de stockage distant. Concrètement, vos données, au lieu d’être stockées sur vos disques durs ou vos mémoires, sont disponibles sur des serveurs distants et accessibles par Internet.',
        'Les fournisseurs de services cloud disposent pour cela de gigantesques champs de serveurs de stockage appelés datacenters. Le cloud est aussi souvent appelé cloud computing ou informatique en nuage.',
      ],
    },
    {
      title: 'Les avantages',
      items: [
        { term: 'Le coût', text: 'Le cloud computing élimine la nécessité d’investir dans du matériel et des logiciels.' },
        {
          term: 'La vitesse',
          text: 'La plupart des services de cloud computing sont fournis en libre-service et à la demande. D’énormes ressources de calcul peuvent être mises en œuvre en quelques minutes et en quelques clics, ce qui offre aux entreprises une grande flexibilité et les libère de la pression liée à la planification de la capacité.',
        },
        {
          term: 'La mise à l’échelle mondiale',
          text: 'La mise à l’échelle élastique est l’un des avantages du cloud : il est possible de mettre en œuvre la quantité nécessaire de ressources informatiques — plus ou moins de puissance de calcul, de stockage ou de bande passante — au moment où elles sont nécessaires, là où elles sont nécessaires.',
        },
      ],
    },
    {
      title: 'Les inconvénients',
      items: [
        {
          term: 'L’obligation d’une connexion Internet',
          text: 'Sans connexion Internet, ou avec une connexion insuffisante, l’utilisateur ne peut pas accéder à sa plateforme de travail.',
        },
        {
          term: 'La sécurité',
          text: 'Si la plateforme cloud est externe (non installée sur le réseau interne, ou avec une ouverture vers l’extérieur), elle doit être suffisamment sécurisée pour éviter les risques d’intrusion et de vol de données par piratage.',
        },
      ],
    },
    {
      title: 'Les différents types de cloud',
      items: [
        {
          term: 'Le cloud public',
          text: 'Détenu et exploité par un fournisseur de services cloud tiers, qui propose des ressources de calcul — serveurs, stockage — via Internet.',
        },
        {
          term: 'Le cloud privé',
          text: 'L’ensemble des ressources cloud utilisées de façon exclusive par une entreprise ou une organisation.',
        },
        {
          term: 'Le cloud hybride',
          text: 'Regroupe clouds publics et privés, liés par une technologie qui leur permet de partager des données et des applications.',
        },
      ],
    },
    {
      title: 'Les différents types de services',
      items: [
        {
          term: 'IaaS — Infrastructure as a Service',
          text: 'La catégorie la plus connue. Vous louez une infrastructure informatique (serveurs, machines virtuelles, stockage, réseaux, systèmes d’exploitation) auprès d’un fournisseur de services cloud, avec un paiement à l’utilisation.',
        },
        {
          term: 'PaaS — Platform as a Service',
          text: 'Des services cloud qui offrent un environnement à la demande pour développer, tester, fournir et gérer des applications logicielles. Le PaaS permet aux développeurs de créer rapidement des applications web ou mobiles sans se préoccuper de la configuration ni de la gestion de l’infrastructure (serveurs, stockage, réseau, bases de données).',
        },
        {
          term: 'SaaS — Software as a Service',
          text: 'Une méthode de diffusion d’applications logicielles via Internet, à la demande et en général sur abonnement.',
        },
      ],
    },
    {
      title: 'Les fournisseurs selon les types',
      items: [
        { term: 'IaaS', text: 'Amazon / IBM / HP / Oracle / VMware' },
        { term: 'PaaS', text: 'Microsoft / IBM / Oracle / VMware / OVH' },
        { term: 'SaaS', text: 'Microsoft / IBM / Google / Amazon' },
      ],
    },
    {
      title: 'Conclusion',
      paragraphs: [
        'Le cloud est une innovation récente. Il accroît l’efficacité et la souplesse des sociétés : il permet de travailler à plusieurs sans contrainte (technique, horaire, géographique…), de gérer à la carte les logiciels et donc les fonctionnalités utilisées, de ne plus s’occuper de tâches techniques longues, compliquées et contraignantes, de gagner du temps en limitant les ressaisies — et surtout de faire des économies.',
        'Le cloud a pour objectif de décharger l’utilisateur des problématiques serveur et de lui permettre de disposer de ses données et de ses outils où qu’il soit, dès qu’il a une connexion Internet.',
        'Il n’est cependant pas sans faille. L’ONG Greenpeace dénonce, dans son rapport 2010 sur l’impact écologique du secteur informatique, les impacts négatifs de l’informatique en nuage. Pour Richard Stallman, à l’origine du projet GNU, l’informatique dans le nuage « est un piège » : les utilisateurs perdent le contrôle de leurs applications — il y voit un concept publicitaire sans intérêt. Pour Larry Ellison, fondateur d’Oracle, le cloud est un phénomène de mode.',
      ],
    },
  ] satisfies VeilleSection[],
  keywords: ['Cloud Computing', 'IaaS', 'PaaS', 'SaaS', 'Cloud public', 'Cloud privé', 'Cloud hybride', 'Datacenter'],
  players: ['AWS (Amazon Web Services)', 'Microsoft Azure', 'Google Cloud Platform', 'IBM Cloud', 'Oracle Cloud', 'OVHcloud'],
  sources: [
    {
      publisher: 'Le Monde Informatique',
      title: 'Le serverless cartonne sur AWS, Azure et GCP',
      href: 'https://www.lemondeinformatique.fr/actualites/lire-le-serverless-cartonne-sur-aws-azure-et-gcp-83117.html',
    },
    {
      publisher: 'Le Monde Informatique',
      title: 'SAP renonce à sa préférence S4 HANA sur Azure',
      href: 'https://www.lemondeinformatique.fr/actualites/lire-sap-renonce-a-sa-preference-s4-hana-sur-azure-83129.html',
    },
    {
      publisher: 'Le Monde Informatique',
      title: 'AWS rend Redshift ML disponible pour tous',
      href: 'https://www.lemondeinformatique.fr/actualites/lire-aws-rend-redshift-ml-disponible-pour-tous-83097.html',
    },
    {
      publisher: 'Le Monde Informatique',
      title: 'Avec OnCloud, Bouygues Telecom Entreprises tente en solo l’aventure du cloud de confiance',
      href: 'https://www.lemondeinformatique.fr/actualites/lire-avec-oncloud-bouygues-telecom-entreprises-tente-en-solo-l-aventure-du-cloud-de-confiance-83116.html',
    },
    {
      publisher: 'Le Monde Informatique',
      title: 'Databricks renforce sa gouvernance de données et sa gestion des modèles ML',
      href: 'https://www.lemondeinformatique.fr/actualites/lire-databricks-renforce-sa-gouvernance-de-donnees-et-sa-gestion-des-modeles-ml-83093.html',
    },
    {
      publisher: 'IT for Business',
      title: 'Capgemini et Orange s’associent pour créer un cloud de confiance à la sauce Microsoft',
      href: 'https://www.itforbusiness.fr/capgemini-et-orange-sassocient-pour-creer-un-cloud-de-confiance-a-la-sauce-microsoft-43433',
    },
    {
      publisher: 'IT for Business',
      title: 'Un état des lieux de l’open source en France',
      href: 'https://www.itforbusiness.fr/un-etat-des-lieux-de-lopen-source-en-france-43661',
    },
  ],
}

export const footer = {
  signature: 'Conçu avec passion et créativité',
}
