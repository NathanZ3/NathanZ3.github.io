# Inventaire du contenu — ancien site → nouveau site

Ce document trace **chaque information de l'ancien portfolio** et indique où elle vit dans le nouveau.
Règle suivie : le nouveau site est un **sur-ensemble** de l'ancien. Rien n'a été supprimé sans être listé ici, avec la raison.

- Ancien site conservé tel quel dans [`_legacy/`](./_legacy) (instantané : commit `37f3869`, déplacement : commit `9959cdd`). Seule exception : le CV PDF de 2024 (téléphone, adresse), retiré de l'historique avant publication et conservé uniquement en local (`_legacy/documents/`, ignoré par Git).
- Tout le texte du nouveau site vit dans deux fichiers : [`src/data/content.ts`](./src/data/content.ts) et [`src/data/projects.ts`](./src/data/projects.ts).
- Statuts : **Repris** (identique) · **Reformulé** (même information, rédaction plus nette) · **Remplacé** (fonction équivalente, autre forme) · **Non affiché** (volontairement, avec la raison).

---

## 1. Métadonnées et identité — `_legacy/index.html` (`<head>`)

| Info trouvée (fichier source) | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Titre « Trichet Nathan \| Portfolio professionel » (`index.html`) | `index.html` → `<title>Nathan Trichet — Gestionnaire IML · Portfolio</title>` + `DEFAULT_TITLE` dans `src/lib/hooks.ts` | Reformulé (faute « professionel » corrigée) |
| Meta description (`index.html`) | `index.html` (`description`, `og:description`, `twitter:description`) + `DEFAULT_DESCRIPTION` | Reformulé |
| Meta keywords « portfolio, Nathan Trichet, BTS SIO, SLAM, gestionnaire IML, CPAM de la Somme, cybersécurité, Amiens, Claude Code, IA » | `index.html` → `<meta name="keywords">` | Repris |
| Meta author « Trichet Nathan » | `index.html` → `<meta name="author" content="Nathan Trichet">` | Repris |
| Favicon `favicon.ico` (référencé mais **absent** du dossier) | `public/favicon.svg` (nouveau) + `public/apple-touch-icon.png` | Remplacé (fichier manquant à l'origine) |
| Polices Google Fonts « Exo 2 » + « Roboto Mono » | Archivo, Bodoni Moda, Martian Mono auto-hébergées (`public/fonts/`) | Remplacé (nouvelle direction artistique, pas d'appel à Google) |
| — (absent) | Open Graph, Twitter Card, `og-image.jpg`, JSON-LD `Person`, `canonical`, `robots.txt` | Ajouté |

## 2. Navigation et interface

| Info trouvée (fichier source) | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Loader « Trichet Nathan » (`index.html`) | Préchargeur à compteur `index.html` (#preloader, libellé « Nathan Trichet ») + `src/components/Preloader.tsx` | Remplacé |
| Menu : Accueil, Profil, Expérience, Projets, Compétences, Certifications, Débouchés, Vision, Veille, CV (`index.html`) | Menu plein écran `src/components/Menu.tsx` : Projets, À propos, Parcours, Compétences, Certifications, Veille, Contact + liens CV, GitHub, LinkedIn, e-mail. « Débouchés » et « Vision » restent sur l'accueil (sections 08 et « Ma vision »), « Accueil » = logo de l'en-tête | Reformulé |
| Bouton thème clair/sombre ☀️ / 🌙 (`index.html`, `js/script.js`) | — | Non affiché : la nouvelle DA alterne déjà sections encre et papier ; un second thème doublerait les contrastes à garantir |
| Menu burger mobile (`index.html`) | Bouton « Menu / Fermer » de `src/components/Header.tsx` (aria-expanded, focus piégé, Échap) | Remplacé |
| Bouton « retour en haut » (`index.html`) | Bouton « Retour en haut » du pied de page (`src/sections/Contact.tsx`) | Remplacé |
| Fond Three.js + GSAP 3.11 via CDN, `js/smooth-scroll.js` | Champ de pixels WebGL (OGL) du hero, GSAP 3.15 + Lenis empaquetés (aucun CDN) | Remplacé |

## 3. Hero — `_legacy/index.html`

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Titre « Portfolio » | `hero.title` → « (Portfolio) » à côté du nom | Repris |
| « Trichet Nathan » | `site.firstName` / `site.lastName` → titre XXL « Nathan / Trichet » | Repris (ordre prénom-nom) |
| « Diplômé BTS SIO option SLAM \| Passionné par les nouvelles technologies et la cybersécurité » | `hero.tagline` | Reformulé (une phrase, « et l'IA » ajouté en décembre 2026) |
| Statut « Gestionnaire IML · Service informatique de la CPAM de la Somme » | `hero.status` (avec point orange animé) | Repris |
| CTA « Entrez dans mon univers » | `hero.cta` (bouton rond magnétique → projets) | Repris |

## 4. Profil / À propos — `_legacy/index.html` (section « Mon profil »)

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Citation « Diplômé d'un BTS SIO, je travaille depuis septembre 2025… cybersécurité et en intelligence artificielle. » | `manifesto` (section 01 « Manifeste », mots qui s'allument au scroll) | Repris, complété en décembre 2026 (contact avec les agents, travail en équipe) |
| 5 paragraphes (intérêt précoce / Bac pro → BTS SIO 2025 Lycée Edouard Gand ; métier actuel ; langages C#, Python, HTML, CSS, JavaScript, PHP ; cybersécurité & pentesting ; objectif) | `about.paragraphs[0..5]` | Réécrit en décembre 2026 à la demande de Nathan (voir section 15) : toutes ces informations sont conservées (intérêt précoce et parcours → `[4]`, métier → `[0]`, langages → `[4]`, pentesting et objectif → `[5]`) |
| Valeurs Curiosité 🔍 / Adaptabilité 🛠️ / Rigueur 🔒 + textes | `about.values` (« Mes valeurs », numérotées 01-04) | Repris (émojis remplacés par la numérotation ; textes prolongés, sens conservé) |
| Intérêts en cybersécurité : Pentesting, Sécurité Web, Analyse de vulnérabilités, Ethical Hacking | `skillTags.cyber` (section Compétences) | Repris |
| Compétences clés : Cybersécurité, Cisco Packet Tracer, HTML, CSS, PHP, SQL, C#, Python, IA / Claude Code | `skillTags.key` (section Compétences) + bandeau `marquee` | Repris (+ « Support utilisateurs », « Travail en équipe » et « Support & dépannage » ajoutés, voir section 15) |
| En bref : 💼 Gestionnaire IML · CPAM de la Somme ; 🎓 BTS SIO SLAM (2025) ; 📍 Amiens, France ; 🗣️ Français (natif) · Anglais (B1) ; 🎮 Jeux vidéo · 🔐 Cybersécurité · 🎵 Musique | `about.facts` (Poste, Diplôme, Basé à, Langues, Hors écran) | Repris (libellés texte à la place des émojis) |
| Photo `images/profile.jpg` | — | Non repris : c'est un **avatar générique gris** (placeholder), pas une photo. Remplacé par la vraie photo extraite du CV PDF, recadrée en buste → `assets/originals/portrait/nathan-source.jpg` → `public/images/portrait/` (version tramée + couleur) |

## 5. Ma vision — `_legacy/index.html`

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Technologie / Innovation / Impact + textes | `vision` (bloc « Ma vision » de la section À propos) | Repris |

## 6. Parcours — `_legacy/index.html` (« Mon parcours ») + CV PDF

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| 🎓 Bac pro Systèmes Numériques, sept. 2020 – juin 2023, Lycée professionnel Saint Charles (Chauny), option RISC, mention assez bien | `journey[9]` | Repris |
| 🔧 Stage montage & réparation PC, janv. – fév. 2022, Discount Micro 02 (Soissons) | `journey[8]` (+ « 4 semaines », précisé dans le CV PDF) | Repris + complété |
| 🛒 Stage création de site web, mars – avr. 2023, 3AMC (Crécy-au-Mont), WordPress | `journey[7]` | Repris |
| 🖥️ BTS SIO option SLAM · Diplômé, sept. 2023 – juin 2025, Lycée Edouard Gand (Amiens) | `journey[6]` (+ développement du sigle SLAM) | Repris |
| Stage courant basse tension, oct. – nov. 2023, EPSMD de Prémontré, PTI | `journey[5]` | Repris |
| 🔗 Projet SIO Connect, 2024 | `journey[4]` (+ page `/projets/sio-connect`) | Repris |
| 🌐 Stage sites web Harmonie, mai – juin 2024, Harmonie Beauté & gîtes Harmonie (Amiens) | `journey[3]` | Repris |
| 🏥 Gestionnaire IML, sept. 2025 – aujourd'hui, CPAM de la Somme (Amiens) | `journey[2]` (badge « En poste ») | Repris |
| 🤖 Formation IA · Claude Academy, sept. 2026 | `journey[0]` | Repris |
| Brevet des collèges 2015, Collège Léon Droussent (Coucy-le-Château) — **présent uniquement dans le CV PDF** | `journey[10]` | Ajouté depuis le PDF |

L'ordre est désormais antéchronologique (le plus récent en haut).

## 7. Projets — `_legacy/index.html` (cartes) + `projet1.html`, `projet2.html`, `projet3.html`

Toutes les données projets sont dans `src/data/projects.ts` (une entrée par projet → carte d'accueil + page `/projets/<slug>`). Les projets sont désignés ici par leur `slug`, l'ordre du tableau pouvant changer.

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| **SIO Connect** (`projet1.html`) : titre, 2024, « Développement Web » | `sio-connect` : `title`, `year`, `category` | Repris |
| Description (connexion anciens/nouveaux élèves du lycée Edouard Gand, stages, échanges) | `sio-connect.description` | Reformulé (fautes corrigées) |
| Rôle : binôme, interface, fonctionnalités & animations JS, compatibilité navigateurs, page administrateur | `sio-connect.team` + `role` + section « Mon rôle » | Repris |
| Fonctionnalités (5) : authentification, tableau de bord admin, données temps réel, responsive, notifications mail | `sio-connect.features` | Repris |
| Technologies : HTML, CSS, JavaScript, PHP, MySQL | `sio-connect.stack` | Repris |
| Lien « Code source » → `github.com/NathanZ3/SIO-CONNECT/.../Projet_AnciensEleves.zip` | `sio-connect.links.source` | Repris |
| Lien « Voir le site » → `#` (aucune démo) | `links.live: null` → « Démo en ligne : non disponible » | Placeholder explicite (voir README) |
| Carte d'accueil : « SIO Connect est un site qui permet au ancien élèves… » | `sio-connect.summary` | Reformulé (fautes corrigées) |
| **France Mobilier** (`projet2.html`) : 2025, « Projet Académique », cahier des charges MVC, recherche par catégorie | `france-mobilier` (`context`, `description`) | Repris |
| « Mon approche » (base de données fournie, MVC, menu déroulant dynamique, progrès PHP/SQL) | section « Mon approche » | Repris |
| Fonctionnalité : recherche de meubles par catégorie | `france-mobilier.features` | Repris |
| Technologies : HTML/PHP, SQL, MVC | `france-mobilier.stack` | Repris |
| Lien source → profil GitHub ; démo → `#` | `links.source` (profil GitHub) ; `links.live: null` | Repris / placeholder |
| Carte d'accueil : « Devoir sur un Site web MVC pour une entreprise de mobilier. » | `france-mobilier.summary` | Reformulé |
| **SIO Shop** (`projet3.html`) : 2025, « Développement WinForm C# », titre de page « E-Commerce Flux » | `sio-shop` (`category: 'Application WinForms C#'`) | Repris (le titre « E-Commerce Flux » était un reste de gabarit, non repris) |
| Description (concession automobile fictive, remplace Excel, BDD clients/produits/employés/ventes) | `sio-shop.description` | Repris |
| Fonctionnalités (6) : recherche par nom, création de clients, authentification admin, modification clients, historique d'achat, véhicules en stock | `sio-shop.features` | Repris |
| Conclusion (2 paragraphes) | section « Conclusion » | Repris |
| Technologies : C#, Windows Forms, SQL | `sio-shop.stack` | Repris |
| Carte d'accueil : « Une boutique en ligne minimaliste avec gestion de panier, développée en HTML, CSS et JavaScript » | — | **Corrigé** : contredit la page détaillée (application WinForms C#). La page détaillée fait foi → `summary` réécrit à partir d'elle |
| Images : 3 couvertures + 9 captures (voir § 13) | `cover` + `gallery` de chaque projet, textes alternatifs réécrits d'après le contenu réel des captures | Repris |
| Navigation précédent / suivant entre projets | Bloc « Projet suivant » (boucle) + « Tous les projets » | Remplacé |
| Pied de page des pages projets : liens `github.com/ton-username`, `ton-email@example.com` | — | Non repris : liens de gabarit jamais remplis ; le pied de page global contient les vrais liens |
| Signature « Conçu avec passion et créativité » | `footer.signature` | Repris |

## 8. Compétences — `_legacy/index.html` (« Mes compétences »)

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| HTML/PHP, CSS, JavaScript, C#, SQL, Python, Cybersécurité, Réseaux · Cisco Packet Tracer, IA · Claude Code (9 cartes + descriptions) | `skills` (section 05, liste typographique numérotée) | Reformulé (descriptions raccourcies, informations conservées). C# : « applications console » + « WinForms » (attesté par le projet SIO Shop). Depuis décembre 2026 : carte « Support & dépannage » ajoutée en tête, Python et IA complétés (voir section 15) |

## 9. Certifications — `_legacy/index.html` + `_legacy/certifications.html` (doublon)

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Certification Pix (2025) + description | `certifications[3]` | Repris |
| Atelier RGPD – CNIL (2023-2024) + description | `certifications[4]` | Repris |
| Claude Academy : Claude 101 — Anthropic, sept. 2026 — lien `academy.claude.com/verify/efe24dcc…` | `certifications[0]` (bouton « Voir le diplôme ») | Repris |
| Claude Academy : Claude Code 101 — lien `…/9777e8cc…` | `certifications[1]` | Repris |
| Claude Academy : AI capabilities and limitations — lien `…/59e7913c…` | `certifications[2]` | Repris |
| Page séparée `certifications.html` | — | Fusionnée dans la section 06 (contenu identique) |

## 10. Débouchés — `_legacy/index.html`

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| « Débouchés après le BTS SIO » + « Les opportunités professionnelles qui s'offrent après le diplôme » | `afterBts.title` / `subtitle` (section 08 « Débouchés ») | Reformulé |
| Poursuite d'études (4), Débouchés pro SLAM (5), Débouchés pro SISR (5), Secteurs d'activité (5) | `afterBts.groups` | Repris |
| Conclusion « Le BTS SIO offre de nombreuses perspectives… » | `afterBts.conclusion` | Repris |
| Lien « En savoir plus » (Onisep, option SISR) | `afterBts.link` | Repris (même URL) |

## 11. Veille technologique — `_legacy/veille.html`

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Titre « Le Cloud », image `images/veille/cloud-computing.jpg` | `veille.title`, `veille.image` → page `/veille` + accroche section 07 de l'accueil | Repris |
| 7 parties : définition, avantages (3), inconvénients (2), types de cloud (3), types de services IaaS/PaaS/SaaS, fournisseurs par type, conclusion (Greenpeace 2010, Stallman, Ellison) | `veille.sections` | Repris (mise en forme en définitions) |
| Mots-clés (8) | `veille.keywords` | Repris |
| Acteurs majeurs (6) | `veille.players` | Repris |
| Sources (7 articles : Le Monde Informatique ×5, IT for Business ×2) | `veille.sources` | Repris (mêmes URL) |
| Date de rédaction : paragraphe **vide** | `veille.date: null` → « À préciser » | Placeholder explicite (voir README) |

## 12. CV — `_legacy/cv.html` + `_legacy/documents/cv-trichet-nathan.pdf`

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Visionneuse PDF (iframe) + bouton de téléchargement (`cv.html`) | Liens « Télécharger (PDF) » et « Ouvrir le CV » (pied de page) + « CV (PDF) » (menu), affichés dès que `site.cv` est renseigné | Remplacé, **masqué pour l'instant** (voir ligne suivante) |
| Fichier PDF | — (sauvegarde locale `_private/nathan-trichet-cv-2024.pdf`, ignorée par Git) | **Non publié** : il contient téléphone et adresse, et une recherche de stage périmée. Un CV à jour s'ajoute dans `public/documents/` (README, « Ajouter le CV ») |
| Contenu du PDF : e-mail, formations, Bac pro mention AB, compétences, stages, Anglais B1, centres d'intérêt | Déjà présents sur le site (sections ci-dessus) ; le Brevet 2015 et la durée du stage Discount Micro ont été ajoutés depuis le PDF | Repris |
| Photo du PDF | Portrait de la section À propos (recadrage buste uniquement) | Repris |
| Téléphone et adresse postale (PDF) | — | **Non affiché** dans les pages : données personnelles, inutiles pour un portfolio public (le contact passe par l'e-mail déjà public). Absentes du dépôt et de son historique |
| « Actuellement à la recherche d'un stage afin de valider mon année de BTS » (PDF, 2024) | — | **Non affiché** : obsolète (BTS obtenu, en poste) |
| Certification PIX « 2023 » (PDF) | Certification Pix « 2025 » (site) | Conflit : l'ancien site (plus récent) fait foi → à vérifier (README) |

## 13. Contact et pied de page — `_legacy/index.html`

| Info trouvée | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Formulaire « Contactez-moi » (nom, e-mail, message, « Envoyer ») — envoi **simulé** (« Message envoyé dans le cosmos ! », rien n'était transmis) | Pied de page « Parlons-en. » : lien `mailto:` + bouton « Copier l'adresse » | Remplacé (le formulaire factice laissait croire qu'un message était envoyé) |
| E-mail `nathan.trichet33@gmail.com` | `site.email` | Repris |
| GitHub `github.com/NathanZ3/` | `site.socials[0]` | Repris |
| LinkedIn `linkedin.com/in/nathan-trichet-413b282bb/` | `site.socials[1]` | Repris |
| « © 2026 Trichet Nathan \| Conçu avec passion » | « © {année} Nathan Trichet » + `footer.signature` | Repris |
| — | Heure locale d'Amiens, localisation, liens CV | Ajouté |

## 14. Fichiers repris (vérifiés par empreinte MD5)

Les anciens « .jpg » des projets étaient en réalité des PNG, et l'image de veille un AVIF : ils ont été renommés avec la bonne extension.
Le script `npm run images` en génère des versions AVIF + WebP responsives (480 / 960 / 1600 px) dans `public/images/`.

| Fichier source | Nouvel emplacement (original) | Versions publiées |
| --- | --- | --- |
| `_legacy/images/projets/project1.jpg` | `assets/originals/projects/sio-connect/cover.png` | `public/images/projects/sio-connect/cover-*.{avif,webp}` |
| `_legacy/images/projets/projet1-1.jpg` … `projet1-3.jpg` | `assets/originals/projects/sio-connect/01.png` … `03.png` | `public/images/projects/sio-connect/0X-*` |
| `_legacy/images/projets/project2.jpg` | `assets/originals/projects/france-mobilier/cover.png` | `public/images/projects/france-mobilier/cover-*` |
| `_legacy/images/projets/projet2-1.jpg` … `projet2-3.jpg` | `assets/originals/projects/france-mobilier/01.png` … `03.png` | `public/images/projects/france-mobilier/0X-*` |
| `_legacy/images/projets/project3.jpg` | `assets/originals/projects/sio-shop/cover.png` | `public/images/projects/sio-shop/cover-*` |
| `_legacy/images/projets/projet3-1.jpg` … `projet3-3.jpg` | `assets/originals/projects/sio-shop/01.png` … `03.png` | `public/images/projects/sio-shop/0X-*` |
| `_legacy/images/veille/cloud-computing.jpg` (AVIF) | `assets/originals/veille/cloud-computing.avif` | `public/images/veille/cloud-computing-*` |
| Photo extraite de `_legacy/documents/cv-trichet-nathan.pdf` | `assets/originals/portrait/nathan-source.jpg` | `public/images/portrait/nathan-440.*` + `nathan-dither.png` |
| `_legacy/documents/cv-trichet-nathan.pdf` | `_private/nathan-trichet-cv-2024.pdf` (local, ignoré par Git) | Non publié (données personnelles) |
| `_legacy/images/profile.jpg` (avatar générique) | — | Non repris (placeholder sans contenu) |
| `_legacy/css/*.css`, `_legacy/js/*.js` | — | Code remplacé par l'application React (`src/`) ; conservés dans `_legacy/` |

## 15. Contenus ajoutés après la refonte

Absents de l'ancien site, ajoutés à la demande de Nathan.

| Info trouvée (source) | Où elle vit maintenant | Statut |
| --- | --- | --- |
| **B&R**, outil de migration de postes Windows : fonctionnalités, données migrées, garanties de fiabilité et de sécurité (dossier local `hermes`, briefing `audit/contexte_br.md`, notes de version `news.txt`) | entrée `br` de `src/data/projects.ts` → carte d'accueil + page `/projets/br` | Ajouté, rédigé à partir de ces documents |
| Version 3.5, mention « Usage interne — Pôle Maintenance » (`version_info.txt`) ; noms successifs Hermes → Migralis → B&R (exécutables du dossier `Version/`) | `role`, `context`, section « Comment je l'ai construit » | Ajouté |
| Pile technique : Python 3.13, PyQt6, PyInstaller (`requirements.txt`) ; ~26 000 lignes de Python (`BR.py`, `br/`, `ui/`), 58 scripts de test (`tests/`), 73 commits d'un seul auteur | `stack`, `team`, section « Comment je l'ai construit » | Ajouté (chiffres comptés dans le dépôt) |
| Liens de téléchargement ou de code source | — | **Volontairement absents** : logiciel privé, non distribué. `links.note` affiche « Logiciel privé, à usage interne : ni code source ni téléchargement publics » |
| Captures d'écran | `assets/originals/projects/br/` (cover + 01-03) | Réalisées depuis le code source de B&R sans lancer aucune opération, avec des **données fictives** (poste « POSTE-DEMO », utilisateur « alice »). Le format interne des noms de postes est masqué (« NOM-DU-POSTE ») ; les noms de dossiers métier internes ne figurent ni dans les textes ni dans les images |
| B&R dans le parcours (`depuis juin 2026`, « Outil interne ») | `journey[1]`, titre cliquable vers `/projets/br` (nouveau champ `link`, aussi posé sur SIO Connect) | Ajouté |

### Décembre 2026 — projets d'études, texte « À propos », curseur

Demandé par Nathan : faire apparaître clairement que SIO Connect, France Mobilier et SIO Shop sont des projets d'études, réécrire « À propos » sans rien inventer (contact avec les agents, travail en équipe, usage de l'IA), et revenir au curseur du système.

| Info (source : Nathan, décembre 2026) | Où elle vit maintenant | Statut |
| --- | --- | --- |
| SIO Connect, France Mobilier, SIO Shop = projets réalisés pendant le BTS SIO, avant le premier poste | `kind: 'etudes'` dans `projects.ts` ; libellés dans `projectKinds` → groupe « B — Pendant mes études » sur l'accueil, étiquette « Projet d'études » sur chaque carte et chaque page projet | Ajouté |
| B&R = projet réalisé en poste | `kind: 'pro'` → groupe « A — En poste », étiquette « Projet professionnel » | Ajouté |
| Au contact des agents : prise en charge des tickets, dépannage | `about.paragraphs[0]`, `about.facts` (« Au quotidien »), `manifesto`, `journey[2]`, `skills[0]` (« Support & dépannage »), `skillTags.key`, `marquee` | Ajouté |
| A beaucoup appris, notamment à travailler en équipe | `about.paragraphs[1]`, `about.values[3]` (« Esprit d'équipe »), `journey[2]` | Ajouté. « Écouter un besoin, expliquer simplement » : formulation déduite du contact avec les agents, à valider par Nathan |
| Utilise beaucoup l'IA : programmation, réseau, dépannage des agents | `about.paragraphs[2]`, `skills` (IA · Claude Code), `about.values[0]`, `vision[1]` | Ajouté |
| Après le BTS : entrée directe dans la vie active (BTS juin 2025, poste septembre 2025) | `afterBts.note` (section Débouchés) | Ajouté |
| Ancien titre « Du Bac pro au service informatique de la *CPAM*. » | `about.title` → « De l'école au *terrain*. » | Remplacé (le poste à la CPAM reste dans le premier paragraphe) |
| Curseur personnalisé (point, anneau, disque « Voir / Lire / Agrandir / Suivant ») | — | **Retiré** : curseur du système partout, main sur les liens et boutons, loupe sur les images de galerie |

### Décembre 2026 — Portail Maintenance (maquette)

Demandé par Nathan : ajouter en projet professionnel la maquette HTML du dossier local `travail` (gestion du stock d'un arrivage de postes, stations d'accueil et écrans, et prise de rendez-vous des agents pour changer de poste), présentée de façon non officielle pour illustrer un besoin.

| Info trouvée (source) | Où elle vit maintenant | Statut |
| --- | --- | --- |
| Maquette « Portail Maintenance » (`travail/maintenance.html`, fichier daté de mai 2026) : modules Parc, Docks, Écrans et RDV, page de réservation pour les agents | entrée `portail-maintenance` de `src/data/projects.ts` (`kind: 'pro'`) → carte d'accueil + page `/projets/portail-maintenance` | Ajouté, rédigé à partir du code de la maquette |
| Présentée « en mode pas officiel », pour montrer un besoin (Nathan) | `context`, `description`, `links.note` (« Maquette présentée en interne, de façon informelle : ni démo ni code publics ») | Ajouté. La page précise que ce n'est pas un outil déployé : données gardées dans le navigateur (`localStorage`) |
| Fonctionnalités (stock par année et par type, statuts, fiches, import Excel/CSV, campagnes RDV, réservation en 3 étapes, une réservation par personne, `.ics`, modification/annulation, exports CSV, thèmes) | `features`, sections « Le stock, poste par poste », « Les rendez-vous… », « Comment je l'ai construite » | Ajouté (lu dans le code) |
| Pile : HTML, CSS, JavaScript sans framework, `localStorage`, SheetJS | `stack` | Ajouté |
| Projet individuel ; réalisé avec l'aide de Claude Code (dossier `travail/.claude/`) | `team`, section « Comment je l'ai construite » | Ajouté, **à valider par Nathan** |
| Captures d'écran | `assets/originals/projects/portail-maintenance/` (cover + 01-03) | Réalisées sur une copie de la maquette remplie de **données fictives** (noms inventés, adresses `@exemple.fr`, numéros « INV-26-001 », « ECR-26-001 »). Le préfixe d'inventaire et le format de nom de poste suggérés dans les formulaires de la maquette n'apparaissent ni dans les textes ni dans les images |
| Intro du groupe « En poste » : « de vrais utilisateurs » | `projectKinds.pro.intro` → « Nés de besoins réels rencontrés en poste… » | Reformulé : une maquette n'a pas d'utilisateurs réels |

### Décembre 2026 — ImprADistance

Demandé par Nathan : ajouter en projet professionnel l'application du dossier local `imprdistant`, « un projet fait vite fait, il n'y a pas longtemps, pour le boulot ».

| Info trouvée (source) | Où elle vit maintenant | Statut |
| --- | --- | --- |
| **ImprADistance**, application WPF (.NET 10) qui installe ou retire à distance les imprimantes (serveur d'impression et IP) d'un poste, par des tâches planifiées temporaires (`README.md` du projet, version 2.0.0 dans `ImprADistance.csproj`) | entrée `impradistance` de `src/data/projects.ts` (`kind: 'pro'`) → carte d'accueil + page `/projets/impradistance` | Ajouté, rédigé à partir du README et du code |
| Fonctionnalités F1 à F35 (connexion au poste, états par imprimante, installation et retrait, imprimantes IP SNMP/IPP, page de test, file d'attente et purge, activité, compte administrateur, thèmes) | `description`, `features`, sections « Ce qu'il fait », « Fiable et prudent » | Ajouté |
| Mesures (démarrage ~520 ms, animations 4,2 ms par image en médiane, listes virtualisées), logo 3D en caractères, design system de la v2 | section « Une interface soignée » | Ajouté |
| Pile : C#, WPF .NET 10, MVVM, xUnit ; ~14 000 lignes (C# et XAML de `Source/`) ; 203 tests sur un faux poste | `stack`, section « Comment je l'ai construit » | Ajouté (lignes comptées dans le dépôt) |
| Chronologie : v1.0.0 compilée le 27/11/2026, audit puis v1.5.0, v2.0.0 le 02/12/2026 ; les 15 commits portent « Co-Authored-By: Claude » | `role` (« de la v1.0 à la v2.0 en une semaine »), section « Comment je l'ai construit » (« avec Claude Code ») | Ajouté |
| Projet fait par Nathan (sa demande) | `team: 'Projet individuel'` | Ajouté |
| Captures d'écran | `assets/originals/projects/impradistance/` (cover + 01-05) | Réalisées avec l'outil `--capture` du projet, sur une **copie** du code branchée sur le faux poste et le faux serveur des tests : aucun accès réseau, aucune donnée réelle. Le domaine, le nom du serveur d'impression et le format des noms de postes ont été remplacés (« DEMO », « srv-impression », « PC-DEMO-042 »). Les captures du dépôt (`docs/images/`), qui les montrent, ne sont **pas** reprises |
| Serveur d'impression par défaut, domaine, compte de l'auteur, PKI, consignes de sécurité (EDR, SOC), clés de stratégie de groupe | — | **Volontairement absents** du site |
| Liens de téléchargement ou de code source | — | Absents : `links.note` « Logiciel interne, non distribué : ni code source ni téléchargement publics » |
