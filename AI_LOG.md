# AI_LOG

J'ai développé ce projet avec l'aide de Claude (Anthropic), via l'extension Claude Code dans VS Code, sous forme d'échanges successifs : je formulais un besoin, l'assistant proposait une modification du code, je la vérifiais dans le navigateur, et mes remarques donnaient lieu à la demande suivante.

Les prompts sont recopiés tels que je les ai envoyés. Les spécifications ont été formalisées à partir de mes demandes, et non rédigées sous cette forme avant chaque prompt.

**Ma part dans le projet :** choix de l'API et du thème, demandes de fonctionnalités, repérage des défauts d'affichage (taille des cartes, rendu mobile), tests visuels en vue responsive (iPhone 402px, tablette, ordinateur), création du dépôt GitHub, déploiement sur Vercel et captures d'écran.

---

## Entrée 1 — Barre de recherche et page `/recherche`

### 1. Spécification
- **Objectif** : pouvoir chercher un produit par son nom depuis n'importe quelle page.
- **Comportement responsive** :
  - Petit écran : barre visible en permanence sous le logo, sur toute la largeur.
  - Moyen écran : barre dans la ligne de navigation, entre le logo et les liens.
  - Grand écran : idem, largeur limitée (~320px).
  - Justification des seuils : à partir de `md` (768px), logo, recherche et liens tiennent sur une seule ligne.
- **Contraintes** : formulaire accessible (`role="search"`, libellé), fonctionne sans JavaScript, insensible aux accents et aux majuscules, résultats typés et mis en cache.
- **Critères d'acceptation** : « canape » trouve « Canapé… » ; une recherche sans résultat affiche un message ; le build passe.

### 2. Prompt
> on peut rajouter une barre de recherche

### 3. Analyse du résultat
| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Formulaire `next/form` avec `action="/recherche"` et champ `q` | Conservé | Navigation côté client, adresse de résultats partageable, fonctionne sans JavaScript |
| Lecture de `searchParams` dans un composant enveloppé dans `<Suspense>` | Conservé | Imposé par le mode Cache Components : le reste de la page reste statique |
| Recherche sur les noms français et les marques, insensible aux accents (`normalize("NFD")`) | Conservé | Les noms affichés sont en français alors que l'API n'indexe que l'anglais |
| Barre de recherche placée dans le menu déroulant mobile | Rejeté | Atteignable au clavier quand le menu est fermé, et cachée derrière un clic : déplacée sous le logo, toujours visible |
| Garder le mot tapé dans la barre sur la page de résultats | Rejeté | Demande `useSearchParams` dans le layout et une frontière `Suspense` de plus ; le mot est rappelé dans le titre des résultats |

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : recherches sur la version compilée : « lampe » → Lampe de table, « canape » → Canapé Annibale Colombo, « deco plante » → Plante décorative d'intérieur, « zzz » → « Aucun produit ».

---

## Entrée 2 — Cartes produits de dimensions identiques

### 1. Spécification
- **Objectif** : en testant la page d'accueil, j'ai constaté que les cartes d'une même rangée n'avaient pas la même hauteur (noms sur 1 ou 2 lignes, prix décalés). Toutes les cartes doivent avoir exactement les mêmes dimensions.
- **Comportement responsive** : identique à tous les formats, la carte suit la largeur de sa colonne.
- **Contraintes** : pas de hauteur fixe en pixels (le texte doit pouvoir être agrandi à 200 %), nom complet toujours accessible.
- **Critères d'acceptation** : prix alignés sur toute la rangée ; une image non carrée ne déforme pas la carte.

### 2. Prompt
> faut que les card des produits soient toutes idenatiques surtout dans les dimensions

### 3. Analyse du résultat
| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Carte en `flex flex-col h-full`, étirée par la grille | Conservé | Hauteurs égales sans valeur fixe |
| Titre `line-clamp-2` avec une hauteur minimale de 2 lignes | Conservé | Titre court ou long prend la même place ; hauteur en `rem`, qui suit le zoom |
| Prix en `mt-auto` | Conservé | Prix aligné en bas de toutes les cartes |
| Image dans un conteneur `aspect-square overflow-hidden` | Conservé | Format constant ; le zoom au survol ne déborde plus de la carte |
| Attribut `title` avec le nom complet | Conservé | Nom tronqué lisible au survol (et en entier dans l'`alt` et sur la fiche) |

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : vérifié visuellement sur l'accueil : cartes de même hauteur et prix alignés, y compris pour « Cadre photo arbre généalogique » (titre sur 2 lignes) à côté de « Balançoire décorative » (1 ligne). Voir `docs/desktop.png`.

---

## Entrée 3 — Grille compacte sur téléphone

### 1. Spécification
- **Objectif** : en réduisant la fenêtre au maximum, j'ai constaté que chaque carte prenait toute la largeur de l'écran avec une image immense. La liste doit être agréable à parcourir sur un téléphone.
- **Comportement responsive** :
  - Petit écran (< 640px) : 2 colonnes, cartes compactes.
  - Moyen écran (≥ 640px) : 3 colonnes.
  - Grand écran (≥ 1024px) : 4 colonnes.
  - Justification des seuils : à 320px, une seule colonne donnait une image d'environ 290px par produit ; 2 colonnes d'environ 140px restent lisibles.
- **Contraintes** : même grille sur toutes les pages (composant réutilisable), aucun défilement horizontal à 320px.
- **Critères d'acceptation** : 2 cartes par ligne sur téléphone, cartes toujours de taille identique.

### 2. Prompt
> ok quand je fais le reponsive et que je reduit la fenetrev de mon ecran aux max faut reduire les card des podduit pour faire plus jolie sur un telephone

### 3. Analyse du résultat
| Élément proposé | Décision | Justification |
| --- | --- | --- |
| Grille `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4` | Conservé | Remplace `grid-cols-1 sm:grid-cols-2` ; approche mobile-first |
| Composant `ProductGrid` partagé (accueil, recherche, fiche) | Conservé | Supprime la grille dupliquée dans plusieurs pages |
| Texte en 14px, marges et coins réduits sous 640px | Conservé | Sans cela, le titre tronqué ne gardait que 2 ou 3 mots |

### 4. Vérification
- [x] Testé en vue responsive : iPhone (402px), tablette (environ 680px), ordinateur (environ 1240px) — captures dans `docs/`
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : 2 colonnes sur iPhone, 3 sur tablette, 4 sur ordinateur, sans défilement horizontal, sur la version déployée.

---

## Entrée 4 — Mise en conformité avec le sujet

### 1. Spécification
- **Objectif** : vérifier le projet point par point par rapport au sujet et compléter ce qui manquait : trois endpoints exploités, gestion des erreurs et du « introuvable », cibles tactiles de 44px, navigation au clavier, README et AI_LOG.
- **Comportement responsive** : en-tête plus compact sur mobile (recherche sur sa propre ligne), titres et espacements réduits sous 640px.
- **Contraintes** : appels à l'API côté serveur uniquement, réponses typées, aucun `any`.
- **Critères d'acceptation** : `npm run build` et `eslint` sans erreur ; un produit inexistant affiche « Page introuvable » ; une panne de l'API affiche un bouton « Réessayer ».

### 2. Prompt
> (texte complet du sujet du projet collé dans la conversation)

### 3. Analyse du résultat
| Élément proposé | Décision | Justification |
| --- | --- | --- |
| 3ᵉ endpoint `GET /products/search?q=` fusionné avec le filtre français | Conservé | Exploitation réelle : « sofa » ou « lamp » trouvent désormais les produits ; les résultats hors des catégories de la boutique sont écartés |
| Paramètres construits avec `URLSearchParams` | Conservé | Encodage correct de la saisie |
| `app/error.tsx` avec `retry()` | Conservé | API de Next 16 (`retry` remplace `reset` dans la doc de la version installée) |
| `app/not-found.tsx` | Conservé | Message et lien de retour pour un identifiant inconnu |
| Section « Dans la même catégorie » sur la fiche produit | Conservé | Réutilise l'endpoint catégorie (déjà en cache) et `ProductGrid` |
| `width`/`height` + `loading="lazy"` sur toutes les images | Corrigé | Chargement différé pour toutes sauf les 4 premières, pour ne pas retarder le LCP |
| Bouton menu de 40px, champ de recherche de 36px | Corrigé | Portés à 44px (cibles tactiles) |
| Fermeture du menu avec Échap | Conservé | Navigation au clavier demandée par la liste de contrôle |
| Liens `text-blue-100` sur fond `blue-600` | Corrigé | Contraste limite ; passés en blanc, soulignés au survol |
| Suppression des SVG inutilisés du starter (`public/`) | Conservé | Aucun fichier inutile en ligne |

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur
- Autres : `npx eslint .` sans erreur ; sur la version compilée : « sofa » → 1 résultat, « table » → 4, `/produits/999` → « Page introuvable », `/produits/47` affiche « Dans la même catégorie ». Dépôt GitHub créé et application déployée sur Vercel par mes soins, puis vérifiée en ligne sur https://lumen-maison.vercel.app.
