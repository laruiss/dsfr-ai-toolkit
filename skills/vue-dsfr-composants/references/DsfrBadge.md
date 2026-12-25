> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Badges - `DsfrBadge`

## 🌟 Introduction

Le composant `DsfrBadge` affiche une information courte de statut, de catégorie ou d’étiquette sous forme de badge.

🏅 La documentation sur le badge sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/badge)

La story sur le badge sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrbadge--docs)

## 📐 Structure

- Le composant est un élément `p` avec la classe `fr-badge`.
- Props permettent de modifier l'apparence du badge selon les props : type (), présence d'icône, taille et gestion du texte trop long.
- Le `label` est affiché à l'intérieur d'un `span`, potentiellement avec la prop `ellipsis` et une taille définie ou maximale pour gérer le texte tronqué.

## 🛠️ Props

| Nom | Type | Défaut | Obligatoire | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | | ✅ | Le texte à afficher dans le badge. |
| `type` | `'success' \| 'warning' \| 'error' \| 'info' \| 'new' \| 'standard'` | `'info'` | | Définit le type de badge et change la couleur du badge en fonction du type. La valeur `standard` permet un badge sans couleur système, personnalisable avec `colorAccent`. |
| `colorAccent` | `'green-tilleul-verveine' \| 'green-bourgeon' \| 'green-emeraude' \| 'green-menthe' \| 'green-archipel' \| 'blue-ecume' \| 'blue-cumulus' \| 'purple-glycine' \| 'pink-macaron' \| 'pink-tuile' \| 'yellow-tournesol' \| 'yellow-moutarde' \| 'orange-terre-battue' \| 'brown-cafe-creme' \| 'brown-caramel' \| 'brown-opera' \| 'beige-gris-galet'` | | | Couleur d'accent du badge, prise en compte uniquement quand `type` vaut `standard`. |
| `noIcon` | `boolean` | `false` | | Si `true`, le badge s'affiche sans icône. |
| `small` | `boolean` | `false` | | Si `true`, affiche un badge de taille réduite. |
| `ellipsis` | `boolean` | `false` | | Si `true`, le texte est tronqué avec des points de suspension s'il est trop long. |

## 📝 Exemples d'utilisation

```vue
<template>
  <DsfrBadge
    type="success"
    label="Approuvé"
  />
</template>
```

```vue
<template>
  <DsfrBadge
    type="info"
    label="Titre peut-être un peu trop long"
    ellipsis
    style="max-width=150px;"
  />
</template>
```

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrBadge } from '@gouvminint/vue-dsfr'
</script>

<template>
  <div class="flex justify-center w-full gap-4">
    <div class="demo-container-col">
      <DsfrBadge
        label="Badge défaut"
      />
      <DsfrBadge
        label="Badge succès"
        type="success"
      />
      <DsfrBadge
        label="Badge danger"
        type="warning"
      />
      <DsfrBadge
        label="Badge erreur"
        type="error"
      />
      <DsfrBadge
        label="Badge info"
        type="info"
      />
      <DsfrBadge
        label="Badge standard glycine"
        type="standard"
        color-accent="purple-glycine"
      />
    </div>
    <div class="demo-container-col">
      <DsfrBadge
        label="Badge petit défaut"
        small
      />
      <DsfrBadge
        label="Badge petit succès"
        type="success"
        small
      />
      <DsfrBadge
        label="Badge petit danger"
        type="warning"
        small
      />
      <DsfrBadge
        label="Badge petit erreur"
        type="error"
        small
      />
      <DsfrBadge
        label="Badge petit info"
        type="info"
        small
      />
      <DsfrBadge
        label="Badge petit standard glycine"
        type="standard"
        color-accent="purple-glycine"
        small
      />
    </div>
    <div class="demo-container-col">
      <DsfrBadge
        label="Badge avec un titre un petit peu trop long"
        type="info"
        ellipsis
        style="max-width: 200px;"
      />
    </div>
  </div>
</template>
```
