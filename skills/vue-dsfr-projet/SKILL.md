---
name: vue-dsfr-projet
description: Installer, configurer et mettre à jour VueDsfr dans un projet Vue ou Nuxt - create-vue-dsfr, imports CSS, imports automatiques Vite, icônes hors ligne, thème clair et sombre, migrations de version, toaster, autocomplétion. À utiliser pour démarrer un projet VueDsfr, régler un problème de styles ou d’icônes, ou monter de version.
---

# Mettre en place et maintenir un projet VueDsfr

| Besoin | Fiche |
| --- | --- |
| Installation, CSS, imports automatiques | [pour-commencer](./references/pour-commencer.md) |
| Monter de version majeure | [migrations](./references/migrations.md) |
| Icônes, usage hors ligne, SSR | [icones](./references/icones.md) |
| Pictogrammes | [pictogrammes](./references/pictogrammes.md) |
| Thème clair et sombre | [useScheme](./references/useScheme.md) |
| Notifications temporaires | [recette-toaster](./references/recette-toaster.md) |
| Suggestions depuis une API | [recette-autocompletion](./references/recette-autocompletion.md) et [useAutocompleteSearch](./references/useAutocompleteSearch.md) |
| Mesure d’audience (Eulerian) | Skill `vue-dsfr-mesure-audience` |
| Bouton dans l’en-tête | [recette-bouton-dans-header](./references/recette-bouton-dans-header.md) |

## Nouveau projet

```bash
npm init vue-dsfr
```

L’assistant prépare Vue ou Nuxt avec le CSS et les imports automatiques. Préférez-le à une installation manuelle.

## Projet existant

Avant d’installer, regardez la plage de `@gouvfr/dsfr` acceptée par VueDsfr. La dernière version du DSFR peut être trop récente :

```bash
npm view @gouvminint/vue-dsfr dependencies.@gouvfr/dsfr peerDependencies
```

Installez ensuite `@gouvfr/dsfr` dans cette plage, avec `@gouvminint/vue-dsfr` et `@iconify/vue`. Ajoutez le CSS dans cet ordre :

```ts
import '@gouvfr/dsfr/dist/core/core.main.min.css'
import '@gouvfr/dsfr/dist/component/component.main.min.css'
import '@gouvfr/dsfr/dist/utility/utility.main.min.css'
import '@gouvfr/dsfr/dist/scheme/scheme.min.css' // Seulement si les thèmes sont utilisés
import '@gouvminint/vue-dsfr/styles'
```

N’enregistrez pas VueDsfr comme plugin global (`app.use(VueDsfr)`) : tous les composants iraient dans le bundle.

## Nuxt

Déclarez les mêmes fichiers dans `css` de `nuxt.config.ts`. Avant d’ajouter `vue-dsfr-nuxt-module`, vérifiez qu’il accepte votre version de VueDsfr :

```bash
npm view vue-dsfr-nuxt-module peerDependencies
```

`useScheme` utilise `window` : appelez-le dans `onMounted`.

## Diagnostic

| Symptôme | Cause probable |
| --- | --- |
| Composants sans style | CSS du DSFR non importé, ou `@gouvminint/vue-dsfr/styles` oublié |
| Icônes `fr-icon-*` ou marges absentes | `utility.main.min.css` manquant |
| Icônes Iconify absentes sur un réseau fermé | Appels à l’API Iconify bloqués : voir la fiche icônes |
| Pas de thème sombre | `scheme.min.css` manquant ou `useScheme` non appelé |
| Composant inconnu dans le template | Import absent, ou `vueDsfrComponentResolver` non configuré |
| `vueDsfrComponentResolver` introuvable | Depuis la version 8, il s’importe de `@gouvminint/vue-dsfr/meta` |

## Montée de version

1. Notez la version actuelle et lisez toutes les sections intermédiaires de la fiche migrations.
2. Cherchez dans le code les usages concernés avant de mettre à jour.
3. Mettez à jour VueDsfr et `@gouvfr/dsfr` ensemble.
4. Relancez types, lint et tests, puis contrôlez à l’écran les composants cités par le guide.
