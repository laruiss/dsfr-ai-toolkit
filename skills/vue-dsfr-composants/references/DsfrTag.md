> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Tag - `DsfrTag`

## 🌟 Introduction

Le tag catégorise/classe/organise les contenus à l'aide de mots-clés. Il aide les utilisateurs à rechercher et à trouver facilement une information.

Le tag peut être utilisé dans deux contextes :

- Dans le contenu (carte, en-tête, liste) : il catégorise le contenu auquel il est apposé. Il peut être cliquable ou non cliquable ;

- En tant que filtre (dans une page de résultats de recherche par exemple). Dans ce cas il peut-être :

  - activable comme filtre en place à sélectionner/désélectionner ;
  - supprimable, il sert de rappel à un filtre qui a été coché dans une sidebar ou une liste déroulante.

🏅 La documentation sur le tag sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tag)

La story sur le tag sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrtags--docs)

## 📐 Structure

Il se compose des éléments suivants :

- un libellé obligatoire : soit en utilisant la prop `label` soit en utilisant le slot par défaut ;
- une icône optionnelle : avec la prop `icon` qui peut être soit le nom d’une classe correspondant à une icône du DSFR (elle commence par `'fr-icon-'`), soit le nom d’une icône de [`@iconify/vue`](https://iconify.design/docs/icon-components/vue/), cf. la [documentation sur les icônes](https://vue-ds.fr/guide/icones)) et celle du composant [VIcon](./VIcon.md).

## 🛠️ Props

| Nom          | Type                      | Défaut      | Obligatoire | Description                                              |
|--------------|---------------------------|-------------|-------------|----------------------------------------------------------|
| `label`      | `string`                  | `undefined` |             | Le texte affiché sur l'étiquette.                        |
| `link`       | `string`                  | `undefined` |             | URL pour un lien externe. Détermine aussi le type de balise (a ou RouterLink). |
| `tagName`    | `string`                  | `'p'`       |             | Nom de la balise utilisée pour l'étiquette (devrait être `'p'` ou `'button'`).              |
| `icon`       | `string \| InstanceType<typeof VIcon>['$props']`        | `undefined` |             | Icône à afficher dans le tag Peut être un nom ou une configuration d'icône. |
| `disabled`   | `boolean`                 | `undefined` |             | Désactive l'étiquette si elle est un bouton.             |
| `small`      | `boolean`                 | `undefined` |             | Réduit la taille de l'étiquette.                         |
| `iconOnly`   | `boolean`                 | `undefined` |             | Affiche uniquement l'icône, sans texte.                  |
| `selectable` | `boolean`                 | `false`     |             | Rend le tag sélectionnable. |
| `selected`   | `boolean` (si selectable) | `false`     |             | Indique si le tag est sélectionné. |
| `value`      | `T` (si selectable)       | `undefined` |             | Valeur associée au tag (utile dans une liste de tags sélectionnables). |

## 📡 Évenements

Pas d'événements personnalisés pour ce composant. Il se repose sur les événements natifs de ses balises sous-jacentes.

## 🧩 Slots

| Nom       | Description                                              |
|-----------|----------------------------------------------------------|
| default   | Slot par défaut pour ajouter du contenu supplémentaire à côté du label ou de l'icône. |

## 📝 Exemples

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrTag } from '@gouvminint/vue-dsfr'

const loneTag = ref(false)

const filters = ref(['individualTags', 'tagSets'])
</script>

<template>
  <div
    v-if="filters.includes('individualTags')"
    class="flex  gap-2  fr-m-2v  flex-wrap"
  >
    <DsfrTag
      label="Vue Power"
    />
    <DsfrTag
      label="DSFR"
      icon="fr-icon-success-line"
    />
    <DsfrTag
      label="Iconify Power"
      icon="ri-bell-line"
    />
    <DsfrTag
      label="Tag inactif (disabled)"
      icon="ri-stop-line"
      title="désactivé"
      disabled
    />
    <DsfrTag
      label="Icône seule"
      title="Icône seule"
      icon="ri-play-line"
      icon-only
    />
    <DsfrTag
      label="Petit tag"
      title="Petite"
      small
    />
    <DsfrTag
      label="Petit tag avec icone DSFR"
      title="Petite"
      small
      icon="fr-icon-success-line"
    />
    <DsfrTag
      label="Petit tag avec icone Iconify"
      title="Petite"
      small
      icon="ri-checkbox-circle-line"
    />
    <DsfrTag
      label="Tag tout cliquable seul !"
      selectable
      :selected="loneTag"
      @select="loneTag = !loneTag"
    />
    <DsfrTag
      label="Tag cliquable tout seul mais désactivé !"
      selectable
      disabled
      :selected="loneTag"
      @select="loneTag = !loneTag"
    />
  </div>
</template>
```

## ⚙️ Code source du composant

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
