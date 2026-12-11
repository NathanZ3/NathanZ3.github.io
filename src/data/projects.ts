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

export interface Project {
  slug: string
  title: string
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
  }
}

export const projects: Project[] = [
  {
    slug: 'sio-connect',
    title: 'SIO Connect',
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
