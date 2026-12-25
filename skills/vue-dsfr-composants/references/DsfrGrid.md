> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Grille - `DsfrGrid` et `DsfrGridItem`

## 🌟 Introduction

Les composants `DsfrGrid` et `DsfrGridItem` permettent d’utiliser la grille de 12 colonnes du DSFR sans connaître ses classes : `DsfrGrid` est une ligne (`fr-grid-row`), et chaque `DsfrGridItem` est une colonne (`fr-col-*`) dont on règle la largeur et le décalage pour chaque point de rupture.

Une grille se place en général dans un [`DsfrContainer`](./DsfrContainer.md), qui absorbe les marges négatives des gouttières.

🏅 La documentation sur la grille sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/fondamentaux/grille-et-points-de-rupture)

La story sur la grille sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrgrid--docs)

## 📐 Structure

```text
DsfrContainer           .fr-container
  DsfrGrid              .fr-grid-row
    DsfrGridItem        .fr-col-*
    DsfrGridItem        .fr-col-*
```

Le DSFR définit cinq tailles d’écran. Chaque prop de largeur ou de décalage de `DsfrGridItem` s’applique à partir de son point de rupture, jusqu’à ce qu’une prop d’un point de rupture supérieur prenne le relais :

| Point de rupture | À partir de | Largeur | Décalage   |
|------------------|-------------|---------|------------|
| mobile           | 0           | `span`  | `offset`   |
| `sm`             | 576 px      | `sm`    | `offsetSm` |
| `md`             | 768 px      | `md`    | `offsetMd` |
| `lg`             | 992 px      | `lg`    | `offsetLg` |
| `xl`             | 1248 px     | `xl`    | `offsetXl` |

Pour une grille sémantique, par exemple une liste de cartes, utilisez `tag="ul"` sur `DsfrGrid` et `tag="li"` sur chaque `DsfrGridItem`.

## 🛠️ Props

### `DsfrGrid`

| Nom       | Type                              | Par défaut  | Description |
|-----------|-----------------------------------|-------------|-------------|
| `gutters` | `boolean`                         | `false`     | Ajoute des gouttières entre les colonnes (`fr-grid-row--gutters`). |
| `justify` | `'left' \| 'center' \| 'right'`   | `undefined` | Justification horizontale des colonnes (`fr-grid-row--<justify>`). |
| `align`   | `'top' \| 'middle' \| 'bottom'`   | `undefined` | Alignement vertical des colonnes (`fr-grid-row--<align>`). |
| `tag`     | `string`                          | `'div'`     | Élément HTML à rendre, par exemple `ul`. |

### `DsfrGridItem`

| Nom                                                      | Type                                           | Par défaut  | Description |
|----------------------------------------------------------|------------------------------------------------|-------------|-------------|
| `span`                                                   | `1` à `12` \| `'auto'`                         | `'auto'`    | Largeur sur mobile (`fr-col-<span>`). Sans valeur ou avec `'auto'`, la colonne partage l’espace restant de la ligne (`fr-col`). |
| `sm`, `md`, `lg`, `xl`                                   | `1` à `12` \| `'auto'`                         | `undefined` | Largeur à partir du point de rupture (`fr-col-<bp>-<n>`, ou `fr-col-<bp>` avec `'auto'`). |
| `offset`, `offsetSm`, `offsetMd`, `offsetLg`, `offsetXl` | `1` à `12`                                     | `undefined` | Décalage à partir du point de rupture (`fr-col-offset-<n>`, `fr-col-offset-<bp>-<n>`). |
| `offsetRight`                                            | `boolean`                                      | `false`     | Place tous les décalages à droite plutôt qu’à gauche (suffixe `--right`). |
| `align`                                                  | `'top' \| 'middle' \| 'bottom'`                | `undefined` | Alignement vertical propre à la colonne (`fr-col--<align>`). |
| `tag`                                                    | `string`                                       | `'div'`     | Élément HTML à rendre, par exemple `li`. |

Les largeurs et les décalages sont des nombres : écrivez `:span="6"`, et non `span="6"`, pour que la vérification des types les contrôle. Une valeur hors de l’intervalle 1 à 12 est signalée par `vue-tsc`.

Pour les deux composants, les autres attributs (`class`, `id`, `aria-*`…) sont appliqués à l’élément racine.

## 🧩 Slots

| Composant      | Nom       | Description |
|----------------|-----------|-------------|
| `DsfrGrid`     | `default` | Les colonnes de la ligne, en général des `DsfrGridItem`. |
| `DsfrGridItem` | `default` | Le contenu de la colonne. Pour imbriquer une grille, placez une nouvelle `DsfrGrid` dans une colonne. |

## ⚠️ Points d’attention

- **Sans `span`, une colonne est automatique, même si d’autres points de rupture sont renseignés.** `<DsfrGridItem :md="6">` produit `fr-col fr-col-md-6` : sur mobile, la colonne partage la ligne avec ses voisines. Pour une colonne pleine largeur sur mobile, indiquez `:span="12"`.
- **Une colonne de largeur fixe ne devient pas automatique à un point de rupture supérieur.** Avec `:span="6"` et `md="auto"`, la colonne garde une largeur maximale de 50 % à partir de `md`, car la classe `fr-col-md` du DSFR ne redéfinit pas la largeur maximale de `fr-col-6`. Pour une colonne automatique, laissez `span` vide ou à `'auto'`.
- **`offsetRight` s’applique à tous les décalages de la colonne.** Pour combiner un décalage à gauche et un décalage à droite selon le point de rupture, ajoutez la classe du DSFR avec `class`, par exemple `class="fr-col-offset-lg-2--right"`.

## 📝 Exemples

```vue
<DsfrContainer>
  <DsfrGrid gutters>
    <DsfrGridItem :span="12" :md="6" :lg="4">…</DsfrGridItem>
    <DsfrGridItem :span="12" :md="6" :lg="4">…</DsfrGridItem>
    <DsfrGridItem :span="12" :lg="4">…</DsfrGridItem>
  </DsfrGrid>
</DsfrContainer>
```

### Largeurs et alignements

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrContainer } from '@gouvminint/vue-dsfr'
import { DsfrGrid } from '@gouvminint/vue-dsfr'
import { DsfrGridItem } from '@gouvminint/vue-dsfr'
</script>

<template>
  <DsfrContainer>
    <p class="fr-text--bold">
      Colonnes automatiques : l’espace est partagé à parts égales
    </p>
    <DsfrGrid gutters>
      <DsfrGridItem
        v-for="index in 3"
        :key="index"
      >
        <p class="demo-cell">
          fr-col
        </p>
      </DsfrGridItem>
    </DsfrGrid>

    <p class="fr-text--bold fr-mt-4w">
      Largeurs par point de rupture : 1 colonne sur mobile, 2 à partir de md, 4 à partir de lg
    </p>
    <DsfrGrid gutters>
      <DsfrGridItem
        v-for="index in 4"
        :key="index"
        :span="12"
        :md="6"
        :lg="3"
      >
        <p class="demo-cell">
          fr-col-12 fr-col-md-6 fr-col-lg-3
        </p>
      </DsfrGridItem>
    </DsfrGrid>

    <p class="fr-text--bold fr-mt-4w">
      Colonnes alignées en bas, centrées horizontalement
    </p>
    <DsfrGrid
      gutters
      justify="center"
      align="bottom"
    >
      <DsfrGridItem :span="4">
        <p class="demo-cell demo-cell--tall">
          fr-col-4
        </p>
      </DsfrGridItem>
      <DsfrGridItem :span="4">
        <p class="demo-cell">
          fr-col-4
        </p>
      </DsfrGridItem>
    </DsfrGrid>
  </DsfrContainer>
</template>

<style scoped>
.demo-cell {
  margin: 0;
  padding: 1rem;
  overflow-wrap: anywhere;
  background-color: var(--background-alt-blue-france);
}

.demo-cell--tall {
  min-height: 8rem;
}
</style>
```

### Décalages

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrContainer } from '@gouvminint/vue-dsfr'
import { DsfrGrid } from '@gouvminint/vue-dsfr'
import { DsfrGridItem } from '@gouvminint/vue-dsfr'
</script>

<template>
  <DsfrContainer>
    <DsfrGrid gutters>
      <DsfrGridItem
        :span="12"
        :md="6"
        :offset-md="3"
      >
        <p class="demo-cell">
          fr-col-12 fr-col-md-6 fr-col-offset-md-3
        </p>
      </DsfrGridItem>
    </DsfrGrid>

    <DsfrGrid
      gutters
      justify="right"
    >
      <DsfrGridItem
        :span="12"
        :md="4"
        :offset-md="2"
        offset-right
      >
        <p class="demo-cell">
          fr-col-12 fr-col-md-4 fr-col-offset-md-2--right
        </p>
      </DsfrGridItem>
    </DsfrGrid>
  </DsfrContainer>
</template>

<style scoped>
.demo-cell {
  margin: 0;
  padding: 1rem;
  overflow-wrap: anywhere;
  background-color: var(--background-alt-blue-france);
}
</style>
```

### Grille en liste

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrContainer } from '@gouvminint/vue-dsfr'
import { DsfrGrid } from '@gouvminint/vue-dsfr'
import { DsfrGridItem } from '@gouvminint/vue-dsfr'

const fruits = ['Banane', 'Pomme', 'Poire', 'Kiwi', 'Mangue', 'Cerise']
</script>

<template>
  <DsfrContainer>
    <DsfrGrid
      tag="ul"
      gutters
      class="demo-list"
    >
      <DsfrGridItem
        v-for="fruit of fruits"
        :key="fruit"
        tag="li"
        :span="6"
        :md="4"
        :lg="2"
      >
        <p class="demo-cell">
          {{ fruit }}
        </p>
      </DsfrGridItem>
    </DsfrGrid>
  </DsfrContainer>
</template>

<style scoped>
.demo-list {
  list-style: none;
}

.demo-cell {
  margin: 0;
  padding: 1rem;
  background-color: var(--background-alt-blue-france);
}
</style>
```

## ⚙️ Code source des composants

DsfrGrid.types.ts :

```ts
/**
 * Nombre de colonnes de la grille du DSFR, de 1 à 12
 */
export type DsfrGridColumnCount = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

/**
 * Largeur d’une colonne : nombre de colonnes, ou `'auto'` pour partager l’espace restant de la ligne
 */
export type DsfrGridSpan = DsfrGridColumnCount | 'auto'

/**
 * Alignement vertical, pour toute la ligne ou pour une seule colonne
 */
export type DsfrGridAlign = 'top' | 'middle' | 'bottom'

/**
 * Justification horizontale des colonnes dans la ligne
 */
export type DsfrGridJustify = 'left' | 'center' | 'right'

export interface DsfrGridProps {
  /**
   * Ajoute des gouttières entre les colonnes (`fr-grid-row--gutters`)
   */
  gutters?: boolean
  /**
   * Justification horizontale des colonnes (`fr-grid-row--<justify>`)
   */
  justify?: DsfrGridJustify
  /**
   * Alignement vertical des colonnes (`fr-grid-row--<align>`)
   */
  align?: DsfrGridAlign
  /**
   * Élément HTML à rendre (`div` par défaut, `ul` pour une liste)
   */
  tag?: string
}

export interface DsfrGridItemProps {
  /**
   * Largeur sur mobile, sans point de rupture (`fr-col-<span>`).
   * Sans valeur, ou avec `'auto'`, la colonne partage l’espace restant de la ligne (`fr-col`).
   */
  span?: DsfrGridSpan
  /**
   * Largeur à partir du point de rupture `sm` (`fr-col-sm-<sm>`, ou `fr-col-sm` avec `'auto'`)
   */
  sm?: DsfrGridSpan
  /**
   * Largeur à partir du point de rupture `md` (`fr-col-md-<md>`, ou `fr-col-md` avec `'auto'`)
   */
  md?: DsfrGridSpan
  /**
   * Largeur à partir du point de rupture `lg` (`fr-col-lg-<lg>`, ou `fr-col-lg` avec `'auto'`)
   */
  lg?: DsfrGridSpan
  /**
   * Largeur à partir du point de rupture `xl` (`fr-col-xl-<xl>`, ou `fr-col-xl` avec `'auto'`)
   */
  xl?: DsfrGridSpan
  /**
   * Décalage sur mobile, sans point de rupture (`fr-col-offset-<offset>`)
   */
  offset?: DsfrGridColumnCount
  /**
   * Décalage à partir du point de rupture `sm` (`fr-col-offset-sm-<offsetSm>`)
   */
  offsetSm?: DsfrGridColumnCount
  /**
   * Décalage à partir du point de rupture `md` (`fr-col-offset-md-<offsetMd>`)
   */
  offsetMd?: DsfrGridColumnCount
  /**
   * Décalage à partir du point de rupture `lg` (`fr-col-offset-lg-<offsetLg>`)
   */
  offsetLg?: DsfrGridColumnCount
  /**
   * Décalage à partir du point de rupture `xl` (`fr-col-offset-xl-<offsetXl>`)
   */
  offsetXl?: DsfrGridColumnCount
  /**
   * Place tous les décalages à droite plutôt qu’à gauche (suffixe `--right`)
   */
  offsetRight?: boolean
  /**
   * Alignement vertical propre à la colonne (`fr-col--<align>`)
   */
  align?: DsfrGridAlign
  /**
   * Élément HTML à rendre (`div` par défaut, `li` dans une liste)
   */
  tag?: string
}
```
