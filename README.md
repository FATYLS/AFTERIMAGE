# AFTERIMAGE™ — Collection 01, Long Exposure

Site e-commerce éditorial pour **AFTERIMAGE**, une marque de mode **fictive** : des vêtements pensés pour le mouvement.
Projet de portfolio front-end. Toute la direction artistique part d'une idée : l'*afterimage*, l'image rémanente qu'une silhouette laisse derrière elle quand elle bouge. Cette idée se retrouve dans les interactions, pas seulement dans les photos.

> Les photos ont été générées par IA (Higgsfield) pour la démo. Les produits, les prix et les personnes sont inventés.

## Ce qu'on peut faire sur le site

| Section | Interaction |
| --- | --- |
| **Loader** | Compteur de 000 à 100, puis le rideau se lève. Affiché une seule fois par session. |
| **Hero** — *You were here.* | La photo fait sa mise au point. Le titre laisse une copie cobalt qui s'efface. **La souris laisse une traînée de photos** qui apparaissent et disparaissent. |
| **Manifeste** — *Clothes in motion.* | Le titre **s'élargit selon la vitesse du scroll** (axe variable de la police), et le texte passe du flou au net mot par mot. |
| **Campagne** | Section épinglée : chaque photo se dévoile par-dessus la précédente, qui recule et devient floue. |
| **Collection 01** | Les pièces se dévoilent de bas en haut. Au survol, une **copie bleutée de l'image** glisse derrière. |
| **The Motion** — *Find the focus.* | La photo est floue : **la souris fait la mise au point** autour d'elle. Un curseur règle la netteté (clavier et tactile). |
| **Lookbook** | Le scroll vertical fait défiler les looks horizontalement. Sur mobile, défilement natif aimanté. |
| **Shop** | Filtres par catégorie, choix de la taille, ajout au **bag** (panneau latéral avec quantités et total). |
| **People** | Portraits révélés en décalé. |
| **Final** — *Leave a trace.* | La copie cobalt du titre suit la souris avec du retard. Inscription à la newsletter (démo). |

## Stack

| Outil | Rôle |
| --- | --- |
| Next.js 16 (App Router) + React 19 | Structure, rendu statique, optimisation des images (`next/image`) |
| TypeScript (strict) | Typage de bout en bout, y compris le catalogue d'images |
| Tailwind CSS 4 | Mise en page et tokens de marque via `@theme` |
| GSAP + ScrollTrigger + `@gsap/react` | Animations, sections épinglées, scroll horizontal |
| Lenis | Scroll fluide synchronisé avec GSAP |
| Archivo (variable, axe `wdth`) + Instrument Serif | Typographie, auto-hébergée avec Fontsource |
| sharp | Optimisation des photos au téléchargement |

## Structure

```
src/
├── app/                  # layout (polices, script de démarrage), page, globals.css
├── components/
│   ├── Loader.tsx        # écran d'ouverture
│   ├── Nav.tsx           # navigation en mix-blend-mode « difference »
│   ├── Hero.tsx          # intro + traînée d'images
│   ├── Manifesto.tsx     # titre élastique au scroll
│   ├── Campaign.tsx      # photos empilées, section épinglée
│   ├── Collection.tsx    # trois pièces fortes, mise en page asymétrique
│   ├── MotionFocus.tsx   # mise au point au pointeur
│   ├── Lookbook.tsx      # défilement horizontal
│   ├── Shop.tsx          # filtres, tailles, ajout au bag
│   ├── BagProvider.tsx   # état du panier (Context)
│   ├── BagDrawer.tsx     # panneau du panier (boîte de dialogue accessible)
│   ├── People.tsx, Finale.tsx, Photo.tsx, SmoothScroll.tsx
├── hooks/useImageTrail.ts  # logique de la traînée d'images
├── lib/                    # gsap, produits, verrouillage du scroll
└── data/images.json        # catalogue des photos (fichier, format, texte alternatif, source)
scripts/download-images.mjs # télécharge et optimise les photos
```

## Choix techniques

**Une seule idée, plusieurs techniques.** L'image rémanente est déclinée de cinq façons : traînée de photos (hero), copie du titre qui s'efface (hero) ou qui suit la souris (final), copie bleutée au survol (collection, shop), et flou/net (campagne, The Motion).

**La traînée d'images réutilise ses éléments.** Huit éléments sont créés une fois et recyclés en boucle : rien n'est ajouté au DOM pendant le mouvement. Une nouvelle image n'apparaît que tous les 90 px parcourus, ce qui garde un rythme régulier quelle que soit la vitesse de la souris.

**La typo réagit au mouvement.** Archivo est une police variable : sa largeur (axe `wdth`, de 62 à 125) est pilotée par une variable CSS `--wdth`, que GSAP anime selon la vitesse de défilement donnée par ScrollTrigger.

**Mise au point sans re-rendu.** Dans *The Motion*, deux couches de la même photo sont superposées : une floutée, une nette, masquée par un `mask-image` en dégradé radial. Le pointeur ne fait que modifier les variables CSS `--x` et `--y` : React ne refait aucun rendu pendant le mouvement.

**Des animations qui s'adaptent.** Chaque effet passe par `gsap.matchMedia()`. Les sections épinglées ne s'activent que sur grand écran. Les effets liés à la souris n'existent qu'avec un vrai pointeur. Tout est désactivé avec « réduire les animations », et la mise en page de repli (grille, défilement natif) est le rendu par défaut en CSS : tout le contenu reste visible même sans JavaScript.

**Pas de flash au chargement.** Un script inline ajoute `.js` (et `.seen` si le loader a déjà été vu) sur `<html>` avant le premier rendu. Le CSS pose alors l'état de départ des animations avant que React ne démarre.

## Accessibilité

- `prefers-reduced-motion` respecté partout : pas de loader, pas de scroll fluide, pas d'animation, mises en page de repli.
- Panier en vraie boîte de dialogue : focus déplacé à l'ouverture, gardé dans le panneau, Échap pour fermer, focus rendu au bouton d'origine, scroll de la page bloqué.
- Tailles en `radiogroup`, filtres avec `aria-pressed`, nombre de résultats annoncé aux lecteurs d'écran.
- Toutes les photos ont un texte alternatif ; les doublons décoratifs (effets) sont masqués.
- *The Motion* reste utilisable au clavier et au doigt grâce au curseur de netteté.

## Lancer le projet

Il faut Node.js 20 ou plus récent.

```bash
npm install     # installe les dépendances ET télécharge les photos dans public/images
npm run dev     # http://localhost:3000
```

Si les photos n'ont pas pu être téléchargées (pas de connexion), relance :

```bash
npm run images
```

Pense à **ajouter `public/images` à ton dépôt Git** une fois les photos téléchargées : le site ne dépendra plus de leur source.

Autres commandes : `npm run build`, `npm run start`, `npm run typecheck`.

## Mettre en ligne

Pousse le projet sur GitHub (avec `public/images`), puis importe le dépôt dans [Vercel](https://vercel.com). Aucune configuration n'est nécessaire.

## Pistes d'amélioration

- Pages produit avec transitions animées entre les pages (View Transitions API).
- Vraie boutique branchée sur Shopify (Storefront API).
- Version anglaise du site.

---

AFTERIMAGE™ est une marque fictive, imaginée pour un projet de portfolio.
