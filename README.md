# Nathan Trichet — Portfolio (édition 2026)

Portfolio de Nathan Trichet, gestionnaire IML au service informatique de la CPAM de la Somme, diplômé d'un BTS SIO option SLAM.
Refonte complète de l'ancien site statique (conservé dans [`_legacy/`](./_legacy)). La traçabilité de chaque contenu repris est dans [`CONTENT-INVENTORY.md`](./CONTENT-INVENTORY.md).

## Direction artistique — « Haute résolution »

Un portfolio éditorial qui part d'une idée simple : **l'informatique, c'est de la résolution**. Tout le site joue sur le passage de la basse à la haute définition.

- **Palette** : encre `#0d0d0b`, papier `#eae6dd`, une seule couleur d'accent, orange signal `#ff5a1f`. Les sections alternent encre et papier ; l'orange est réservé aux signaux (état « en poste », survols, contact).
- **Typographie** : Archivo condensé (62 %) en graisse 800 et capitales XXL pour l'affichage, Bodoni Moda italique pour les accents éditoriaux, Martian Mono pour les étiquettes.
- **Motif** : le tramage ordonné (matrice de Bayer), présent dans le champ de pixels du hero, la révélation des images et le portrait tramé en deux couleurs.
- **Grille** : 12 colonnes asymétriques, numérotation de sections `(01)…(09)`, filets fins.

## Stack et choix techniques

| Outil | Rôle | Pourquoi |
| --- | --- | --- |
| **Vite 8** | Build et serveur de dev | Démarrage instantané, découpage du code automatique, base configurable (GitHub Pages) |
| **React 19 + TypeScript** (strict) | Interface en composants | Le contenu vient de deux fichiers typés : une faute dans une clé d'image ou un champ manquant casse le build, pas le site |
| **Tailwind CSS 4** | Styles | Design tokens dans `@theme` (couleurs, polices, courbes) + quelques classes typographiques maison (`t-display`, `t-label`…) |
| **GSAP 3.15** (ScrollTrigger, SplitText) | Animations | Timelines précises, scroll scrubbing, découpage de texte accessible et recalculé au redimensionnement |
| **Lenis** | Smooth scroll | Inertie légère, piloté par le ticker GSAP : une seule boucle d'animation pour le scroll, ScrollTrigger et le WebGL |
| **OGL** | WebGL | Moteur minimal (~14 Ko gzip) pour deux shaders sur mesure ; Three.js aurait été 10× plus lourd pour le même résultat |
| **sharp** (dev) | Images | AVIF + WebP responsives, aperçu flou (LQIP), manifeste typé, portrait tramé |

Pas de routeur externe : un routeur History API de ~150 lignes (`src/lib/router.tsx`) gère les trois vues, le rideau de transition, le préchargement des pages et la restauration du scroll.

## Démarrer

Prérequis : **Node.js 20.19+ ou 22.12+** (exigence de Vite 8).

```bash
npm install        # dépendances
npm run dev        # serveur de développement → http://localhost:5173
npm run build      # vérification TypeScript + build de production dans dist/
npm run preview    # sert dist/ → http://localhost:4173
```

| Script | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement à chaud |
| `npm run build` | `tsc` (types) → `vite build` → `scripts/postbuild.mjs` (404.html + .nojekyll) |
| `npm run preview` | Prévisualise le build de production |
| `npm run typecheck` | Vérification TypeScript seule |
| `npm run images` | Régénère les images optimisées depuis `assets/originals/` (ajoute `-- --force` pour tout refaire) |

## Architecture

```
├── _legacy/                 ancien site, archivé tel quel (non servi)
├── assets/originals/        images sources en pleine qualité (non publiées)
├── public/                  servi tel quel : polices, images optimisées, CV, favicon, og-image
├── scripts/
│   ├── optimize-images.mjs  pipeline sharp → AVIF/WebP + LQIP + manifeste typé
│   └── postbuild.mjs        404.html (routes profondes sur GitHub Pages) + .nojekyll
├── src/
│   ├── data/                ← TOUT LE CONTENU
│   │   ├── projects.ts      les projets (cartes d'accueil + pages /projets/<slug>)
│   │   ├── content.ts       identité, textes, parcours, compétences, certifications, veille…
│   │   └── images.generated.json   manifeste des images (généré, ne pas éditer)
│   ├── main.tsx             amorçage minimal : charge l'appli après la 1re peinture
│   ├── boot.tsx             montage React
│   ├── App.tsx              coque : préchargeur, curseur, en-tête, menu, transitions, contact
│   ├── routes.tsx           vues et chargement à la demande
│   ├── lib/                 routeur, scroll (Lenis), GSAP, hooks d'animation, intro, transition
│   ├── components/          briques réutilisables (DistortImage, Picture, Cursor, Magnetic, Menu…)
│   ├── sections/            sections de l'accueil (Hero, Projects, About, Journey…)
│   ├── pages/               Home, ProjectPage, VeillePage, NotFound
│   ├── webgl/               shaders OGL : champ du hero, images à dissolution, fragments GLSL
│   └── styles/index.css     tokens Tailwind v4, polices, classes typographiques
├── index.html               métadonnées SEO/OG, JSON-LD, préchargeur statique + CSS critique
├── vercel.json              réécritures SPA + cache longue durée
└── .github/workflows/deploy.yml   déploiement GitHub Pages
```

Routes : `/` (accueil), `/projets/<slug>` (une page par projet), `/veille` (article de veille), toute autre URL → page 404 « Hors champ ».

## Modifier le contenu

**Aucun composant à toucher.** Tout le texte est dans `src/data/`.

- `src/data/content.ts` : identité, hero, manifeste, à propos, valeurs, vision, parcours, compétences, certifications, débouchés, veille, pied de page.
- Dans les textes, `*mot*` s'affiche en italique éditorial (Bodoni). Exemple : `'Du Bac pro au service informatique de la *CPAM*.'`
- `null` signifie « information manquante » : elle est affichée « À préciser » ou masquée.

### Ajouter ou modifier un projet (30 secondes)

1. Déposer les images dans `assets/originals/projects/<slug>/` : `cover.png` puis `01.png`, `02.png`… (PNG, JPEG, WebP ou AVIF).
2. Lancer `npm run images` : génère les versions optimisées et met à jour le manifeste typé.
3. Dans `src/data/projects.ts`, copier un objet du tableau `projects` et l'adapter :

```ts
{
  slug: 'mon-projet',                 // → URL /projets/mon-projet
  title: 'Mon projet',
  year: '2026',
  category: 'Application web',
  context: 'Projet personnel',
  team: null,                         // null = « À préciser »
  role: 'Développement complet',
  summary: 'Une phrase d’accroche pour la carte d’accueil.',
  description: ['Paragraphe 1…', 'Paragraphe 2…'],
  sections: [{ title: 'Mon approche', paragraphs: ['…'] }],
  features: ['Fonctionnalité 1', 'Fonctionnalité 2'],
  stack: ['TypeScript', 'React'],
  cover: { src: 'projects/mon-projet/cover', alt: 'Description précise de l’image' },
  gallery: [{ src: 'projects/mon-projet/01', alt: '…' }],
  links: { live: null, source: 'https://github.com/…', sourceLabel: 'Code source' },
},
```

La carte empilée de l'accueil, la page détaillée, la navigation « projet suivant » et le compteur sont générés automatiquement. Une clé d'image inexistante fait échouer `npm run build` : impossible de publier une image cassée.

### Remplacer le CV

Remplacer `public/documents/nathan-trichet-cv.pdf` par le nouveau PDF (même nom). Tous les liens du site pointent vers ce fichier.

## Animations et interactions

1. **Préchargeur** : compteur 000 → 100 synchronisé sur le chargement des polices, 12 pixels qui s'allument, sortie en rideau avec contre-parallaxe. Peint en HTML pur avant tout JavaScript, plus court au rechargement.
2. **Hero** : lettres du nom révélées une à une derrière des masques (SplitText), éléments en cascade. Le nom s'écarte au scroll.
3. **Champ de pixels WebGL** (moment « wow ») : bruit fBm à domaine déformé, tramé en Bayer 8×8 et rendu à 1 pixel de canvas par cellule, puis agrandi net. Le curseur agit comme une lentille qui allume les points en orange ; sur mobile, la lentille dérive seule.
4. **Manifeste** : les mots s'allument au fil du scroll.
5. **Titres** : révélation par lettres, mots ou lignes masqués, recalculée au redimensionnement.
6. **Projets en cartes empilées** : chaque carte colle en haut de l'écran, la suivante glisse par-dessus, la précédente recule et s'assombrit.
7. **Images WebGL** : révélation par dissolution tramée et pixelisation qui se résout jusqu'à la netteté. Au survol : impulsion de pixels, onde autour du curseur, aberration chromatique, léger zoom. Au scroll : courbure proportionnelle à la vitesse.
8. **Bandeaux défilants** : vitesse et sens suivent le scroll, inclinaison selon la vitesse.
9. **Portrait** tramé en deux couleurs, qui passe en haute résolution au survol ou via un bouton accessible ; révélation clip-path + parallaxe.
10. **Micro-interactions** : curseur personnalisé (point + anneau en mode différence, disque « Voir / Lire / Agrandir »), boutons et liens magnétiques, pilules à remplissage, libellés qui roulent, soulignements dessinés, balayage orange sur les compétences, barre d'accent sur le parcours.
11. **Menu plein écran** : rideau clip-path, liens XXL en cascade, atténuation des voisins au survol.
12. **Transitions de vues** : rideau orange puis encre avec le titre de la destination ; scroll restauré au retour arrière.
13. **En-tête** qui se cache en descendant et revient en remontant ; **pied de page** révélé par en dessous (desktop).
14. **Visionneuse** de galerie (clavier ← → Échap) et **smooth scroll** Lenis.

Toutes les animations utilisent `transform` et `opacity`, à une exception assumée : le manifeste interpole `color`. Ce repaint d'une quarantaine de mots, sans recalcul de mise en page, garde le texte lisible (contraste ≥ 3:1) même avant son « remplissage ».

## Qualité

### Accessibilité

- Lien d'évitement, focus visibles partout (couleur adaptée au fond), titres hiérarchisés, `aria-labelledby` par section.
- Menu et visionneuse en `dialog` modal : focus piégé puis restauré, fermeture par Échap.
- Changements de page annoncés aux lecteurs d'écran (région `aria-live`), focus replacé sur le contenu.
- Textes découpés par SplitText restitués d'un bloc (`aria-label` sur les titres).
- Textes alternatifs décrivant réellement chaque capture d'écran.
- **`prefers-reduced-motion`** : pas de préchargeur, de smooth scroll, de curseur ni d'animation ; champ WebGL figé sur une image ; tout le contenu visible immédiatement.

### Performance

- Entrée JavaScript de 2,7 Ko : le préchargeur statique s'affiche immédiatement, l'application (React, GSAP, styles) se charge ensuite sans bloquer le rendu.
- Pages projet et veille chargées à la demande, et préchargées pendant le rideau de transition.
- WebGL chargé à la demande et rendu seulement quand c'est utile : image visible et en mouvement, champ du hero en pause hors écran.
- Images AVIF/WebP responsives, dimensions intrinsèques (zéro décalage de mise en page), chargement différé, aperçu flou intégré.
- Polices auto-hébergées, sous-ensemble latin, préchargées.

### Lighthouse

Mesuré le 11/12/2026 sur le build de production (`npm run preview`), page d'accueil :

| | Performance | Accessibilité | Bonnes pratiques | SEO |
| --- | --- | --- | --- | --- |
| Mobile (4G lente simulée, CPU ×4) | **95** | **100** | **100** | **100** |
| Desktop | **100** | **100** | **100** | **100** |

Mobile : FCP 2,1 s · LCP 2,6 s · TBT 60 ms · CLS 0. Les pages `/projets/france-mobilier` et `/veille` obtiennent aussi 100 en accessibilité, bonnes pratiques et SEO.

### SEO

Titre et description par page, `canonical`, Open Graph et Twitter Card (`public/og-image.jpg`, 1200×630), données structurées JSON-LD `Person`, `robots.txt`, `lang="fr"`. L'URL publique vient de la variable `VITE_SITE_URL` (voir ci-dessous).

## Déploiement

### Vercel (recommandé)

1. Pousser le dépôt sur GitHub, puis sur [vercel.com](https://vercel.com) : *Add New → Project → Import*.
2. Vercel détecte Vite : build `npm run build`, dossier `dist`. Rien à changer.
3. *Settings → Environment Variables* : `VITE_SITE_URL` = l'URL finale, sans `/` final (ex. `https://nathan-trichet.vercel.app`).
4. Déployer. `vercel.json` gère déjà les routes (`/projets/…`, `/veille`) et le cache longue durée des fichiers versionnés.

### GitHub Pages

1. Pousser le dépôt sur GitHub (branche `main`).
2. *Settings → Pages → Source : GitHub Actions*.
3. Chaque push sur `main` lance [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) : build avec `BASE_PATH=/<nom-du-dépôt>/` (le site vit dans un sous-dossier), puis publication.
4. Facultatif : variable de dépôt `SITE_URL` (*Settings → Secrets and variables → Actions → Variables*) pour un domaine personnalisé. Pour un dépôt `<utilisateur>.github.io` ou un domaine personnalisé, remplacer `BASE_PATH` par `/` dans le workflow.

Les routes profondes fonctionnent grâce à `dist/404.html` (copie de l'application, générée par `scripts/postbuild.mjs`).

Build local en sous-dossier, pour tester :

```powershell
$env:BASE_PATH = "/portfolio/"; npm run build; Remove-Item Env:BASE_PATH
```

(macOS / Linux : `BASE_PATH=/portfolio/ npm run build`. Sous Git Bash, préfixer par `MSYS_NO_PATHCONV=1`, sinon `/portfolio/` est converti en chemin Windows.)

## Informations manquantes / à vérifier

Rien n'a été inventé. Ces points sont des **placeholders explicites** à compléter :

| # | Élément | Où | État actuel |
| --- | --- | --- | --- |
| 1 | **URL publique du site** | `.env` → `VITE_SITE_URL=https://example.com` | Placeholder : canonical, Open Graph et JSON-LD pointent vers example.com tant qu'elle n'est pas remplacée (ou définie sur Vercel / via `SITE_URL`) |
| 2 | **Démos en ligne** des 3 projets | `projects.ts` → `links.live: null` | Les anciens liens « Voir le site » pointaient vers `#`. Affiché : « Démo en ligne : non disponible » |
| 3 | **Dépôts de code** France Mobilier et SIO Shop | `projects.ts` → `links.source` | Pointent vers le profil GitHub (comme l'ancien site), pas vers un dépôt dédié |
| 4 | **Rôle** sur SIO Shop | `projects.ts` → `role: null` | Affiché « À préciser » |
| 5 | **Équipe** sur France Mobilier et SIO Shop | `projects.ts` → `team: null` | Affiché « À préciser » |
| 6 | **Date** de la veille « Le Cloud » | `content.ts` → `veille.date: null` | Champ vide dans l'ancien site. Affiché « À préciser » |
| 7 | **CV PDF obsolète** (octobre 2024) | `public/documents/nathan-trichet-cv.pdf` | Mentionne une recherche de stage, ne cite ni le BTS obtenu ni le poste actuel, et contient téléphone et adresse. À remplacer |
| 8 | **Année de la certification Pix** | `content.ts` → `certifications` | 2025 sur l'ancien site, 2023 sur le CV PDF. 2025 conservé, à confirmer |
| 9 | **Sigle « IML »** | `content.ts` | Non développé sur l'ancien site, donc pas développé ici. À ajouter si souhaité |
| 10 | **Liens de vérification** Pix et Atelier RGPD | `content.ts` → `url: null` | Aucun lien dans l'ancien site : pas de bouton « Voir le diplôme » |
| 11 | `sitemap.xml` | `public/` | Non créé : nécessite l'URL définitive (point 1) |

## Confidentialité

Le numéro de téléphone et l'adresse postale figurant dans le CV PDF **ne sont pas affichés** dans les pages : un portfolio public n'en a pas besoin, et le contact passe par l'e-mail (déjà public sur l'ancien site). Ils restent dans le PDF tant qu'il n'est pas remplacé (point 7).

## Crédits

- Polices sous licence SIL Open Font License : Archivo (Omnibus-Type), Bodoni Moda (indestructible type*), Martian Mono (Evil Martians).
- Captures d'écran et illustrations : reprises de l'ancien portfolio.
