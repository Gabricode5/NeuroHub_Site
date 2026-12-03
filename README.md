# Collège de la Neurodiversité

Site vitrine statique de l'association, en Astro + TypeScript + Tailwind CSS, conçu en priorité pour l'accessibilité.

## Lancer le projet

```bash
npm install
npm run dev       # site de développement sur http://localhost:4321
npm run build     # vérification des types + site final dans dist/
npm run preview   # voir le site final en local
```

## Pages

| Adresse | Page | Fichier |
|---|---|---|
| `/` | Accueil | `src/pages/index.astro` (sections dans `src/components/sections/`) |
| `/association` | L'association | `src/pages/association.astro` |
| `/college` | Le collège-lycée | `src/pages/college.astro` |
| `/soutenir` | Nous soutenir | `src/pages/soutenir.astro` |
| `/pre-inscription` | Pré-inscription (hors menu, bouton de l'accueil) | `src/pages/pre-inscription.astro` |
| `/contact` | Nous contacter | `src/pages/contact.astro` |

Les pages internes utilisent toutes le même gabarit, `src/components/layout/StandardPage.astro`, qui affiche les blocs décrits dans `src/data/content.ts`.

## Où modifier quoi

- **Un texte** → `src/data/content.ts`. Dans les textes, `**gras**` et `*italique*` sont reconnus.
- **Le menu, l'e-mail de contact, les adresses des widgets HelloAsso** (adhésion, dons, pré-inscription) → `src/data/site.ts`.
- **Une couleur** → `src/styles/tokens.css` ; palette des cartes et vignettes → `src/lib/accents.ts`.
- **L'ordre des sections de l'accueil** → `src/pages/index.astro`.
- **L'en-tête, le pied de page, le panneau d'accessibilité (engrenage)** → `src/components/layout/`.

## Images

Toutes les images servies sont dans `public/images/`, en WebP allégé :

- `membres/` : photos de l'équipe (288 × 288, recadrées sur le visage).
- `soutenir-bg*.webp` : photo de fond de l'accueil et du collège-lycée ; `oip.jpg.webp` : fond de « Pourquoi soutenir l'école ? ».
- Les messages en tête du collège-lycée sont du vrai texte posé sur la photo (`messageHero` dans `src/data/content.ts`, rendu par `src/components/layout/MessageHero.astro`).
- `papillon-livre-2.webp`, `papillion.png` : dessins d'Inès Ramdani.

Tout ce qui est dans `public/` est publié avec le site : n'y laisser que les images utilisées.

## À compléter avant la mise en ligne

- **Dons financiers** (page Nous soutenir) : préciser la déductibilité fiscale des dons.

## HelloAsso

- **Adhésion** (sous l'équipe, page L'association) et **dons** (page Nous soutenir) : cartes du site (`src/components/blocks/HelloAssoCard.astro`, textes `helloassoCards` dans `src/data/content.ts`) avec un bouton vers la page HelloAsso.
- **Pré-inscription** (page Pré-inscription et bas du collège-lycée) : formulaire HelloAsso intégré (`src/components/blocks/HelloAssoWidget.astro`), dont la hauteur s'ajuste au contenu.
- Les liens HelloAsso sont dans `src/data/site.ts` (`helloasso`).

## Formulaire de contact

Le formulaire de la page Contact envoie les messages par [Web3Forms](https://web3forms.com) (gratuit, sans serveur à maintenir) dans la boîte `contactEmail` de `src/data/site.ts`.

- **Activer l'envoi** : sur web3forms.com, saisir l'adresse `contactEmail` ; la clé d'accès arrive par e-mail. La copier dans `web3formsKey` (`src/data/site.ts`). Cette clé peut être publique.
- **Tant que `web3formsKey` est vide**, le formulaire ouvre la messagerie du visiteur avec un e-mail pré-rempli (mailto) ; rien ne se passe si le visiteur n'a pas d'application de messagerie configurée.

## Déploiement

`npm run build` produit le site statique dans `dist/`, à publier tel quel (Netlify, Vercel, GitHub Pages…).

## Référencement (SEO)

- **Titre et description de l'accueil**, **image d'aperçu au partage** → `homeTitle`, `description`, `shareImage` dans `src/data/site.ts`.
- **Description de chaque page** (résultats Google, aperçus WhatsApp/Facebook/LinkedIn) → champ `description` de la page dans `src/data/content.ts` (environ 150 caractères).
- Le gabarit `src/layouts/Base.astro` ajoute à chaque page l'adresse officielle (canonical), les balises de partage (Open Graph) et, sur l'accueil, la fiche de l'association pour Google (JSON-LD).
- **Plan du site** : `/sitemap.xml`, généré par `src/pages/sitemap.xml.ts` (ajouter toute nouvelle page à la liste). `public/robots.txt` l'indique aux moteurs.
- L'adresse officielle du site est `site` dans `astro.config.mjs`.
- À faire une fois en ligne : déclarer le site et `sitemap.xml` sur Google Search Console.

## Accessibilité

- Structure sémantique, lien d'évitement, focus visibles, navigation clavier.
- Panneau d'accessibilité (engrenage en haut à droite) : contraste renforcé, taille du texte, mode concentration, réduction des animations. Réglages mémorisés dans le navigateur.
- Toutes les animations (apparition au scroll, flèche « Découvrir le collège », citations qui défilent) sont coupées sous `prefers-reduced-motion` ou avec le bouton « Réduire les animations ».
- Contrastes vérifiés au ratio WCAG AA (4,5:1) pour chaque couleur de texte sur son fond ; texte justifié sans coupure de mots, aligné à gauche sur mobile et dans les cartes.
