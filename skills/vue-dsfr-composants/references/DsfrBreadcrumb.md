> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Fil d’ariane - `DsfrBreadcrumb`

## 🌟 Introduction

Le composant `DsfrBreadcrumb` affiche un fil d’Ariane : la liste des pages parentes de la page courante, dans l’ordre hiérarchique.

Le fil d’Ariane est un système de navigation secondaire qui permet à l’utilisateur de se situer sur le site qu’il consulte.

🏅 La documentation sur le fil d’Ariane sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/fil-d-ariane)

La story sur le fil d’Ariane sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrbreadcrumb--docs)

## 📐 Structure

Dans l’ordre, il se compose des éléments suivants :

- un lien menant à la racine du site (page d’accueil) - obligatoire ;
- des liens vers les pages séparant la racine du site de la page courante - obligatoire si la hiérarchie du site comporte plus d’un niveau ;
- la page courante, seul élément non cliquable - obligatoire.

## 🛠️ Props

| Nom                 | Type   | Défaut                          | Description                                                                                                                                              |
|---------------------|--------|---------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| breadcrumbId        | String | () => useRandomId('breadcrumb') | Identifiant unique pour le composant breadcrumb, généré automatiquement pour assurer l'accessibilité.                                                    |
| links               | Array  | () => [{ text: '' }]            | Un tableau d'objets représentant les liens dans le fil d'Ariane. Chaque objet peut avoir une propriété 'text' et, optionnellement, 'to' pour les routes. |
| navigationLabel     | String | `'vous êtes ici :'`             | Label affiché sur la balise `nav` du fil d’Ariane.                                                                                                       |
| showBreadcrumbLabel | String | `'Voir le fil d’Ariane'`        | Label du bouton d'affichage du fil d’Ariane.                                                                                                             |

## 📡Évenements

Ce composant n'émet pas directement d'événements, mais vous pouvez écouter les événements de clic sur les liens individuels si nécessaire.

## 🧩 Slots

Pas de slots définis pour `DsfrBreadcrumb`. Le contenu est entièrement géré via les props.

## 📝 Exemples

Voici un exemple d'utilisation de DsfrBreadcrumb  :

```vue
<DsfrBreadcrumb
  breadcrumbId="mon-fil-dariane"
  :links="[
    { text: 'Accueil', to: '/' },
    { text: 'Bibliothèque', to: '/bibliotheque' },
    { text: 'Livre', to: '/livre' }
    { text: 'Le Seigneur des anneaux' }
  ]"
/>
```

Code de la démo :

```vue
<script lang="ts" setup>
import { getCurrentInstance } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import { DsfrBreadcrumb } from '@gouvminint/vue-dsfr'

const app = getCurrentInstance()
app?.appContext.app.use(
  createRouter({
    history: createWebHistory(),
    routes: [
      { path: '/', component: { template: '<div>Accueil</div>' } },
      { path: '/bibliotheque', component: { template: '<div>Bibliothèque</div>' } },
      { path: '/livre', component: { template: '<div>Livre</div>' } },
    ],
  }),
)
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrBreadcrumb
      breadcrumb-id="mon-fil-dariane"
      :links="[
        { text: 'Accueil', to: '/' },
        { text: 'Bibliothèque', to: '/bibliotheque' },
        { text: 'Livre', to: '/livre' },
        { text: 'Le Seigneur des anneaux' },
      ]"
    />
  </div>
</template>
```

**Note :**

Sur un écran plus large, le fil d’Ariane apparaîtrait directement en entier, sans le lien "Voir le fil d’Ariane"
