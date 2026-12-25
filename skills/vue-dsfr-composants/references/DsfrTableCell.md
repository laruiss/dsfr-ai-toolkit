> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Cellule de tableau - `DsfrTableCell`

## 🌟 Introduction

Le composant `DsfrTableCell` affiche une cellule de tableau. Son contenu peut être un texte ou un composant personnalisé.

🏅 La documentation sur le tableau sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tableau)

La story sur la cellule de tableau sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrtablerow--docs)

## 🛠️ Props

| Nom        | Type                   | Défaut | Obligatoire | Description                                                                       |
|------------|------------------------|--------|-------------|-----------------------------------------------------------------------------------|
| `field`    | `string \| Object`     |        | ✅           | Les données de la cellule. Peut être une chaîne ou un objet pour des options avancées. |
| `cellAttrs`| `Object`               | `{}`   |             | Les attributs HTML supplémentaires pour l'élément `<td>`.                         |

**Conseil de pro**

Utilisez la propriété component pour insérer des composants Vue personnalisés dans vos cellules, ajoutant une touche unique à votre tableau !

## 📝 Exemples

### Exemple de Texte Simple

```vue
<template>
  <DsfrTable
    title="Titre du tableau"
  >
    <template #header>
      <DsfrTableHeaders :headers="headers" />
    </template>
    <tr>
      <DsfrTableCell field="texte simple" />
    </tr>
  </DsfrTable>
</template>
```

### Exemple avec élément HTML et attributs de cellule (*cell*)

```vue
<template>
  <DsfrTable
    title="Titre du tableau"
  >
    <template #header>
      <DsfrTableHeaders :headers="headers" />
    </template>
    <tr>
      <DsfrTableCell
        :field="{
          component: 'a',
          text: 'Vers la page d\'accueil',
          href: '/',
          'aria-label': 'Vers la page d’accueil',
        }"
        :cell-attrs="{ class: 'text-bold', style: 'color: blue;' }"
      />
    </tr>
  </DsfrTable>
</template>
```

### Exemple avec composant personnalisé

DsfrTableCellDemo.vue :

```vue
<script lang="ts" setup>
import { getCurrentInstance } from 'vue'

import { DsfrTag } from '@gouvminint/vue-dsfr'
import { DsfrTable } from '@gouvminint/vue-dsfr'
import { DsfrTableCell } from '@gouvminint/vue-dsfr'
import { DsfrTableHeaders } from '@gouvminint/vue-dsfr'

getCurrentInstance()?.appContext.app.component('DsfrTag', DsfrTag)

const headers = ['Nom', 'Prénom', 'Email', 'Statut']

const fieldWithComponent = {
  component: 'DsfrTag',
  label: 'Succès',
  class: 'success',
}
</script>

<template>
  <DsfrTable
    title="Tableau avec une cellule personnalisée"
  >
    <template #header>
      <DsfrTableHeaders :headers="headers" />
    </template>
    <tr>
      <DsfrTableCell field="Le nom" />
      <DsfrTableCell field="Le prénom" />
      <DsfrTableCell field="l’adresse email" />
      <DsfrTableCell :field="fieldWithComponent" />
    </tr>
  </DsfrTable>
</template>

<style scoped>
:deep(.success) {
  color: var(--success-425-625);
  background-color: var(--success-950-100);
}
</style>
```

## ⚙️ Code source du composant

DsfrTable.types.ts :

```ts
import type { VIcon } from '@gouvminint/vue-dsfr'
import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'vue'

export type DsfrTableRowProps = {
  rowData?: (string | Record<string, any>)[]
  rowAttrs?: HTMLAttributes
}

export type DsfrTableHeaderProps = {
  header?: string
  headerAttrs?: ThHTMLAttributes & { onClick?: (e: MouseEvent) => void }
  icon?: string | InstanceType<typeof VIcon>['$props']
}

export type DsfrTableHeadersProps = (string | (DsfrTableHeaderProps & { text?: string }))[]

export type DsfrTableCellProps = {
  field: string | Record<string, unknown>
  cellAttrs?: TdHTMLAttributes
  component?: string
  text?: string
  title?: string
  class?: string
  onClick?: Promise<void>
}

export type DsfrTableProps = {
  title: string
  headers?: DsfrTableHeadersProps
  rows?: (DsfrTableRowProps | (DsfrTableCellProps | { component: string, [k: string]: unknown } | string)[])[]

  rowKey?: ((row: (string | Record<string, any>)[] | undefined) => string | number | symbol | undefined) | string
  noCaption?: boolean
  pagination?: boolean
  currentPage?: number
  resultsDisplayed?: number
}
```

Avec DsfrTableCell, chaque cellule de votre tableau est une toile vierge prête à être personnalisée. Amusez-vous bien à coder ! 🎨
