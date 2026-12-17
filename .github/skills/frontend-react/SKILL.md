---
name: frontend-react
description: Applique les bonnes pratiques senior de React, Next.js et TypeScript pour concevoir, corriger, tester et optimiser des interfaces frontend accessibles et maintenables. À utiliser pour les composants, hooks, état, rendu, interactions, données, performances et tests React.
---

# Bonnes pratiques React et Next.js

Utilise cette compétence pour toute tâche d’interface React, qu’il s’agisse d’ajouter une fonctionnalité, de corriger un bug, de refactoriser un composant ou d’améliorer les performances. Le projet Anima utilise React, Next.js et TypeScript avec des données d’anime provenant de Jikan : respecte en priorité son architecture et ses conventions existantes.

## Principes de conception

- Lis le code concerné, ses appelants, les composants partagés, les styles et les scripts de validation avant de modifier quoi que ce soit. Recherche une implémentation existante à réutiliser.
- Résous le problème à sa source avec le changement le plus petit qui soit complet. Préserve les comportements et l’API publique existants, sauf demande explicite contraire.
- Préfère du code explicite, prévisible et facile à maintenir aux abstractions prématurées. Extrais un composant ou un hook lorsque cela clarifie une responsabilité ou évite une duplication réelle, pas pour chaque bloc JSX.
- Suis les versions, bibliothèques, conventions de nommage et motifs du dépôt. N’ajoute pas de dépendance pour une fonctionnalité déjà couverte par la plateforme ou le projet.
- Garde les composants focalisés : sépare présentation, orchestration d’état et accès aux données lorsque cela rend les responsabilités plus claires, sans créer de couches inutiles.

## Composants et rendu

- Écris des composants fonctionnels avec des props explicites et typées. Utilise `children` ou des composants composables quand cela rend l’interface plus flexible, sans transformer un composant en API générique difficile à comprendre.
- Garde le rendu pur : pour les mêmes props et le même état, le composant doit produire le même résultat. N’effectue pas d’écriture, de requête, de mutation ou d’accès au navigateur pendant le rendu.
- Utilise les clés stables et uniques fournies par les données pour les listes (par exemple l’identifiant Jikan), jamais l’index lorsque la liste peut changer. Ne génère pas une nouvelle clé à chaque rendu.
- Évite les conditions imbriquées difficiles à lire dans le JSX. Donne un rendu explicite aux états pertinents : chargement, erreur, vide, contenu disponible et données partielles.
- Pour les composants destinés à plusieurs usages, préfère des props simples et cohérentes. N’expose pas d’options qui ne répondent à aucun besoin réel.

## État, hooks et effets

- Garde l’état au niveau le plus proche possible de ses consommateurs. Remonte-le uniquement lorsque plusieurs parties de l’interface doivent partager ou synchroniser la même source de vérité.
- Ne stocke pas dans l’état une valeur calculable à partir des props ou d’un autre état : dérive-la pendant le rendu. Utilise `useMemo` uniquement si le calcul est réellement coûteux ou si une référence stable est nécessaire.
- Utilise les mises à jour fonctionnelles (`setState(prev => ...)`) quand la nouvelle valeur dépend de l’ancienne. Évite de muter directement les objets et tableaux d’état.
- Réserve `useEffect` à la synchronisation avec un système extérieur à React (abonnement, API impérative, stockage navigateur). Ne l’utilise pas pour calculer l’affichage ou enchaîner des mises à jour d’état qui peuvent être dérivées directement.
- Déclare toutes les dépendances réactives d’un effet. Ne désactive pas la règle exhaustive-deps pour faire taire un problème ; restructure plutôt le code ou stabilise la logique si nécessaire.
- Nettoie les abonnements, minuteries et écouteurs dans la fonction de retour de l’effet. Annule ou ignore les requêtes devenues obsolètes pour éviter les mises à jour après démontage ou après un changement de paramètres.
- Utilise les hooks uniquement au niveau supérieur d’un composant ou d’un hook personnalisé, jamais dans une condition, une boucle ou une fonction imbriquée.
- N’introduis pas de contexte global pour un état local. Pour un état partagé complexe, commence par les mécanismes déjà présents dans le projet et choisis la solution la plus simple adaptée.

## TypeScript et contrats de données

- Préserve le mode strict et exprime les formes de données avec des types précis. Évite `any`, les assertions de type non vérifiées et les non-null assertions ; ajoute plutôt des gardes et traite les cas absents.
- Distingue les champs obligatoires, optionnels et éventuellement nuls dans les réponses externes. Les données Jikan peuvent être incomplètes : le rendu doit rester valide sans synopsis, score, image ou bande-annonce.
- Valide les données aux frontières lorsqu’elles sont non fiables ou transformées. Ne fais pas confiance à une réponse réseau au seul motif qu’elle est typée.
- Utilise des unions discriminées pour les états ayant des formes distinctes (par exemple `loading`, `success`, `error`) plutôt qu’une collection de booléens susceptibles d’être incohérents.
- N’élargis pas inutilement les types publics d’un composant et ne masque pas une erreur de typage par une conversion de type.

## Next.js, données et navigation

- Respecte le routeur et le modèle de rendu réellement utilisés par le projet. Si l’App Router est en place, privilégie les composants serveur par défaut et ajoute `"use client"` uniquement au sous-arbre qui a besoin d’interactivité, d’état ou d’API navigateur.
- Garde les secrets et les accès privés côté serveur. Les appels à Jikan et toute logique serveur doivent suivre les utilitaires et conventions existants ; n’expose pas de secret dans le bundle client.
- Choisis explicitement le lieu du chargement des données selon le besoin : serveur pour les données initiales adaptées au rendu et au référencement, client pour les interactions qui nécessitent une mise à jour après affichage. Évite de charger deux fois les mêmes données.
- Traite les erreurs réseau, réponses non réussies, limitations et données vides comme des cas distincts. N’affiche pas un succès vide ou des données fictives pour masquer un échec.
- Respecte les conventions de cache, revalidation et gestion d’erreur déjà définies dans l’application. Ne change pas le comportement de cache global pour corriger un seul écran.
- Préserve les URL partageables pour la recherche, les filtres ou la pagination lorsque le produit et les conventions existantes le justifient. Utilise les primitives de navigation du framework plutôt qu’une modification directe de l’historique.
- Accède à `localStorage` et aux autres API du navigateur uniquement côté client. Prévient les divergences d’hydratation en évitant de rendre côté serveur un état qui dépend déjà du stockage local ; gère clairement le chargement, les erreurs de stockage et l’absence de données.

## Performance

- Mesure ou identifie un coût réel avant d’optimiser. `React.memo`, `useMemo` et `useCallback` ne sont pas des réflexes systématiques ; ils peuvent compliquer le code sans bénéfice mesurable.
- Réduis d’abord les rendus et calculs inutiles par une bonne structure d’état, des composants bien délimités et des listes correctement identifiées.
- Pour les contenus volumineux, privilégie la pagination ou les mécanismes de chargement progressif déjà compatibles avec l’API et le produit. N’introduis la virtualisation que si le volume et les mesures la justifient.
- Utilise les mécanismes d’optimisation d’images et de polices du projet et de Next.js lorsqu’ils sont disponibles. Fournis des dimensions ou un ratio pour éviter les décalages de mise en page.
- Évite les effets en cascade, les requêtes dupliquées et le travail coûteux à chaque rendu. Vérifie le comportement en mode Strict de développement, où certains cycles peuvent être répétés volontairement.

## Accessibilité et interactions

- Utilise les éléments HTML natifs correspondant à l’action : liens pour naviguer, boutons pour agir, champs avec labels associés. N’imite pas leur comportement avec des `div` cliquables.
- Fournis un nom accessible aux contrôles, y compris aux boutons représentés uniquement par une icône. Assure une navigation clavier logique, un focus visible et des messages compréhensibles.
- Ne communique pas un état uniquement par la couleur. Respecte les préférences de réduction des animations et évite les changements brusques de focus.
- Utilise un texte alternatif pertinent pour les images informatives et un texte alternatif vide pour les images purement décoratives. Ne répète pas dans le texte alternatif les informations déjà fournies par le contexte.
- Préserve la sémantique des titres, listes, formulaires et régions de page. Associe les messages d’erreur aux contrôles concernés et annonce les changements asynchrones lorsque nécessaire.

## Fiabilité et gestion des erreurs

- Rends les états de chargement, erreur et absence de résultats explicites et localisés à la zone concernée. Prévois aussi les réponses partielles des services externes.
- Ne masque pas une exception derrière un `catch` vide, une valeur par défaut qui ressemble à un succès ou des données de démonstration. Affiche un état récupérable à l’utilisateur et conserve une information utile au diagnostic selon les conventions du projet.
- Désactive ou protège les actions pendant les transitions si cela évite les soumissions répétées, tout en conservant un retour d’état accessible.
- Vérifie les cas limites introduits par le changement : données absentes, liste vide, résultat tardif, changement rapide de recherche et navigation pendant une requête.

## Tests et validation

- Ajoute des tests ciblés pour les nouveaux comportements et les régressions : états de rendu, interactions utilisateur, cas vides ou erreurs et logique dérivée non triviale.
- Préfère les tests via le comportement visible et les interactions aux tests de détails internes, de noms de hooks ou d’appels d’implémentation.
- Utilise les outils de test et les conventions déjà présents. Lance le test ciblé, puis le lint ou la vérification TypeScript pertinents ; élargis aux suites complètes si le changement ou les résultats le nécessitent.
- Pour les changements visuels, vérifie au minimum les dispositions mobile et bureau, le clavier, les états de focus, le contenu manquant et les principaux états asynchrones lorsque l’environnement le permet.
- Rapporte clairement les validations effectuées et celles qui n’ont pas pu être lancées. Ne prétends pas qu’un changement est vérifié sans avoir exécuté les commandes correspondantes.

## Procédure de travail

1. Repérer le composant, ses consommateurs, les types, les styles, les tests et les conventions de données concernés.
2. Identifier le comportement attendu et les états de bord pertinents avant de modifier le code.
3. Implémenter le plus petit changement cohérent, en réutilisant les motifs et composants existants.
4. Ajouter ou adapter des tests uniquement pour le comportement modifié.
5. Exécuter les validations ciblées, examiner le diff et corriger toute régression introduite.
