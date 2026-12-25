> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# En-tête - `DsfrHeader`

## 🌟 Introduction

Le composant `DsfrHeader` affiche l’en-tête d’un site : bloc-marque, nom et description du service, logo de l’opérateur, liens d’accès rapide, barre de recherche et sélecteur de langue.

🏅 La documentation sur l’en-tête sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/en-tete)

La story sur l’en-tête sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrheader--docs)

## 📐 Structure

L’en-tête est composé :

- du bloc Marque - obligatoire.
- du nom de site optionnel.
- d’une ‘baseline’ (description) sous le nom de site.
- d’une partie fonctionnelle optionnelle - proposant des **accès rapides** et/ou une [barre de recherche](./DsfrSearchBar.md) et/ou un [sélecteur de langue](./DsfrLanguageSelector.md) - adaptée aux besoins particuliers de chaque site.

## 🛠️ Props

| Nom                   | Type                        | Défaut               | Obligatoire | Description                                                                           |
|-----------------------|-----------------------------|----------------------|-------------|---------------------------------------------------------------------------------------|
| `searchbarId`         | `string`                    | `'searchbar-header'` |             | valeur de l’attribut `id` de l’input de la [searchbar](./DsfrSearchBar.md). |
| `serviceTitle`        | `string`                    | `undefined`          |             | Titre du service affiché dans l'en-tête.                                              |
| `serviceDescription`  | `string`                    | `undefined`          |             | Description courte du service.                                                        |
| `homeTo`              | `string`                    | `'/'`                |             | Lien de la page d'accueil.                                                            |
| `logoText`            | `string` \| `string[]`      | `['République', 'Française']` |             | Texte ou texte alternatif du logo.                                                    |
| `modelValue`          | `string`                    | `''`                 |             | Valeur pour la barre de recherche.                                                    |
| `operatorImgAlt`      | `string`                    | `''`                 |             | Texte alternatif pour l'image de l'opérateur.                                         |
| `operatorImgSrc`      | `string`                    | `''`                 |             | Source de l'image de l'opérateur.                                                     |
| `operatorImgStyle`    | `StyleValue`                | `() => ({})`         |             | Style CSS pour l'image de l'opérateur.                                                |
| `placeholder`         | `string`                    | `'Rechercher...'`    |             | Placeholder pour la barre de recherche.                                               |
| `quickLinks`          | `DsfrHeaderMenuLinkProps[]` | `() => []`           |             | Liens rapides à afficher dans l'en-tête.                                              |
| `languageSelector`    | `DsfrLanguageSelectorProps` | `undefined`          |             | Liens rapides à afficher dans l'en-tête.                                              |
| `searchLabel`         | `string`                    | `'Recherche'`        |             | Label pour la barre de recherche.                                                     |
| `quickLinksAriaLabel` | `string`                    | `'Menu secondaire'`  |             | Label ARIA pour les liens rapides.                                                    |
| `showSearch`          | `boolean`                   | `false`              |             | Affiche ou non la barre de recherche.                                                 |
| `showBeta`            | `boolean`                   | `false`              |             | Affiche ou non l'indicateur BETA.                                                     |
| `showSearchLabel`     | *`string`*                  | `'Recherche'`        |             | Label du bouton pour afficher la recherche.                                           |
| `menuLabel`           | *`string`*                  | `'Menu'`             |             | Label du menu.                                                                        |
| `menuModalLabel`      | *`string`*                  | `'Menu modal'`       |             | Label du menu en mode modal.                                                          |
| `closeMenuModalLabel` | *`string`*                  | `'Fermer'`           |             | Label du bouton de fermeture du menu en mode modal.                                   |
| `homeLabel`           | *`string`*                  | `'Accueil'`          |             | Label de l'accueil composant le titre du lien présentant le service.                  |

## 📡Événements

| Nom               | Description                                      | Charge utile |
|-------------------|--------------------------------------------------| ---- |
| update:modelValue | Émis lors de la mise à jour de la barre de recherche. | Contenu (`string`) du champ de saisie pour la recherche |
| search            | Émis lorsqu’une recherche est effectuée.         | Contenu (`string`) du champ de saisie pour la recherche |
| languageSelect            | Émis lorsque l’utilisateur change la langue du site.         | Contenu (`string`) du champ de saisie pour la recherche |

## 🧩 Slots

| Nom                  | Description                                                    |
|----------------------|----------------------------------------------------------------|
| operator             | Slot pour le logo de l'opérateur.                        |
| before-quick-links   | Slot pour ajouter du contenu avant les liens rapides.          |
| after-quick-links    | Slot pour ajouter du contenu après les liens rapides.          |
| mainnav              | Slot pour le menu de navigation principal.               |
| default              | Slot par défaut pour le contenu supplémentaire dans l'en-tête. |

## 📝 Exemples

Code de la démo :

```vue
<script lang="ts" setup>
import type { DsfrHeaderProps } from '@gouvminint/vue-dsfr'
import type { DsfrLanguageSelectorElement } from '@gouvminint/vue-dsfr'

import { getCurrentInstance, ref, watch } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import { VIcon } from '@gouvminint/vue-dsfr'
import { DsfrHeader } from '@gouvminint/vue-dsfr'

const logoText = ['Ministère', 'de l’intérieur']
const serviceTitle = 'Nom du Site/Service'
const serviceDescription = 'baseline - précisions sur l‘organisation'
const placeholder = ''
const homeTo = '/'
const quickLinks: DsfrHeaderProps['quickLinks'] = [
  { label: 'Créer un espace', to: '/space/create', icon: 'ri-add-circle-line', iconRight: true },
  { label: 'Se connecter', to: '/login', class: 'fr-icon-user-fill' },
  { label: 'S’enregistrer', to: '/signup', icon: 'ri-account-circle-line', iconRight: true, iconAttrs: { animation: 'spin', speed: 'slow' } },
]
const languageSelector = ref({
  id: 'language-selector',
  languages: [
    { label: 'Français', codeIso: 'fr' },
    { label: 'English', codeIso: 'en' },
    { label: 'Deutsch', codeIso: 'de' },
  ],
  currentLanguage: 'fr',
})

const app = getCurrentInstance()
app?.appContext.app.use(
  createRouter({
    history: createWebHistory(),
    routes: [
      { path: '/', component: { template: '<div>Accueil</div>' } },
      { path: '/space/create', component: { template: '<div>Espace</div>' } },
      { path: '/login', component: { template: '<div>login</div>' } },
      { path: '/signup', component: { template: '<div>signup</div>' } },
    ],
  }),
).component('VIcon', VIcon)

const search = ref('')
watch(search, (newValue) => {
  console.log('search', newValue) // eslint-disable-line no-console
})

const selectLanguage = (language: DsfrLanguageSelectorElement) => {
  languageSelector.value.currentLanguage = language.codeIso
}
</script>

<template>
  <!-- Attention, il faut au moins vue 3.4 pour les props raccourcies -->
  <!-- cf. https://blog.vuejs.org/posts/vue-3-4#v-bind-same-name-shorthand -->
  <DsfrHeader
    :logo-text
    :service-title
    :service-description
    :placeholder
    :home-to
    :quick-links
    :language-selector
    @language-select="selectLanguage($event)"
  />
</template>
```

Exemple plus complet sur l’[application de demo](https://demo.vue-ds.fr/) (dont le code source est disponible [ici](https://github.com/dnum-mi/vue-dsfr/tree/main/demo-app)).

## ⚙️ Code source du composant

DsfrHeader.types.ts :

```ts
import type { DsfrLanguageSelectorProps } from '@gouvminint/vue-dsfr'
import type { VIcon } from '@gouvminint/vue-dsfr'
import type { HTMLAttributes, StyleValue } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

export type DsfrHeaderMenuLinkProps = {
  button?: boolean
  icon?: string | InstanceType<typeof VIcon>['$props']
  iconAttrs?: InstanceType<typeof VIcon>['$props'] & HTMLAttributes
  iconRight?: boolean
  label?: string
  target?: string
  onClick?: ($event: MouseEvent) => void
  to?: RouteLocationRaw
  /**
   * @deprecated Use the prop `to` instead
   */
  href?: string
  /**
   * @deprecated Use the prop `to` instead
   */
  path?: string
}

export type DsfrHeaderProps = {
  searchbarId?: string
  serviceTitle?: string
  serviceDescription?: string
  homeTo?: string
  logoText?: string | string[]
  modelValue?: string
  operatorImgAlt?: string
  operatorImgSrc?: string
  operatorImgStyle?: StyleValue
  placeholder?: string
  quickLinks?: (DsfrHeaderMenuLinkProps & HTMLAttributes)[]
  languageSelector?: DsfrLanguageSelectorProps
  searchLabel?: string
  quickLinksAriaLabel?: string
  showSearch?: boolean
  showSearchLabel?: string
  showBeta?: boolean
  menuLabel?: string
  menuModalLabel?: string
  closeMenuModalLabel?: string
  homeLabel?: string
}
```

injection-key.ts :

```ts
import type { InjectionKey } from 'vue'

type RegisterNavigationLink = () => () => void

export const registerNavigationLinkKey: InjectionKey<RegisterNavigationLink> = Symbol('header')
```
