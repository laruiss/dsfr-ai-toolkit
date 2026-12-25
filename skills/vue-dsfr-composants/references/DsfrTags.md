> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Ensemble de Tags - `DsfrTags`

## 🌟 Introduction

Le composant `DsfrTags` permet d'afficher un groupe de tags interactifs et personnalisables. Il est particulièrement utile pour gérer des listes de filtres ou des catégories sélectionnables. Il s'appuie sur le composant [`DsfrTag`](./DsfrTag.md) et offre la possibilité de suivre l'état des tags sélectionnés via une liaison avec `v-model`.

🏅 La documentation sur le tag sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tag)

La story sur le tag sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrtags--docs)

## 📐 Structure

Ce composant affiche une liste de tags sous forme de `<ul>` et permet d'associer un modèle réactif (`v-model`) pour suivre les sélections des tags interactifs.

## 🛠️ Props

| Nom           | Type                          | Par défaut | Description |
|--------------|------------------------------|-----------|-------------|
| `tags`       | `DsfrTagsTagProps<T>[]`      | `[]`      | Liste des tags à afficher. |
| `modelValue` | `T[]`                        | `undefined` | Liste des valeurs des tags sélectionnés (si les tags sont sélectionnables). |

## 📡 Événements

| Nom                  | Paramètres       | Description |
|----------------------|-----------------|-------------|
| `update:modelValue` | `T[]`            | Émis lorsqu'un tag sélectionnable est (dé)sélectionné, mettant à jour la liste des valeurs sélectionnées. |

## 🧩 Slots

_(Aucun slot spécifique, chaque tag étant généré automatiquement en fonction de la liste fournie en props.)_

## 📝 Exemples

Code de la démo :

```vue
<script lang="ts" setup>
import type { DsfrTagsTagProps } from '@gouvminint/vue-dsfr'

import { computed, ref } from 'vue'

import { DsfrTags } from '@gouvminint/vue-dsfr'

type FruitOrVegetable = 'fruit' | 'legume'

const tagSet: (DsfrTagsTagProps<FruitOrVegetable>)[] = [
  {
    label: 'Les fruits',
    selectable: true,
    value: 'fruit',
  },
  {
    label: 'Les légumes',
    selectable: true,
    value: 'legume',
  },
]

const items: { name: string, type: FruitOrVegetable }[] = [
  {
    name: 'Banane',
    type: 'fruit',
  },
  {
    name: 'Pomme',
    type: 'fruit',
  },
  {
    name: 'Poire',
    type: 'fruit',
  },
  {
    name: 'Courgette',
    type: 'legume',
  },
  {
    name: 'Poivron',
    type: 'legume',
  },
  {
    name: 'Navet',
    type: 'legume',
  },
]

const filters = ref<FruitOrVegetable[]>(['fruit', 'legume'])

const filteredItems = computed(() =>
  items // Get all items
    .filter(item => filters.value.includes(item.type)) // Filter according to filters
    .sort((a, b) => a.name > b.name ? 1 : -1), // Sort alphabetically
)
</script>

<template>
  <div class="max-w-90">
    <div class="fr-mt-2w">
      <DsfrTags
        v-model="filters"
        :tags="tagSet"
      />
    </div>
    <ul>
      <li
        v-for="item of filteredItems"
        :key="item.name"
      >
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.max-w-90 {
  max-width: 90%;
}
</style>
```

## ⚙️ Code source du composant

DsfrTags.types.ts :

```ts
import type { VIcon } from '@gouvminint/vue-dsfr'
import type { HTMLAttributes } from 'vue'

type DsfrTagHtmlAttributes = Omit<HTMLAttributes, 'onSelect'>

interface DsfrTagCommonProps {
  label?: string
  link?: string
  tagName?: string
  icon?: string | InstanceType<typeof VIcon>['$props']
  disabled?: boolean
  small?: boolean
  iconOnly?: boolean
}

type DsfrTagSelectableProps<T = string> = {
  selectable: true
  selected: boolean | undefined
  value: T
}

type DsfrTagNonSelectableProps = {
  selectable?: false | undefined
  selected?: never
  value?: never
}

type DsfrTagsSelectableProps<T = string> = Omit<DsfrTagSelectableProps<T>, 'selected'> & {
  selected?: boolean
}

export type DsfrTagProps<T = string> = DsfrTagCommonProps & (
  DsfrTagSelectableProps<T> | DsfrTagNonSelectableProps
)

export type DsfrTagsTagProps<T = string> = DsfrTagCommonProps & (
  DsfrTagsSelectableProps<T> | DsfrTagNonSelectableProps
) & DsfrTagHtmlAttributes

export type DsfrTagsProps<T = string> = {
  tags: DsfrTagsTagProps<T>[]
  modelValue?: T[]
}
```
