> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Citation - `DsfrQuote`

## 🌟 Introduction

Le composant `DsfrQuote` permet d’afficher une citation stylisée, accompagnée d’un auteur, d’une source, et éventuellement d’une image illustrative. Ce composant respecte les standards du [Design System de l'État Français (DSFR)](https://www.systeme-de-design.gouv.fr/) pour offrir une présentation élégante et accessible.

🏅 La documentation sur les liens d’évitement le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/citation)

La story sur les liens d’évitement sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrquote--docs)

## 📐 Structure

Le composant affiche :

- Une citation (`<blockquote>`) avec un lien optionnel vers la source.
- Une légende (`<figcaption>`) contenant :
  - Le nom de l’auteur.
  - La source de la citation, accompagnée d’un lien ou de détails supplémentaires.
- Une image optionnelle, destinée à illustrer visuellement la citation.

## 🛠️ Props

| Nom          | Type                              | Défaut       | Description                                                                 |
|--------------|-----------------------------------|--------------|-----------------------------------------------------------------------------|
| `quote`      | `string`                          | `undefined`  | Texte de la citation.                                                      |
| `author`     | `string`                          | `undefined`  | Nom de l’auteur de la citation.                                            |
| `details`    | `{ label: string, url: string }[]`| `[]`         | Détails supplémentaires sous forme de liste (liens ou texte).              |
| `source`     | `string`                          | `''`         | Nom de la source de la citation.                                           |
| `sourceUrl`  | `string`                          | `''`         | URL de la source, utilisée pour l’attribut `cite` du bloc de citation.     |
| `quoteImage` | `string`                          | `''`         | URL de l’image illustrative associée à la citation.                        |
| `size`       | `xs / sm / md / lg / xl`          | `md`         | taille du texte                                                            |
| `accent`     | `couleur dsfr`                    | `undefined`  | couleur d'accentuation                                                     |

## 📡Événements

Aucun événement spécifique n'est émis par ce composant.

## 🧩 Slots

Aucun slot disponible pour ce composant.

## 📝 Exemples

### Exemple de base

```vue
<DsfrQuote
  quote="L'accessibilité numérique est un droit fondamental."
  author="Tim Berners-Lee"
  source="W3C"
  sourceUrl="https://www.w3.org/"
  :details="[
    { label: 'Voir le site officiel', url: 'https://www.w3.org/' }
  ]"
  quoteImage="https://www.example.com/image.jpg"
/>
```

### Exemple complet

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrQuote } from '@gouvminint/vue-dsfr'

const quote = 'LA citation'
const author = 'Pierre-Louis EGAUD'
const details = [
  {
    url: 'https://www.wikipedia.fr',
    label: 'wikipedia',
  },
]
const source = 'Duckduckgo'
const sourceUrl = 'https://www.duckduckgo.com'
const quoteImage = 'https://placekittens.com/150/150'
const size = 'lg'
const accent = 'orange-terre-battue'
</script>

<template>
  <DsfrQuote
    :quote="quote"
    :author="author"
    :details="details"
    :source="source"
    :source-url="sourceUrl"
    :quote-image="quoteImage"
    :size="size"
    :accent="accent"
  />
</template>
```

## ⚙️ Code source du composant

DsfrQuote.types.ts :

```ts
import type { DsfrColorAccent } from '@gouvminint/vue-dsfr'

export type DsfrQuoteProps = {
  quote?: string
  author?: string
  details: { label: string, url: string }[]
  source: string
  sourceUrl: string
  quoteImage?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  accent?: DsfrColorAccent
}
```
