# Documentation intégrée

Sous le premier écran (bouton *DOC* ou défilement), une feuille de verre presque pleine largeur présente la documentation en deux onglets. Le mur peint reste fixe en arrière-plan.

- Théorie : ce qu'est le machine learning et l'apprentissage supervisé (régression ou classification), les notions mathématiques utiles (notations θ, α, Σ…, fonction affine, symbole Σ, dérivée, dérivées partielles et gradient, fonctions composées), les 4 étapes de l'apprentissage supervisé (dataset, modèle, fonction coût, minimisation), puis la descente de gradient (intuition, formule, learning rate, calcul des dérivées), et enfin ce qui est propre au projet (normalisation, vérification).
- Code : d'abord comment utiliser le projet (section « Utiliser le projet » : l'organisation en `core/`, `cli/`, `web/`, puis la CLI avec sa transcription), ensuite les fonctions de `core/` dans l'ordre de l'apprentissage (`parseDataset`, `estimatePrice`, `cost` / `r2`, `gradientStep`, `normalizeSamples` / `denormalizeThetas`, `trainSteps`).

Chaque onglet commence par un sommaire. Un lien du sommaire fait défiler jusqu'à l'étape, y place le focus et met à jour l'adresse (`#documentation-theory-4`), voir [accessibilite.md](accessibilite.md). Ouvrir une adresse qui contient une ancre d'étape ouvre le bon onglet et y fait défiler la page (`tabFromHash`). Changer d'onglet remet l'ancre sur `#documentation`, pour qu'elle ne désigne pas une étape qui n'est plus affichée.

L'id de la section (`documentation`) est défini une seule fois, dans `web/src/shared/features/documentation/DocumentationConfig.ts`. La doc le pose sur sa section et en dérive les ids d'étape, et le bouton DOC du dashboard appelle `scrollToDocumentation()` (`web/src/features/dashboard/lib/scrollToDocumentation.ts`) sans connaître la chaîne.

## Le code affiché est le vrai code

Le code n'est pas recopié : les fichiers de `core/` sont importés avec le suffixe `?annotated` (`@core/trainSteps.ts?annotated`) au build. Le plugin Vite `web/plugins/annotatedCode.ts` renvoie le fichier entier, ligne par ligne, en morceaux `{ text, color?, hover? }`. Shiki (thème CSS variables) donne la couleur, un nom de variable CSS que `web/src/features/docs/styles/code.css` rattache aux tokens de `globals.css`. Le `hover` est la réponse du serveur de langage de TypeScript 7 (`tsc --lsp --stdio`, lancé depuis la racine, un seul process par build) pour chaque identifiant : la définition d'un type défini ailleurs, comme dans VS Code. `pick` (`web/src/features/docs/lib/pick.ts`) extrait ensuite chaque fonction de ces lignes. La documentation montre donc toujours le code qui tourne, et rien de Shiki ni du serveur n'arrive dans le navigateur.

Les définitions sont des arrêts de tabulation d'un seul bloc : le `<pre>` est un groupe nommé (`role="group"`, texte des locales) et un seul identifiant est focalisable à la fois (`tabIndex` 0, les autres -1). Les flèches gauche et droite, Début et Fin passent d'une définition à l'autre. Les mots-clés n'ont pas de bulle. Au survol ou au focus, `CodeContainer` affiche une bulle (`role="tooltip"`) liée au morceau par `aria-describedby`. Elle est rendue dans `document.body` par un portail, dans un `<aside>` nommé (la règle `region` d'axe veut tout contenu dans un repère) : le panneau de la doc a un `backdrop-filter`, qui deviendrait le bloc conteneur d'un `position: fixed`. Elle est mesurée après rendu, bornée à l'écran (au-dessus du morceau si elle déborde en bas) et suit le défilement et le redimensionnement. Elle reste ouverte quand le pointeur passe du morceau à la bulle (fermeture retardée de 150 ms) ; Échap la ferme.

Si une fonction de `core/` est renommée, `pick` lève une erreur au chargement. Le test `web/test/unit/features/docs/lib/pick.test.ts` le détecte avant : il vérifie que chaque fonction citée par la doc est trouvée en entier.

## Les textes sont traduits

Le contenu de la doc est en anglais et en français. Chaque `XContent` lit ses textes dans `web/src/features/docs/locales/<langue>/docs.json` : un message par paragraphe, avec `<Trans>` quand il contient du balisage (`<code>`, `<strong>`), et une `Formula` reçoit son message comme enfant. Les nombres passent par `values` et sont écrits `{{n, number}}` dans le message : c'est le formateur d'i18next qui choisit les séparateurs de la langue. Le signe moins d'une valeur absolue est écrit `−` dans le message.

Changer de langue remplace les textes sans démonter le panneau : l'onglet actif et le défilement sont conservés parce que le panneau n'est pas remonté au changement de langue. Les ancres d'étape ne dépendent pas de la langue : elles valent `stepId(prefix, index)` (`web/src/features/docs/lib/sections.ts`), le préfixe de l'onglet suivi de la position de l'étape. Le champ `id` d'une étape ne sert que de `key` React.

Un test qui rend un contenu de doc est dans `web/test/integration/features/docs/`, comme `CodeContent.test.tsx` : brutal-check refuse un test unitaire qui importe un `XContent`.

## Les chiffres sont calculés

Aucun chiffre lié au dataset ou à l'entraînement n'est écrit à la main. `docFigures` (`web/src/features/docs/lib/docFigures.ts`) les calcule avec `core/` à partir des échantillons, et `figures()` (`web/src/features/docs/lib/figures.ts`) l'exécute une fois sur le dataset et garde le résultat :

- le nombre de voitures, les deux premières lignes, les kilométrages minimum et maximum, la moyenne de `x²` ;
- θ0, θ1 et le coût après la descente avec les réglages par défaut ;
- la solution exacte des moindres carrés, qui sert de témoin ;
- R², RMSE, MAE et le prix prédit à 100 000 km ;
- l'itération à laquelle l'entraînement diverge avec α = 3.

Les pages de théorie, la page de code, l'en-tête et la transcription de la CLI (une étape de l'onglet Code) lisent ces valeurs. La transcription est donc identique à ce qu'affiche vraiment `npm run train`, `predict` et `precision`. `scientificParts` découpe les grands nombres en mantisse et exposant (`1,3 × 10¹⁰` en français, `1.3 × 10¹⁰` en anglais), que le message assemble.

Si `data.csv` ou les réglages par défaut changent, la doc suit d'elle-même. `web/test/unit/features/docs/lib/docFigures.test.ts` fige les valeurs actuelles et vérifie que la descente retombe sur la solution des moindres carrés.

## Fichiers

| Fichier | Rôle |
|---|---|
| `web/src/features/docs/components/orchestrators/DocumentationPage.tsx` | assemble l'en-tête, les onglets et le panneau actif |
| `web/src/features/docs/TheoryContent.ts` | textes de la documentation, un `XContent` par sujet, à la racine de la feature |
| `web/src/features/docs/configs/TabsConfig.ts` | les deux onglets, dont le libellé est la clé `tabs.<id>` |
| `web/src/features/docs/configs/SectionsConfig.ts` | les sections, dont le titre est la clé `sections.<id>`, écrit une seule fois par section |
| `web/src/features/docs/hooks/useDocumentationTabs.ts` | onglet actif et navigation au clavier (`nextTab`) |
| `web/src/features/docs/lib/sections.ts` | regroupe les étapes consécutives de même `sectionId` pour le sommaire |
