> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Tuile - `DsfrTile`

## 🌟 Introduction

La tuile est un raccourci ou point d’entrée qui redirige les utilisateurs vers des pages de contenu. Elle fait généralement partie d'une collection ou liste de tuiles similaires. La tuile n’est jamais présentée de manière isolée.

Le composant `DsfrTile` est une tuile flexible et stylisée, idéale pour afficher des informations sous forme de cartes visuelles dans une interface utilisateur. Ce composant permet d'intégrer des images, des SVG, des descriptions, des détails et des liens, tout en offrant de nombreuses options de personnalisation visuelle.

🏅 La documentation sur la tuile sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tuile)

La story sur la tuile sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrtile--docs)

## 📐 Structure

- Un pictogramme `fr-artwork` uniquement (jpg, png, svg, etc), *optionnel* (des SVG sont à trouver dans `@gouvfr/dsfr/dist/artwork/**`)
- Une première zone de détail, composée d’une précision, sous forme de tags (cliquables ou non) ou de badges (jusqu'à 4 éléments), *optionnels*
- Un titre (prop **`title`**) reprenant celui de l’objet visé (page de destination, action, site), **obligatoire**
- Une description (prop **`description`**), *optionnelle*
- Une deuxième zone de détail (prop **`details`**), composée d’un texte, *optionnelle*
- Une icône illustrative (par défaut, une flèche), *optionnelle*

## 🛠️ Props

| Nom               | Type                                                                                    | Description                                           | Valeur par défaut                                         | Obligatoire |
|-------------------|-----------------------------------------------------------------------------------------|-------------------------------------------------------|-----------------------------------------------------------|-------------|
| `title`           | `string`                                                                                | Le titre de la tuile.                                 | `'Titre de la tuile'`                                     | ✅           |
| `imgSrc`          | `string`                                                                                | Source de l'image à afficher.                         | `undefined`                                               |             |
| `svgPath`         | `string`                                                                                | Chemin vers le SVG à afficher.                        | `undefined`                                               |             |
| `svgAttrs`        | `Record<string, unknown>`                                                               | Attributs pour le SVG.                                | `{ viewBox: '0 0 80 80', width: '80px', height: '80px' }` |             |
| `description`     | `string`                                                                                | Description de la tuile.                              | `undefined`                                               |             |
| `details`         | `string`                                                                                | Détails supplémentaires à afficher dans la tuile.     | `undefined`                                               |             |
| `disabled`        | `boolean`                                                                               | Si vrai, la tuile est désactivée et non cliquable.    | `false`                                                   |             |
| `horizontal`      | `boolean`                                                                               | Si vrai, la tuile est affichée horizontalement.       | `false`                                                   |             |
| `vertical`        | `'md' \| 'lg'`                                                                          | Taille verticale de la tuile.                         | `undefined`                                               |             |
| `to`              | `RouteLocationRaw`                                                                      | Lien ou destination du routeur Vue.                   | `'#'`                                                     |             |
| `titleTag`        | [*`TitleTag`*](https://vue-ds.fr/docs/types.md#title-tag "'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'") | Tag HTML pour le titre.                               | `'h3'`                                                    |             |
| `download`        | `boolean`                                                                               | Si vrai, le lien est un téléchargement.               | `false`                                                   |             |
| `small`           | `boolean`                                                                               | Si vrai, affiche une tuile plus petite.               | `false`                                                   |             |
| `icon`            | `boolean`                                                                               | Si faux, n'affiche pas d'icône dans la tuile.         | `true`                                                    |             |
| `noBorder`        | `boolean`                                                                               | Si vrai, n'affiche pas de bordure autour de la tuile. | `false`                                                   |             |
| `shadow`          | `boolean`                                                                               | Si vrai, affiche une ombre autour de la tuile.        | `false`                                                   |             |
| `noBackground`    | `boolean`                                                                               | Si vrai, n'affiche pas de fond dans la tuile.         | `false`                                                   |             |
| `grey`            | `boolean`                                                                               | Si vrai, affiche un fond gris pour la tuile.          | `false`                                                   |             |
| `titleLinkAttrs`  | *`Record<string, unknown>`*                                                             | Attributs à passer au lien du titre                   | `undefined`                                               |             |

## 📡Événements

Ce composant ne déclenche pas d'événements spécifiques.

## 🧩 Slots

- `header` : Slot pour insérer du contenu personnalisé dans l'en-tête de la tuile.

## 📝 Exemples

Code de la démo :

```vue
<script lang="ts" setup>
import svgCityHall from '@gouvfr/dsfr/dist/artwork/pictograms/buildings/city-hall.svg'
import svgHouse from '@gouvfr/dsfr/dist/artwork/pictograms/buildings/house.svg'
import svgSchool from '@gouvfr/dsfr/dist/artwork/pictograms/buildings/school.svg'
import svgContract from '@gouvfr/dsfr/dist/artwork/pictograms/document/contract.svg'
import svgDocument from '@gouvfr/dsfr/dist/artwork/pictograms/document/driving-licence.svg'
import { getCurrentInstance, ref } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import { DsfrButton } from '@gouvminint/vue-dsfr'
import { DsfrTile } from '@gouvminint/vue-dsfr'

const title = 'Ma formidable tuile'
const imgSrc = ref<string>()
const svgPath = ref<string | undefined>(svgSchool)
const description = 'Une tuile absolument formidable'
const disabled = ref(false)
const horizontal = ref(false)
const details = 'Détails (optionnel)'
const to = '/dummy-path'
const titleTag = 'h2'
const download = false
const small = false
const icon = ref(true)
const noBorder = false
const shadow = false
const noBackground = false
const grey = false

function toggleSvgImg () {
  svgPath.value = svgPath.value === undefined ? getRandomSvg() : undefined
  imgSrc.value = imgSrc.value === undefined ? `https://placekittens.com/80/80` : undefined
}

function setRandomSvg () {
  imgSrc.value = undefined
  svgPath.value = getRandomSvg()
}

function getRandomSvg () {
  const svgs = [svgSchool, svgCityHall, svgHouse, svgContract, svgDocument]
  return svgs[Math.floor(Math.random() * svgs.length)]
}

const app = getCurrentInstance()
app?.appContext.app.use(
  createRouter({
    history: createWebHistory(),
    routes: [
      { path: '', component: { template: '<div>Accueil</div>' } },
      { path: '/dummy-path', component: { template: '<div>DummyPath</div>' } },
    ],
  }),
)
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrTile
      :title="title"
      :img-src="imgSrc"
      :svg-path="svgPath"
      :description="description"
      :details="details"
      :horizontal="horizontal"
      :disabled="disabled"
      :to="to"
      :title-tag="titleTag"
      :download="download"
      :small="small"
      :icon="icon"
      :no-border="noBorder"
      :shadow="shadow"
      :no-background="noBackground"
      :grey="grey"
    />
    <div class="fr-my-2v  flex  gap-2">
      <DsfrButton
        type="button"
        :label="disabled ? 'Activer' : 'Désactiver'"
        secondary
        @click="disabled = !disabled"
      />
      <DsfrButton
        type="button"
        label="Horizontal / Vertical"
        secondary
        @click="horizontal = !horizontal"
      />
      <DsfrButton
        type="button"
        label="Avec / sans icône"
        secondary
        @click="icon = !icon"
      />
      <DsfrButton
        type="button"
        label="Image / SVG"
        secondary
        @click="toggleSvgImg()"
      />
      <DsfrButton
        type="button"
        label="SVG aléatoire"
        secondary
        @click="setRandomSvg()"
      />
    </div>
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrTiles.types.ts :

```ts
import type { RouteLocationRaw } from 'vue-router'

export type DsfrTileProps = {
  title?: string
  imgSrc?: string
  svgPath?: string
  svgAttrs?: Record<string, unknown>
  description?: string
  details?: string
  disabled?: boolean
  horizontal?: boolean
  vertical?: 'md' | 'lg'
  to?: RouteLocationRaw
  titleTag?: string
  download?: boolean
  small?: boolean
  icon?: boolean
  noBorder?: boolean
  shadow?: boolean
  noBackground?: boolean
  grey?: boolean
  enlarge?: boolean
  titleLinkAttrs?: Record<string, unknown>
}

export type DsfrTilesProps = {
  tiles?: (DsfrTileProps & { containerClass?: string })[]
  horizontal?: boolean
}
```
