---
name: direction-visuelle-projet
description: Définit et applique la direction visuelle d’Anima, un catalogue anime React/Next.js inspiré des composants Flowbite et des usages de découverte d’Anime Sama et FR Anime, sans reproduire leurs interfaces.
---

# Direction visuelle du projet Anima

Utilise cette compétence pour concevoir ou modifier l’interface d’Anima. Le produit est un lecteur/catalogue d’anime construit avec React, Next.js et TypeScript, qui s’appuie sur Jikan.

## Intention

Créer une expérience de découverte d’anime immersive, claire et rapide à parcourir. L’interface doit évoquer une plateforme éditoriale soignée : les visuels attirent l’œil, tandis que les titres, les informations utiles et les actions restent immédiatement lisibles.

## Références et limites

- **Flowbite** sert de référence pour la sobriété des composants web, leur cohérence, leur responsive design et leurs états interactifs. Réutilise les composants ou conventions Flowbite/Tailwind déjà présents dans le projet plutôt que d’en introduire une autre version.
- **Anime Sama** et **FR Anime** servent uniquement de références de domaine et d’usage pour comprendre les attentes d’un public anime : catalogue visuel, découverte et accès rapide aux informations.
- Ne copie pas leurs pages, leur composition exacte, leurs textes, leurs logos ou leur identité graphique. Ne présume pas de détails précis de leurs interfaces : privilégie les besoins du produit et une exécution originale pour Anima.

## Principes visuels

- Privilégier une base sombre, profonde et peu saturée, adaptée à la consultation de visuels anime. Réserver les couleurs d’accent aux actions, aux liens et aux états actifs.
- Utiliser les affiches et images disponibles comme principaux éléments visuels, avec un recadrage cohérent et des proportions régulières. Prévoir un état de remplacement élégant lorsqu’une image manque.
- Structurer les pages avec une hiérarchie nette : titre de page, recherche ou filtres, contenu principal, puis détails secondaires.
- Garder une densité de catalogue confortable : grille régulière, espaces constants, libellés lisibles et informations limitées à l’essentiel sur les cartes.
- Employer une typographie sans-serif lisible, des contrastes suffisants et une échelle de titres cohérente. Éviter les petits textes gris peu contrastés, les effets décoratifs omniprésents et les dégradés qui nuisent à la lecture.
- Utiliser des rayons, bordures et ombres avec retenue et de façon cohérente. Les composants doivent sembler appartenir au même système.
- Faire ressortir les états de survol, de focus, de chargement, de sélection, de favori et d’erreur sans dépendre uniquement de la couleur.

## Écrans du produit

- **Accueil** : mettre en avant les tendances et proposer une recherche immédiatement visible. Organiser les suggestions en sections faciles à parcourir.
- **Résultats** : afficher les résultats sous forme de cartes et rendre le filtre par genre simple à trouver, à comprendre et à retirer.
- **Fiche anime** : présenter clairement le titre, le synopsis et le score, puis la bande-annonce lorsqu’elle est disponible. Prévoir des états de remplacement si une donnée Jikan manque.
- **Favoris** : rendre l’ajout ou le retrait explicite et conserver une présentation cohérente avec le catalogue. Les favoris sont stockés localement ; ne pas suggérer une synchronisation de compte inexistante.

## Comportement et accessibilité

- Concevoir d’abord pour les petits écrans, puis adapter la grille, la navigation et les espacements aux écrans plus larges.
- Utiliser des éléments HTML sémantiques, des libellés explicites pour les champs et boutons, une navigation clavier fonctionnelle et un focus visible.
- Assurer un contraste texte/fond lisible et fournir un texte alternatif pertinent aux images informatives.
- Les contrôles doivent être compréhensibles sans survol. Les états vides, chargements, erreurs et données indisponibles doivent être traités explicitement.
- Éviter les animations distrayantes ; respecter `prefers-reduced-motion` si des animations sont ajoutées.

## Méthode d’application

1. Examiner les pages, composants, styles, dépendances et conventions déjà présents avant de choisir une solution.
2. Conserver l’architecture, les composants partagés et les outils de style du projet ; ne pas ajouter de dépendance si les composants existants suffisent.
3. Appliquer la même hiérarchie visuelle et les mêmes règles d’espacement aux écrans concernés, sans refonte hors du périmètre demandé.
4. Vérifier les vues mobile et bureau, les états interactifs, la lisibilité et les données manquantes. Lancer les validations ciblées du projet après une modification de code.

## Règles d’implémentation

- Lire les composants et styles concernés avant de modifier le code. Respecter les conventions de nommage, l’organisation des dossiers, le routeur Next.js et les versions de bibliothèques déjà utilisés.
- Construire les interfaces avec de petits composants réutilisables lorsque cela clarifie plusieurs écrans (par exemple carte anime, bouton favori ou état vide). Éviter les abstractions qui ne servent qu’une seule fois et ne pas dupliquer une variante déjà présente.
- Centraliser les couleurs, espacements, rayons et autres valeurs visuelles récurrentes dans le système de styles existant. Si Tailwind ou Flowbite est déjà configuré, suivre sa configuration ; ne pas installer ni configurer ces outils à nouveau sans nécessité.
- Garder TypeScript strict et les types cohérents avec les données réellement retournées par Jikan. Traiter les champs absents ou optionnels explicitement ; ne pas inventer de données pour remplir l’interface.
- Utiliser les composants serveur par défaut lorsque c’est compatible avec l’architecture. Ajouter `"use client"` uniquement aux composants qui nécessitent une interaction ou une API du navigateur.
- Pour les favoris stockés dans `localStorage`, accéder au stockage côté navigateur seulement. Éviter les accès pendant le rendu serveur et les divergences d’hydratation ; gérer le chargement initial, les changements d’état et l’absence de favoris.
- Fournir des états de chargement, erreur, résultat vide et contenu incomplet au plus près de la zone concernée. Ne pas masquer les erreurs réseau derrière un succès vide ou des données fictives.
- Implémenter les interactions avec des éléments natifs appropriés (`button`, `a`, `input`) et des libellés accessibles. Les icônes seules doivent avoir un nom accessible ; les éléments interactifs doivent rester utilisables au clavier.
- Conserver les fonctionnalités existantes lors d’une amélioration visuelle. Ne pas remplacer une recherche, un filtre ou une action de favori par une maquette purement décorative.
- Vérifier le rendu aux tailles mobile et bureau, les états de focus et de survol, les images manquantes et les cas sans données. Exécuter les vérifications ciblées disponibles (lint, types ou tests) et corriger les régressions introduites.