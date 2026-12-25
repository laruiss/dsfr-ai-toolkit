> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# En-tête de tableau - `DsfrTableHeader`

Enfant de `DsfrHeaders` (attention au pluriel), `DsfrHeader` (ici donc au singulier) permet de personnaliser complètement les en-têtes de vos tableaux.

Parfait pour ajouter du texte et des icônes personnalisées, ce composant est un incontournable pour un tableau élégant et fonctionnel.

🏅 La documentation sur le tableau sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tableau/)

La story sur l’en-tête de tableau sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrtableheader--docs)

## 🛠️ Props

| Nom          | Type                          | Défaut | Obligatoire | Description                                                    |
|--------------|-------------------------------|--------|-------------|----------------------------------------------------------------|
| `header`     | `string`                      | `''`   |             | Le texte de l'en-tête du tableau.                              |
| `headerAttrs`| `Object`                      | `{}`   |             | Les attributs HTML supplémentaires pour l'élément `<th>`.      |
| `icon`       | `string \| Object \| undefined` | `undefined` |         | L'icône à afficher dans l'en-tête. Peut être une chaîne ou un objet pour les icônes personnalisées. |

## 📝 Exemples

### Exemple basique

```vue
<DsfrTableHeader header="Nom" />
```

### Exemple avec attributs supplémentaires

```vue
<DsfrTableHeader
  header="Age"
  :headerAttrs="{ class: 'header-age', id: 'age-header' }"
/>
```

### Exemple avec icône

```vue
<DsfrTableHeader
  header="Ville"
  icon="ri-location-pin"
/>
```

### Exemple avec icône

```vue
<DsfrTableHeader
  header="Ville"
  icon="fr-icon-mail-line"
/>
```

### Exemple complet

DsfrTableHeaderDemo.vue :

```vue
<script lang="ts" setup>
import { computed, ref } from 'vue'

import { DsfrTable } from '@gouvminint/vue-dsfr'
import { DsfrTableHeader } from '@gouvminint/vue-dsfr'

const icon = ref<{ name: string } | undefined>({
  name: 'ri-sort-desc',
})

const header = 'En-tête'
const headerAttrs = computed(() => ({
  class: 'ns-resize',
  onClick: ($event) => {
    $event.preventDefault()
    const iconName = icon.value?.name
    icon.value = iconName === 'ri-sort-desc'
      ? { name: 'ri-sort-asc' }
      : iconName === 'ri-sort-asc'
        ? undefined
        : { name: 'ri-sort-desc' }
  },
}))
</script>

<template>
  <DsfrTable
    title="Titre du tableau"
  >
    <template #header>
      <tr>
        <DsfrTableHeader
          class="flex  justify-between items-center"
          :header="header"
          :header-attrs="headerAttrs"
          :icon="icon"
        />
      </tr>
    </template>
    <tr>
      <td>
        Corps du tableau
      </td>
    </tr>
  </DsfrTable>
</template>

<style scoped>
.ns-resize {
  cursor: ns-resize;
}
.flex {
  display: flex;
}
.justify-between {
  justify-content: space-between;
}
.items-center {
  align-items: center;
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
