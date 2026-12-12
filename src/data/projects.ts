/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROJETS — fichier unique, modifiable sans toucher aux composants.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Ajouter un projet :
 *   1. Déposer les images dans assets/originals/projects/<slug>/ (cover.png, 01.png, …)
 *   2. Lancer `npm run images` (génère AVIF/WebP + met à jour le manifest typé)
 *   3. Copier un objet ci-dessous, changer le slug et les textes. C'est tout :
 *      la carte de la page d'accueil et la page /projets/<slug> sont générées.
 *
 *  Conventions :
 *   - `null` = information manquante → affichée comme « à préciser » / masquée,
 *     et listée dans le README (section « Informations manquantes »).
 *   - Les clés d'images (`src`) sont vérifiées par TypeScript : une faute de frappe
 *     casse le build au lieu de casser le site.
 */
import type manifest from './images.generated.json'

export type ImageKey = keyof typeof manifest

export interface ProjectImage {
  src: ImageKey
  alt: string
}

export interface ProjectSection {
  title: string
  paragraphs: string[]
}

/** 'pro' = réalisé une fois en poste ; 'etudes' = projet d'études (BTS SIO). */
export type ProjectKind = 'pro' | 'etudes'

/**
 * Les deux familles de projets : la page d'accueil les présente en deux groupes
 * (dans cet ordre), et chaque carte / page projet affiche l'étiquette `badge`.
 */
export const projectKinds: Record<ProjectKind, { badge: string; title: string; period: string; intro: string }> = {
  pro: {
    badge: 'Projet professionnel',
    title: 'En poste',
    period: 'Depuis 2025',
    intro: 'Nés de besoins réels rencontrés en poste : des outils pensés pour le terrain, avec une exigence de fiabilité.',
  },
  etudes: {
    badge: 'Projet d’études',
    title: 'Pendant mes études',
    period: 'BTS SIO · 2023 — 2025',
    intro:
      'Réalisés dans le cadre de mon BTS SIO, avant mon premier poste. Ils posent mes bases… et montrent le chemin parcouru depuis.',
  },
}

export interface Project {
  slug: string
  title: string
  /** Famille du projet : 'pro' ou 'etudes' (voir projectKinds). */
  kind: ProjectKind
  year: string
  /** Type de projet, affiché en étiquette. */
  category: string
  /** Cadre de réalisation. */
  context: string
  /** Composition de l'équipe (null = non précisé). */
  team: string | null
  /** Rôle personnel en une ligne (null = non précisé). */
  role: string | null
  /** Accroche courte, utilisée sur la carte de la page d'accueil. */
  summary: string
  /** Paragraphes de présentation (page projet). */
  description: string[]
  /** Blocs rédactionnels supplémentaires : « Mon rôle », « Mon approche », « Conclusion »… */
  sections: ProjectSection[]
  features: string[]
  stack: string[]
  cover: ProjectImage
  gallery: ProjectImage[]
  links: {
    /** Démo en ligne (null = aucune démo publique). */
    live: string | null
    /** Code source (null = non publié). */
    source: string | null
    sourceLabel?: string
    /** Mention affichée à la place des liens (ex. logiciel privé, non distribué). */
    note?: string
  }
}

export const projects: Project[] = [
  {
    slug: 'br',
    title: 'B&R',
    kind: 'pro',
    year: '2026',
    category: 'Logiciel Windows (Python)',
    context: 'Outil interne — Pôle Maintenance',
    team: 'Projet individuel',
    role: 'Conception, développement, tests et évolutions, de la v1.1 à la v3.5',
    summary:
      'Un logiciel de migration de postes Windows : il emporte tout l’environnement d’un utilisateur — fichiers, navigateurs, Outlook, imprimantes, réglages — sur un SSD externe et le restaure sur son nouveau PC, en local ou par le réseau.',
    description: [
      'Changer le PC d’un utilisateur, c’est d’habitude une longue liste de gestes à la main : recopier ses dossiers, retrouver ses favoris et ses mots de passe, rattacher ses archives Outlook, remettre ses lecteurs réseau, ses imprimantes, son fond d’écran… B&R fait tout cela en une seule opération.',
      'Le technicien branche le SSD qui porte à la fois le logiciel et les sauvegardes, exporte le profil depuis l’ancien poste, puis l’importe sur le nouveau. Si l’ancien PC est en panne, B&R lit directement son disque branché en USB ; si le poste est à distance, il récupère ses données par le réseau, sans se déplacer.',
      'Résultat : un changement de poste bien plus rapide, et surtout fiable. L’utilisateur retrouve son environnement de travail, et tout élément qui n’a pas pu être copié est signalé noir sur blanc.',
    ],
    sections: [
      {
        title: 'Pourquoi c’est rapide',
        paragraphs: [
          'Les fichiers déjà à jour (même taille, même date) ne sont pas recopiés : relancer une sauvegarde ne transfère que ce qui a changé.',
          'Sur le réseau, la copie se fait en plusieurs flux parallèles. L’interface reste fluide même pendant la copie de dizaines de milliers de fichiers, avec des compteurs et un journal qui avancent en direct.',
          'Aucune installation : B&R tourne directement depuis le SSD, et rien n’est installé sur le poste distant.',
        ],
      },
      {
        title: 'Pourquoi c’est stable',
        paragraphs: [
          'Pas de « faux OK » : chaque échec est compté, expliqué et journalisé. Une copie interrompue (SSD débranché, poste qui quitte le réseau, disque plein) s’arrête proprement, et la sauvegarde est marquée « incomplète » au lieu d’être annoncée réussie.',
          'Les données sont protégées à chaque étape : l’export distant ne modifie jamais le poste récupéré, aucun mot de passe n’est demandé ni conservé, les clés de chiffrement sont ajoutées à celles du nouveau poste sans jamais les remplacer, et le logiciel prévient si le SSD n’est pas chiffré par BitLocker.',
          'Un journal détaillé de chaque opération et un historique des migrations permettent de savoir exactement ce qui a été fait, sur quel poste et quand.',
        ],
      },
      {
        title: 'Comment je l’ai construit',
        paragraphs: [
          'Développé seul en Python, avec une interface PyQt6, et compilé en exécutable Windows avec PyInstaller. Tout ce qui touche au système (registre, chiffrement DPAPI, réseau, outils Windows) passe par la bibliothèque standard, sans dépendance supplémentaire.',
          'Le projet a démarré en juin 2026 sous le nom Hermes, est devenu Migralis puis B&R, et compte aujourd’hui une cinquantaine de versions et environ 26 000 lignes de Python. En grandissant, le fichier unique du départ a été découpé en modules (interface, moteurs de copie, registre, journaux…), couvert par près de 60 scripts de test et passé au crible d’audits de code (sécurité, robustesse, concurrence) menés avec Claude Code.',
        ],
      },
    ],
    features: [
      'Exportation et importation du profil complet d’un utilisateur',
      'Récupération depuis le disque d’un PC en panne, branché en USB',
      'Export et import à distance par le réseau, sans se déplacer',
      'Sélection distante : ne copier que les dossiers choisis d’un poste',
      'Firefox et Edge : favoris et mots de passe',
      'Outlook : archives .pst rattachées automatiquement, modèles et dictionnaire Office',
      'Lecteurs réseau, imprimantes (dont celle par défaut) et profils Wi-Fi',
      'Fond d’écran, clavier, épingles, accès rapide, Sticky Notes et OneNote',
      'Gestion des sauvegardes : recherche, restauration à la carte, suppression',
      'Bilan détaillé, journal de chaque opération et historique des migrations',
    ],
    stack: ['Python 3.13', 'PyQt6', 'PyInstaller', 'API Windows (ctypes, winreg)', 'PowerShell', 'Git'],
    cover: {
      src: 'projects/br/cover',
      alt: 'Interface de B&R, page Exportation : choix du disque source et de l’utilisateur à sauvegarder, compteurs et journal (données de démonstration)',
    },
    gallery: [
      {
        src: 'projects/br/01',
        alt: 'Page Importation de B&R : choix de la sauvegarde à restaurer et de l’utilisateur destination (données de démonstration)',
      },
      {
        src: 'projects/br/02',
        alt: 'Page Export distant de B&R : saisie du nom du poste et vérification de son accessibilité, sans mot de passe',
      },
      {
        src: 'projects/br/03',
        alt: 'Fenêtre Gestion des sauvegardes de B&R : recherche, ouverture du dossier, restauration à la carte et suppression (données de démonstration)',
      },
    ],
    links: {
      live: null,
      source: null,
      note: 'Logiciel privé, à usage interne : ni code source ni téléchargement publics.',
    },
  },
  {
    slug: 'impradistance',
    title: 'ImprADistance',
    kind: 'pro',
    year: '2026',
    category: 'Application Windows (C# / WPF)',
    context: 'Outil interne — service informatique',
    team: 'Projet individuel',
    role: 'Conception, développement et tests, de la v1.0 à la v2.0 en une semaine',
    summary:
      'Une application pour les techniciens : installer, retirer et dépanner à distance les imprimantes d’un poste — sans prendre la main sur la session de l’agent ni se déplacer.',
    description: [
      'Le technicien saisit le nom ou l’adresse IP d’un poste : ImprADistance vérifie qu’il est joignable et qu’on y a les droits, puis affiche la session ouverte et l’état de chaque imprimante du serveur d’impression — installée pour le poste, visible dans la session de l’agent, ou non.',
      'Il coche les imprimantes voulues et les installe ou les retire en une fois. Les commandes s’exécutent sur le poste lui-même, avec son compte système, par des tâches planifiées temporaires.',
      'L’outil sert aussi au dépannage : imprimantes réseau ajoutées par leur adresse IP, page de test, lecture et purge de la file d’attente du poste.',
    ],
    sections: [
      {
        title: 'Ce qu’il fait',
        paragraphs: [
          'Les imprimantes du serveur s’installent pour tous les profils du poste, avec connexion automatique à l’ouverture de session et, en option, ajout immédiat dans la session ouverte, sans redémarrage. Le retrait suit le même chemin.',
          'Pour une imprimante réseau, il suffit de saisir son adresse : le modèle est détecté (SNMP, IPP), un nom et un pilote compatible sont proposés.',
          'Côté diagnostic : la page de test part de la session de l’agent (en impression sécurisée, il peut la libérer à l’imprimante), et la file d’attente du poste se lit puis se purge, spouleur redémarré compris.',
        ],
      },
      {
        title: 'Fiable et prudent',
        paragraphs: [
          'Chaque opération suit le même déroulé : un récapitulatif à confirmer, les étapes qui se cochent une à une, puis un bilan. Une opération en cours peut être annulée (ce qui est déjà fait sur le poste le reste), chaque appel réseau a un délai maximal, et l’activité se copie en un clic pour un ticket.',
          'L’outil ne contacte que les serveurs d’impression autorisés et refuse les pilotes qui s’installeraient sans contrôle de signature. Le compte administrateur passe par runas /netonly, avec trois essais au plus pour ne pas verrouiller le compte, et le service « Registre à distance » du poste quitté est remis dans son état d’origine.',
        ],
      },
      {
        title: 'Une interface soignée',
        paragraphs: [
          'La version 2 a été entièrement redessinée sur un design system maison (jetons, composants, animations), avec un thème clair et un thème sombre. La logique métier, elle, n’a pas bougé : l’inventaire des 35 fonctionnalités a été revérifié après la refonte.',
          'Les performances sont mesurées : fenêtre affichée en un peu plus d’une demi-seconde, animations à environ 4 ms par image, listes virtualisées. Le logo de l’accueil est une tuile en 3D dessinée en caractères, qu’on fait tourner en la glissant.',
        ],
      },
      {
        title: 'Comment je l’ai construit',
        paragraphs: [
          'En C# avec WPF (.NET 10) et une architecture MVVM, avec Claude Code. Environ 14 000 lignes de code, et plus de 200 tests xUnit qui tournent sur un faux poste : aucun accès réseau, aucun registre distant.',
          'De la v1.0 à la v2.0 en une semaine, fin 2026, avec un audit de fiabilité entre les deux : délais bornés, annulation de toute opération, code rendu testable.',
        ],
      },
    ],
    features: [
      'Connexion à un poste par nom ou adresse IP, avec contrôle des droits',
      'État de chaque imprimante : pour le poste et dans la session ouverte',
      'Installation et retrait en lot, pour tous les profils du poste',
      'Ajout immédiat dans la session de l’agent, sans redémarrage',
      'Imprimantes IP : détection du modèle (SNMP, IPP) et du pilote',
      'Page de test envoyée depuis la session de l’agent',
      'Lecture et purge de la file d’attente du poste',
      'Déroulé étape par étape, annulation, bilan',
      'Activité filtrable, copiable pour un ticket, fichier journal',
      'Thèmes clair et sombre, clavier et accessibilité',
    ],
    stack: ['C#', '.NET 10', 'WPF (MVVM)', 'xUnit', 'PowerShell', 'SNMP / IPP', 'Git'],
    cover: {
      src: 'projects/impradistance/cover',
      alt: 'ImprADistance en thème sombre, écran Imprimantes uniFLOW : liste du serveur, état pour le poste et dans la session ouverte, deux imprimantes sélectionnées (données de démonstration)',
    },
    gallery: [
      {
        src: 'projects/impradistance/01',
        alt: 'Accueil d’ImprADistance en thème sombre : logo 3D en caractères, champ « Équiper un poste » et postes récents (données de démonstration)',
      },
      {
        src: 'projects/impradistance/02',
        alt: 'Vue d’un poste connecté : raccourcis, état du poste (réseau, session ouverte, droits, imprimantes) et options d’installation (données de démonstration)',
      },
      {
        src: 'projects/impradistance/03',
        alt: 'Installation en cours : feuille de déroulé avec les étapes cochées une à une et barre de progression (données de démonstration)',
      },
      {
        src: 'projects/impradistance/04',
        alt: 'Écran Imprimantes IP : imprimante détectée par SNMP avec nom et pilote proposés, liste des imprimantes IP du poste (données de démonstration)',
      },
      {
        src: 'projects/impradistance/05',
        alt: 'Écran File d’attente : documents en attente sur le poste, fichiers du spouleur et bouton de purge (données de démonstration)',
      },
    ],
    links: {
      live: null,
      source: null,
      note: 'Logiciel interne, non distribué : ni code source ni téléchargement publics.',
    },
  },
  {
    slug: 'portail-maintenance',
    title: 'Portail Maintenance',
    kind: 'pro',
    year: '2026',
    category: 'Application web (maquette)',
    context: 'Maquette — présentation informelle d’un besoin',
    team: 'Projet individuel',
    role: 'Conception et réalisation de la maquette, de l’interface à la logique',
    summary:
      'La maquette d’un portail pour le service informatique : suivre le stock d’un arrivage de postes, de stations d’accueil et d’écrans, et laisser les agents réserver eux-mêmes leur créneau pour changer de PC.',
    description: [
      'Quand un arrivage de nouveaux postes arrive, il faut savoir où en est chaque machine : disponible, « ghostée » (le système y est déjà installé à partir d’une image) ou déployée — chez qui, dans quel service, avec quelle station d’accueil et en remplacement de quel ancien PC. Il faut aussi organiser le passage des agents pour l’échange de leur poste.',
      'J’ai réalisé cette maquette pour présenter ce besoin de façon concrète, sans cadre officiel : plutôt qu’une description sur le papier, une interface que l’on peut manipuler, avec un module de stock et un module de prise de rendez-vous.',
      'C’est bien une maquette, pas un outil déployé : elle tient dans un seul fichier HTML et garde ses données dans le navigateur. Une vraie mise en service demanderait un serveur et une base de données partagée.',
    ],
    sections: [
      {
        title: 'Le stock, poste par poste',
        paragraphs: [
          'Un stock par année, découpé en trois types de postes : normal, évolué et hybride. Chaque machine a sa fiche : numéro d’inventaire, nom du PC, agent et service, date de déploiement, ancien poste remplacé, station d’accueil associée et notes.',
          'Le statut se change d’un clic depuis la carte du poste, et les compteurs et barres de progression se mettent à jour aussitôt. Les stations d’accueil et les écrans ont leur propre stock, sur le même principe.',
          'Pour ne rien ressaisir, l’inventaire s’importe depuis un fichier Excel ou CSV (les colonnes sont reconnues automatiquement) et s’exporte en CSV.',
        ],
      },
      {
        title: 'Les rendez-vous, côté service informatique',
        paragraphs: [
          'Le service crée une campagne : nom, lieu, consigne pour les agents, nombre maximal de rendez-vous par jour et jours ouverts, choisis sur un calendrier. Il n’a plus qu’à partager un lien aux agents.',
          'Il suit ensuite le remplissage jour par jour (disponible, presque complet, complet), consulte toutes les réservations, triées ou regroupées par service, en ajoute à la main si besoin et exporte la liste en CSV.',
        ],
      },
      {
        title: 'Les rendez-vous, côté agent',
        paragraphs: [
          'L’agent réserve en trois étapes : choix du jour, informations, confirmation. Les jours complets sont bloqués et une seule réservation est possible par personne.',
          'Il peut ajouter le rendez-vous à son agenda (fichier .ics), puis le retrouver avec son nom pour changer de date ou l’annuler, sans avoir à appeler le service informatique.',
        ],
      },
      {
        title: 'Comment je l’ai construite',
        paragraphs: [
          'En HTML, CSS et JavaScript, sans framework, dans un seul fichier qui s’ouvre n’importe où. Les données sont conservées dans le navigateur (localStorage), l’import Excel s’appuie sur la bibliothèque SheetJS et l’interface propose un thème sombre et un thème clair. Réalisée avec l’aide de Claude Code.',
        ],
      },
    ],
    features: [
      'Stock annuel de postes : normal, évolué, hybride',
      'Fiche par poste : inventaire, agent, service, ancien poste, station d’accueil',
      'Statuts disponible, ghosté, déployé, modifiables d’un clic',
      'Stocks dédiés aux stations d’accueil et aux écrans',
      'Import Excel / CSV avec reconnaissance des colonnes, export CSV',
      'Recherche instantanée (accents ignorés) et filtres par statut et par type',
      'Campagnes de rendez-vous : jours ouverts, capacité par jour, lieu, consigne',
      'Lien de réservation à partager aux agents',
      'Réservation en trois étapes, une seule par agent, ajout à l’agenda (.ics)',
      'Changement de date ou annulation par l’agent lui-même',
      'Suivi par jour et par service, export CSV des réservations',
      'Thème sombre et thème clair',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'localStorage', 'SheetJS (import Excel)'],
    cover: {
      src: 'projects/portail-maintenance/cover',
      alt: 'Maquette Portail Maintenance, stock 2026 : compteurs total, déployés, ghostés et disponibles, filtres et cartes des postes (données de démonstration)',
    },
    gallery: [
      {
        src: 'projects/portail-maintenance/01',
        alt: 'Campagne de rendez-vous côté service informatique : calendrier de juin coloré selon le remplissage et réservations du jour sélectionné (données de démonstration)',
      },
      {
        src: 'projects/portail-maintenance/02',
        alt: 'Page de réservation côté agent, étape 3 : récapitulatif du rendez-vous avant confirmation (données de démonstration)',
      },
      {
        src: 'projects/portail-maintenance/03',
        alt: 'Stock d’écrans 2026 : compteurs, filtres et cartes par écran avec taille, marque, modèle et agent (données de démonstration)',
      },
    ],
    links: {
      live: null,
      source: null,
      note: 'Maquette présentée en interne, de façon informelle : ni démo ni code publics.',
    },
  },
  {
    slug: 'sio-connect',
    title: 'SIO Connect',
    kind: 'etudes',
    year: '2024',
    category: 'Développement web',
    context: 'Projet BTS SIO — Lycée Edouard Gand',
    team: 'Binôme (2 personnes)',
    role: 'Conception de l’interface, fonctionnalités JavaScript, espace administrateur',
    summary:
      'La plateforme qui relie les anciens élèves du BTS SIO du lycée Edouard Gand aux élèves actuels : parcours, stages et conseils partagés pour trouver un stage plus facilement.',
    description: [
      'SIO Connect est une application web qui connecte les anciens et les nouveaux élèves du lycée Edouard Gand (Amiens) au travers d’une interface intuitive. Les anciens élèves y montrent les stages qu’ils ont effectués pendant leur scolarité pour aider les promotions suivantes.',
      'Les élèves actuels peuvent échanger avec eux, poser leurs questions et obtenir des conseils sur les stages — ou même sur leur métier actuel — et partager des expériences professionnelles.',
    ],
    sections: [
      {
        title: 'Mon rôle',
        paragraphs: [
          'Projet mené à deux, avec une répartition des tâches. Ensemble, nous avons conçu l’interface utilisateur, implémenté les fonctionnalités et les animations en JavaScript, et assuré la compatibilité entre navigateurs et appareils.',
          'Nous avons aussi créé une page administrateur qui permet de gérer les nouveaux utilisateurs et d’accepter — ou non — leur inscription sur le site.',
        ],
      },
    ],
    features: [
      'Authentification des utilisateurs',
      'Tableau de bord administrateur',
      'Gestion des données en temps réel',
      'Interface responsive',
      'Système de notifications par mail',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL (BDD)'],
    cover: {
      src: 'projects/sio-connect/cover',
      alt: 'Page d’accueil de SIO Connect : « SIOConnect vous propose une liste des anciens élèves de BTS SIO du Lycée Edouard Gand »',
    },
    gallery: [
      {
        src: 'projects/sio-connect/01',
        alt: 'Page profil de SIO Connect : formulaire (nom, prénom, email, diplôme, LinkedIn) et onglets poste actuel et stages',
      },
      {
        src: 'projects/sio-connect/02',
        alt: 'Tableau de bord administrateur de SIO Connect : inscriptions en attente, total et utilisateurs actifs',
      },
      {
        src: 'projects/sio-connect/03',
        alt: 'Liste des élèves de SIO Connect avec recherche : nom, prénom, email, métier actuel et entreprise',
      },
    ],
    links: {
      live: null,
      source: 'https://github.com/NathanZ3/SIO-CONNECT/blob/main/Projet_AnciensEleves.zip',
      sourceLabel: 'Code source (archive .zip)',
    },
  },
  {
    slug: 'france-mobilier',
    title: 'France Mobilier',
    kind: 'etudes',
    year: '2025',
    category: 'Site web MVC',
    context: 'Projet académique — BTS SIO',
    team: null,
    role: 'Développement de l’architecture MVC et de la recherche par catégorie',
    summary:
      'Un site web en architecture MVC pour une entreprise de mobilier fictive, branché sur une base de données existante, avec recherche de meubles par catégorie.',
    description: [
      'France Mobilier est un projet académique réalisé dans le cadre de mon BTS SIO : développer le site web d’une entreprise fictive spécialisée dans le mobilier d’intérieur, en suivant un cahier des charges précis.',
      'La demande : un site ordonné, facile à reprendre en main et respectant l’architecture MVC, avec un menu de recherche par catégorie de meubles.',
    ],
    sections: [
      {
        title: 'Mon approche',
        paragraphs: [
          'J’ai travaillé à partir d’une base de données déjà fournie, contenant les informations sur les meubles et les magasins. Le principal défi : concevoir une architecture MVC (Modèle-Vue-Contrôleur) efficace pour relier cette base de données à l’interface utilisateur.',
          'Il fallait implémenter une recherche par catégorie via un menu déroulant qui interroge dynamiquement la base de données : quand l’utilisateur choisit une catégorie, le site n’affiche que les meubles correspondants.',
          'Ce projet m’a permis d’améliorer mes compétences en PHP et en SQL.',
        ],
      },
    ],
    features: ['Système de recherche de meubles par catégorie'],
    stack: ['HTML / PHP', 'SQL', 'Architecture MVC'],
    cover: {
      src: 'projects/france-mobilier/cover',
      alt: 'Page d’accueil du site France Mobilier : menu des catégories à gauche et illustration d’un ébéniste',
    },
    gallery: [
      {
        src: 'projects/france-mobilier/01',
        alt: 'Structure de la base de données francemobilier dans phpMyAdmin : tables categorie, magasin et produit',
      },
      {
        src: 'projects/france-mobilier/02',
        alt: 'Catalogue France Mobilier filtré sur la catégorie Accessoires : référence, photo, désignation et prix TTC',
      },
      {
        src: 'projects/france-mobilier/03',
        alt: 'Menu déroulant des catégories de meubles ouvert sur la catégorie Consoles Informatiques',
      },
    ],
    links: {
      live: null,
      source: 'https://github.com/NathanZ3/',
      sourceLabel: 'Profil GitHub',
    },
  },
  {
    slug: 'sio-shop',
    title: 'SIO Shop',
    kind: 'etudes',
    year: '2025',
    category: 'Application WinForms C#',
    context: 'Devoir en classe — BTS SIO',
    team: null,
    role: null,
    summary:
      'Une application de gestion pour une concession automobile fictive — clients, produits, ventes — qui remplace un suivi manuel sur fichiers Excel.',
    description: [
      'SIO Shop est une application de gestion développée pour une concession automobile fictive, dans le cadre d’un devoir en classe. Objectif : donner au gérant un outil pour gérer efficacement les ventes, les clients et les produits, à la place d’un système manuel basé sur des fichiers Excel.',
      'L’application s’appuie sur une base de données qui stocke toutes les informations relatives aux clients, produits, employés et ventes. Ce projet m’a permis de mettre en pratique le développement d’applications Windows en C# avec WinForms.',
    ],
    sections: [
      {
        title: 'Conclusion',
        paragraphs: [
          'L’application répond aux besoins spécifiques d’une concession automobile avec une solution complète de gestion des clients, des produits et des ventes, et remplace un suivi manuel sur Excel par un outil moderne, fiable et facile à utiliser.',
          'Bien que développée dans le cadre d’un devoir, elle pourrait être adaptée aux besoins réels d’une petite entreprise de vente — preuve de la pertinence des compétences acquises pendant ma formation.',
        ],
      },
    ],
    features: [
      'Recherche dynamique par nom de famille',
      'Création de nouveaux clients',
      'Système d’authentification admin',
      'Modification des informations clients existantes',
      'Visualisation de l’historique d’achat de chaque client',
      'Affichage de tous les véhicules en stock',
    ],
    stack: ['C#', 'Windows Forms', 'SQL'],
    cover: {
      src: 'projects/sio-shop/cover',
      alt: 'Fenêtre de connexion de l’application SIO-SHOP (identifiant et mot de passe)',
    },
    gallery: [
      {
        src: 'projects/sio-shop/01',
        alt: 'Écran « Saisir une vente » de SIO-SHOP : client, produit, prix HT, TVA 20 % et prix TTC',
      },
      {
        src: 'projects/sio-shop/02',
        alt: 'Écran « Gestion des clients » de SIO-SHOP : tableau des clients et recherche par nom',
      },
      {
        src: 'projects/sio-shop/03',
        alt: 'Écran « Gestion produits » de SIO-SHOP : 1575 références de véhicules et recherche par marque',
      },
    ],
    links: {
      live: null,
      source: 'https://github.com/NathanZ3/',
      sourceLabel: 'Profil GitHub',
    },
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
