# Site Luméa

Site vitrine de Luméa : fenêtres virtuelles, plafonds ciel et ambiances vidéo pour les professionnels de Nice, Cannes et Monaco. Site statique construit avec Astro : rapide, sans base de données, sans cookie de suivi.

## Lancer le site en local

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:4321. En local, le formulaire n'envoie rien : il redirige vers la page de remerciement.

## Avant la mise en ligne

Tout ce qui reste à compléter est **surligné en jaune pointillé** sur le site et se règle dans deux fichiers.

1. **`src/data/site.ts`** : téléphone, e-mail, adresse, raison sociale, SIRET, RCS, TVA, directeur de la publication, hébergeur, prestataire du formulaire.
2. **`astro.config.mjs`** : remplacer `https://www.example.com` par le vrai nom de domaine. Cette adresse sert au plan du site, au fichier robots.txt et aux liens de partage.

À valider avec le client avant publication :

- les prix « à partir de » (`src/data/products.ts`, `src/data/content.ts`), puis passer `pricesConfirmed` à `true` ;
- les engagements de la Garantie Rendu, le rappel sous 24 h, la simulation sous 48 h et les formalités à Monaco (`src/data/content.ts`) ;
- les droits d'utilisation des visuels du dossier Drive.

## Aperçu client (GitHub Pages)

Chaque envoi sur la branche `main` republie automatiquement l'aperçu sur https://mrvision92.github.io/lumea/ (workflow `.github/workflows/deploy.yml`). Cette version affiche un bandeau « Version de présentation », n'est pas indexée par Google et son formulaire n'envoie rien.

## Mettre en ligne

**Netlify (recommandé)** : connecter le dossier, commande de build `npm run build`, dossier publié `dist`. Le formulaire est capté automatiquement par Netlify Forms : les demandes arrivent dans l'onglet *Forms* et peuvent être transférées par e-mail.

**Autre hébergeur** : créer un formulaire chez un service comme Formspree, puis coller l'adresse fournie dans `form.endpoint` (`src/data/site.ts`).

## Où modifier quoi

| Contenu | Fichier |
|---|---|
| Coordonnées et mentions légales | `src/data/site.ts` |
| Les 12 produits (textes, prix, images) | `src/data/products.ts` |
| Les 4 pages métiers | `src/data/usages.ts` |
| Questions fréquentes | `src/data/faq.ts` |
| Étapes, prix, engagements, comparatif | `src/data/content.ts` |
| Couleurs et typographies | `src/styles/global.css` |
| Images produits | `src/assets/products/m01` à `m12` |

Dans les titres, un mot entre astérisques (`*ciel*`) reçoit le surlignage jaune de la charte : un seul mot par titre.

## Règles à respecter en ajoutant du contenu

- Toujours signaler les visuels : les fichiers nommés `ia-…` affichent « Illustration IA », les autres « Illustration d'ambiance ».
- Aucune promesse médicale ou thérapeutique, ni de conformité au Code du travail.
- Aucun nom de marque de fabricant.
- Pas de faux avis : n'ajouter des témoignages qu'avec l'accord écrit des clients.
- Ajouter un outil de statistiques (Google Analytics, etc.) oblige à installer un bandeau de consentement et à mettre à jour la page Cookies.
