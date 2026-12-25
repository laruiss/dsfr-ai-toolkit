> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Conteneur - `DsfrContainer`

## 🌟 Introduction

Le composant `DsfrContainer` centre le contenu d’une page et lui donne les marges latérales et la largeur maximale du DSFR, sans avoir à écrire les classes `fr-container`. C’est le premier niveau de la grille, qui contient les lignes [`DsfrGrid`](./DsfrGrid.md).

🏅 La documentation sur la grille sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/fondamentaux/grille-et-points-de-rupture)

La story sur le conteneur sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrcontainer--docs)

## 📐 Structure

- `<DsfrContainer>` : un élément (`div` par défaut) qui porte la classe `fr-container`.
  - Sur mobile, il occupe toute la largeur avec des marges latérales de 1 rem.
  - À partir du point de rupture `md`, ses marges passent à 1,5 rem et sa largeur est limitée à 78 rem, centrée.

Les gouttières de [`DsfrGrid`](./DsfrGrid.md) reposent sur des marges négatives que le conteneur absorbe : placez une grille avec gouttières dans un `DsfrContainer`.

## 🛠️ Props

| Nom     | Type                               | Par défaut  | Description |
|---------|------------------------------------|-------------|-------------|
| `from`  | `'sm' \| 'md' \| 'lg' \| 'xl'`     | `undefined` | Point de rupture à partir duquel le conteneur s’applique (`fr-container-<from>`). En dessous, le contenu est bord à bord. Sans valeur, le conteneur s’applique à toutes les tailles d’écran. |
| `fluid` | `boolean`                          | `false`     | Variante fluide, sans marges latérales ni largeur maximale (`fr-container--fluid`, ou `fr-container-<from>--fluid` avec `from`). |
| `tag`   | `string`                           | `'div'`     | Élément HTML à rendre, par exemple `main` ou `section`. |

Les autres attributs (`class`, `id`, `aria-*`…) sont appliqués à l’élément racine.

## 🧩 Slots

| Nom       | Description |
|-----------|-------------|
| `default` | Contenu du conteneur. |

## 📝 Exemples

```vue
<DsfrContainer tag="main">
  <DsfrGrid gutters>
    <DsfrGridItem :span="12" :md="6">…</DsfrGridItem>
    <DsfrGridItem :span="12" :md="6">…</DsfrGridItem>
  </DsfrGrid>
</DsfrContainer>
```

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrContainer } from '@gouvminint/vue-dsfr'
</script>

<template>
  <div class="demo">
    <DsfrContainer class="demo__container">
      <p class="demo__content">
        Conteneur standard : marges latérales et largeur maximale de 78 rem.
      </p>
    </DsfrContainer>

    <DsfrContainer
      from="md"
      class="demo__container"
    >
      <p class="demo__content">
        Conteneur à partir de <code>md</code> : bord à bord sur mobile, centré au-delà.
      </p>
    </DsfrContainer>

    <DsfrContainer
      fluid
      tag="section"
      class="demo__container"
    >
      <p class="demo__content">
        Conteneur fluide rendu comme une <code>section</code> : ni marges latérales ni largeur maximale.
      </p>
    </DsfrContainer>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.demo__container {
  background-color: var(--background-alt-blue-france);
}

.demo__content {
  margin: 0;
  padding: 1rem;
  background-color: var(--background-default-grey);
}
</style>
```

## ⚙️ Code source du composant

DsfrContainer.types.ts :

```ts
/**
 * Points de rupture du DSFR à partir desquels un conteneur peut s’appliquer
 */
export type DsfrContainerBreakpoint = 'sm' | 'md' | 'lg' | 'xl'

export interface DsfrContainerProps {
  /**
   * Point de rupture à partir duquel le conteneur s’applique (`fr-container-<from>`).
   * En dessous, le contenu occupe toute la largeur, sans marges latérales.
   * Sans valeur, le conteneur s’applique à toutes les tailles d’écran (`fr-container`).
   */
  from?: DsfrContainerBreakpoint
  /**
   * Variante fluide : ni marges latérales ni largeur maximale (`--fluid`)
   */
  fluid?: boolean
  /**
   * Élément HTML à rendre (`div` par défaut)
   */
  tag?: string
}
```
