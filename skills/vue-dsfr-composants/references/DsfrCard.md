> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Carte - `DsfrCard`

## 🌟 Introduction

La carte est un composant d’aperçu de contenu. Il s’agit d'un composant permettant un aperçu d'une page et un lien vers cette dernière. Elle fait généralement partie d'une liste menant vers des contenus similaires.

La carte existe en trois tailles (LG, MD, SM) et deux formats (horizontal et vertical) déclinés sur deux supports (desktop et mobile). Les cartes horizontales sont réservées au desktop (en mobile, une carte horizontale devient verticale).

🏅 La documentation sur la carte sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/carte)

La story sur la carte sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrcard--docs)

## 📐 Structure

Une carte digne de ce nom se compose des éléments suivants :

- un titre (prop **`title`**, de type `string`), reprenant celui de l’objet visé (page de destination, action, site).
- un lien (prop **`link`**, de type `string`), sur le titre de la carte.
- une image (prop **`imgSrc`**, de type `string`), issue ou en lien avec la page de destination à laquelle on peut ajouter une description textuelle de l'image (prop **`altImg`**, de type `string`), ce texte alternatif sera affiché sur la page si l'image ne peut pas être chargée et sera très utile pour l'accessibilité.
- deux zones de détails destinées à une icône et un texte - optionnels (props **`detail`** et **`endDetail`**, de type `string`).
- une description (prop **`description`**, de type `string`), de 5 lignes maximum (tronquée au-delà).
- une icône illustrative (par défaut, une flèche) - optionnelle peut se désactiver (prop **`noArrow`**, de type `boolean`).
- une zone d’action, composée de boutons (prop **`buttons`**, un tableau d'objets pouvant contenir les props à passer à chaque bouton (cf. le composant [`DsfrButton`](./DsfrButton.md) afin de connaître les props à passer)).
- une zone d’action, composée de liens (prop **`linksGroup`**, un tableau d'objets composé de la propriété **`label`** (`string`),et de **`link`** (`string`) s'il s'agit d'un lien interne au site ou à l'application, ou de **`href`** (`string`) s'il s'agit d'un lien externe).

Autres props :

- la taille de la carte (prop **`size`**, de type `string`) qui peut prendre plusieurs valeurs: `md`, `medium`, `large`, `lg`, `sm`, `small`.
- le ratio de l'image (33%, 40% ou 50%) (prop **`imgRatio`**, de type `string`) qui peut prendre plusieurs valeurs: `md`, `medium`, `large`, `lg`, `sm`, `small`.
- la balise du titre (prop **`titleTag`**, de type `string`) afin de respecter la hiérarchie des titres. Valeurs possibles: `h1`, `h2`, `h3`, `h4`, `h5`, `h6`.
- l'orientation de la carte (verticale par défaut) (prop **`horizontal`**, de type `boolean`) pour la basculer à l'horizontal.
- une variante de carte indiquant que l’évènement de clic lancera un téléchargement (prop **`download`**, de type `boolean`).

## 🛠️ Props

|  Nom                   |   Type      |  Défaut         | Obligatoire        | Description |
| ---------------------- | ---------   | --------------- | ------------------ | ---- |
| `title`                | *`string`*  |                 | ✅                 | Titre de la carte |
| `description`          | *`string`*  |                 |                    | Description de la carte |
| `titleLinkAttrs`       | *`Record<string, unknown>`* | |                    | Attributs à passer au lien du titre |
| `altImg`               | *`string`*  | `''`            |                    | Contenu de l’attribut `alt` de l’image de la carte |
| `buttons`              | [*`DsfrButtonProps[]`*](https://vue-ds.fr/types#dsfrbutton-et-dsfrbuttongroup)  | `[]`            |                    | Tableau de props à donner à DsfrButton |
| `badges`              | [*`DsfrBadgeProps[]`*](https://vue-ds.fr/types#dsfrbadge)  | `[]`            |                    | Tableau de props à donner à DsfrBadge |
| `detail`               | *`string`*  | `''`            |                    | Texte à mettre dans la première zone de détail |
| `detailIcon`           | *`string`*  | `''`            |                    | Icône à mettre dans la première zone de détail ([nom d’une icône `@iconify/vue` ou `DSFR`](https://vue-ds.fr/guide/icones)) |
| `endDetail`            | *`string`*  | `''`            |                    | Texte à mettre dans la deuxième zone de détail |
| `endDetailIcon`         | *`string`*  | `''`            |                    | Icône à mettre dans la deuxième zone de détail ([nom d’une icône `@iconify/vue` ou `DSFR`](https://vue-ds.fr/guide/icones)) |
| `download`             | *`boolean`* | `false`         |                    | Est-ce que cette carte permet de télécharger un fichier ? |
| `horizontal`           | *`boolean`* | `false`         |                    | Est-ce que la carte doit être affiché avec l’image et le texte au même niveau ? |
| `imgSrc`               | *`string`*  | `''`            |                    | URL vers l’image |
| `link`                 | *`string`*  | `''`            |                    | Lien vers lequel la carte pointe |
| `linksGroup`           | *`({ label: string, to?: RouteLocationRaw, link?: string, href?: string })[]`*  | `[]`            |                    | liste de liens : objet contenant `to` ou `href` pour le lien et `label` avec le texte du lien |
| `size`                 | *`'md'* \| 'medium' \| 'large' \| 'lg' \| 'sm' \| 'small' \| undefined`*  | `'md'`          |                    | Taille de la carte |
| `imgRatio`             | *`'md' \| 'medium' \| 'large' \| 'lg' \ 'sm' \ 'small' \ undefined`*  | `'md'`          |                    |
| `titleTag`             | [*`TitleTag`*](https://vue-ds.fr/docs/types.md#title-tag "'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'") | `'h3'`          |          | Balise du titre de la carte |

## 🧩 Slots

`start-details`  permet de placer une précision, sous forme de tags (cliquables ou non)

cf. DSFR : [Composant - Tag](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tag) ou [Composant - Badge](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/badge) (jusqu'à 4 éléments)
cf. DSFR : [Composant - Carte](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/carte/).

## 📝 Exemples

### 📝Exemple avec tags et badges dans l’en-tête sans actions

Code de la démo :

```vue
<script lang="ts" setup>
import type { DsfrBadgeProps } from '@gouvminint/vue-dsfr'

import { getCurrentInstance } from 'vue'

import { DsfrTags } from '@gouvminint/vue-dsfr'
import { VIcon as VICon } from '@gouvminint/vue-dsfr'
import { DsfrCard } from '@gouvminint/vue-dsfr'

const app = getCurrentInstance()
app?.appContext.app.component('VICon', VICon)

const link = 'https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/carte'
const description = 'Description exceptionnellement précise'
const detail = 'Détails absolument essentiels'
const detailIcon = 'Détails absolument essentiels'
const endDetail = 'Autres détails absolument essentiels'
const endDetailIcon = 'fr-icon-arrow-right-line'
const altImg = 'Un adorable quoique redoutable chaton'
const imgSrc = 'https://placekittens.com/450/400'

const exampleTags = [
  {
    label: 'Tag1',
  },
  {
    label: 'Tag2',
  },
  {
    label: 'Tag3',
  },
  {
    label: 'Tag4',
  },
]

const exampleBadges = [
  {
    label: 'Badge info',
    type: 'info',
  },
  {
    label: 'Badge success',
    type: 'success',
  },
] as DsfrBadgeProps[]
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrCard
      :img-src="imgSrc"
      :link="link"
      :description="description"
      :detail="detail"
      :detail-icon="detailIcon"
      :end-detail="endDetail"
      :end-detail-icon="endDetailIcon"
      :alt-img="altImg"
      :badges="exampleBadges"
      title="Titre de la carte"
      size="large"
      ratio-img="large"
    >
      <template #start-details>
        <DsfrTags
          :tags="exampleTags"
        />
      </template>
    </DsfrCard>
  </div>
</template>
```

### 📝Exemple avec actions sans tags

Code de la démo :

```vue
<script lang="ts" setup>
import { getCurrentInstance } from 'vue'

import { VIcon as VICon } from '@gouvminint/vue-dsfr'
import { DsfrCard } from '@gouvminint/vue-dsfr'

const app = getCurrentInstance()
app?.appContext.app.component('VICon', VICon)

const description = 'Description exceptionnellement précise'
const detail = 'Détails absolument essentiels'
const detailIcon = 'Détails absolument essentiels'
const endDetail = 'Autres détails absolument essentiels'
const endDetailIcon = 'fr-icon-arrow-right-line'
const altImg = 'Un adorable quoique redoutable chaton'
const imgSrc = 'https://placekittens.com/450/400'

const actions = [
  {
    label: 'Valider',
    onClick: (event: MouseEvent) => {
      event.preventDefault()
      alert('Valider') // eslint-disable-line no-alert
    },
  },
  {
    label: 'Annuler',
    secondary: true,
    onClick: (event: MouseEvent) => {
      event.preventDefault()
      alert('Annuler') // eslint-disable-line no-alert
    },
  },
]
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrCard
      link="https://www.data.gouv.fr/fr/datasets/r/0c3f1b2e-4a5d-4a7b-8f9c-6d1e0f3a2b8c"
      :title-link-attrs="{
        target: '_blank',
        rel: 'noopener noreferrer',
      }"
      :img-src="imgSrc"
      :description="description"
      :detail="detail"
      :detail-icon="detailIcon"
      :end-detail="endDetail"
      :end-detail-icon="endDetailIcon"
      :alt-img="altImg"
      ratio-img="large"
      size="large"
      title="Titre de la carte"
      :buttons="actions"
    />
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrCard.types.ts :

```ts
import type { DsfrBadgeProps } from '@gouvminint/vue-dsfr'
import type { DsfrButtonProps } from '@gouvminint/vue-dsfr'
import type { VIcon } from '@gouvminint/vue-dsfr'
import type { RouteLocationRaw } from 'vue-router'

export type DsfrCardDetailProps = {
  icon?: string | InstanceType<typeof VIcon>['$props']
}

export type DsfrCardProps = {
  imgSrc?: string
  link?: string | RouteLocationRaw
  title: string
  titleLinkAttrs?: Record<string, unknown>
  description?: string
  size?: 'md' | 'medium' | 'large' | 'lg' | 'sm' | 'small' | undefined
  detail?: string
  detailIcon?: DsfrCardDetailProps['icon']
  endDetail?: string
  endDetailIcon?: DsfrCardDetailProps['icon']
  altImg?: string
  titleTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  badges?: DsfrBadgeProps[]
  buttons?: DsfrButtonProps[]
  imgRatio?: 'md' | 'medium' | 'lg' | 'large' | 'sm' | 'small'
  linksGroup?: {
    label: string
    to?: RouteLocationRaw
    /** @deprecated utiliser href à la place, link sera supprimé dans une version future */
    link?: string
    href?: string
  }[]
  noArrow?: boolean
  horizontal?: boolean
  download?: boolean
  enlarge?: boolean
}
```
