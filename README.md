# Lumen Maison

> Catalogue en ligne de décoration et de meubles, pensé d'abord pour le téléphone.

**Application en ligne :** https://lumen-maison.vercel.app  
**Dépôt GitHub :** https://github.com/Made154/lumen-maison

## Présentation

- **Objet :** une vitrine de boutique de décoration et d'ameublement qui affiche les produits de l'API publique [DummyJSON](https://dummyjson.com/docs/products), avec des noms et descriptions traduits en français.
- **Finalité :** permettre de **parcourir** les produits par catégorie, d'en **rechercher** un par son nom, et d'en **consulter la fiche** (photos, prix, note, stock, produits similaires).
- **Public visé :** des particuliers qui aménagent ou décorent leur logement et consultent le catalogue surtout depuis leur téléphone.

### Parcours utilisateur principal

1. L'utilisateur arrive sur l'accueil et voit les produits **Décoration** puis **Meubles**.
2. Il cherche un produit dans la barre de recherche (« lampe », « canapé »…), qui reste visible en haut de l'écran.
3. Il ouvre la fiche d'un produit, consulte les photos, le prix et le stock, puis rebondit sur un produit de la même catégorie.

## Stack technique

- Next.js 16 (App Router, Cache Components activés), TypeScript
- Framework CSS : **Tailwind CSS v4** — justification :
  - les classes préfixées (`sm:`, `md:`, `lg:`) rendent l'approche **mobile-first** explicite : le style de base vise le téléphone, chaque préfixe ajoute un changement à partir d'une largeur ;
  - aucune feuille de style ni composant imposé : l'interface (cartes, barre de recherche, menu) est construite sur mesure, sans surcharger les styles par défaut de Bootstrap ;
  - seul le CSS réellement utilisé est généré, ce qui allège les pages (EcoIndex, Lighthouse).

## Lancement du projet

L'API DummyJSON est publique et **ne demande aucune clé** : pas de `.env.local` ni de `.env.example` à configurer.

1. `npm install`
2. `npm run dev`, puis ouvrir http://localhost:3000
3. Version de production : `npm run build` puis `npm run start`

## Architecture

| Route | Contenu | Rendu |
| --- | --- | --- |
| `/` | Produits « Décoration » et « Meubles » en grille | Statique, régénéré toutes les heures |
| `/recherche?q=…` | Résultats de recherche, nombre de résultats, message si aucun résultat | Coquille statique + résultats en streaming (`Suspense`) |
| `/produits/[id]` | Fiche produit : photos, marque, prix, note, stock, description, produits de la même catégorie | Route dynamique, squelette `loading.tsx` |

États gérés : `app/error.tsx` (API indisponible, bouton « Réessayer »), `app/not-found.tsx` (produit inexistant), `app/produits/[id]/loading.tsx` (chargement).

- `app/components/` :
  - `Navbar.tsx` — composant **client** (état du menu mobile, fermeture avec Échap) ; logo, barre de recherche, liens ;
  - `SearchBar.tsx` — formulaire `next/form` vers `/recherche` (navigation côté client, sans JavaScript personnalisé) ;
  - `ProductGrid.tsx` — grille responsive réutilisée sur l'accueil, la recherche et la fiche produit ;
  - `ProductCard.tsx` — carte produit de dimensions fixes (image carrée, titre sur 2 lignes, prix en bas).
- `app/lib/` :
  - `products.ts` — **couche de service** : type `Product`, appels à l'API, mise en cache (`"use cache"` + `cacheLife("hours")`), recherche, formatage du prix en euros ;
  - `translations.ts` — traductions françaises des produits (l'API n'existe qu'en anglais).

Tous les appels à l'API sont faits **côté serveur** (composants serveur) ; seule la barre de navigation est un composant client.

## API

Base : `https://dummyjson.com` — [documentation des produits](https://dummyjson.com/docs/products)

| Endpoint | Usage | Documentation |
| --- | --- | --- |
| `GET /products/category/{slug}` | Accueil (`home-decoration`, `furniture`) et « Dans la même catégorie » sur la fiche | [Get products of category](https://dummyjson.com/docs/products) |
| `GET /products/{id}` | Fiche produit `/produits/[id]` | [Get a single product](https://dummyjson.com/docs/products) |
| `GET /products/search?q=…` | Recherche sur les textes d'origine (anglais), complétée par un filtre local sur les noms français | [Search products](https://dummyjson.com/docs/products) |

## Responsive

Points de rupture de Tailwind, choisis en fonction du contenu (largeur minimale lisible d'une carte, place nécessaire dans la barre de navigation).

| Point de rupture | Changement de mise en page | Justification |
| --- | --- | --- |
| Base (< 640px) | Grille de **2 colonnes**, cartes compactes (texte 14px, marges réduites) ; menu replié derrière un bouton ; barre de recherche sur sa propre ligne sous le logo | À 320px, une colonne unique donnait une image de près de 300px de haut par produit : 2 colonnes de ~140px restent lisibles et montrent deux fois plus de produits |
| `sm` (≥ 640px) | Grille de **3 colonnes**, cartes et textes à taille normale | Chaque carte retrouve ~190px de large, assez pour un titre sur 2 lignes en 16px |
| `md` (≥ 768px) | Barre de navigation sur **une ligne** (logo, recherche, liens) ; fiche produit en **2 colonnes** (photos / informations) | Le logo, une recherche de ~300px et les 3 liens tiennent côte à côte à partir de cette largeur ; en dessous, la fiche reste en une colonne pour garder des photos grandes |
| `lg` (≥ 1024px) | Grille de **4 colonnes** | Contenu limité à 1152px (`max-w-6xl`) : 4 cartes d'environ 250px |

Autres choix : cibles tactiles de 44px minimum (bouton menu, champ de recherche, boutons), en-tête collant, images à dimensions fixes (pas de décalage de mise en page) chargées en différé sauf la première rangée.

## Captures d'écran

| Mobile | Tablette | Desktop |
| --- | --- | --- |
| ![Accueil sur mobile](docs/mobile.png) | ![Accueil sur tablette](docs/tablette.png) | ![Accueil sur desktop](docs/desktop.png) |

## Usage de l'IA

Voir [`AI_LOG.md`](AI_LOG.md).
