> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Pied de page - `DsfrFooter`

## 🌟 Introduction

Le `DsfrFooter` est un composant Vue.js pour créer un pied de page personnalisé sur un site web. Il permet d'intégrer des logos, des liens vers des partenaires, des liens légaux, et d'autres éléments essentiels dans un pied de page.

Le pied de page est présent sur l’ensemble des pages du site. Il est situé en fin de page. Le trait bleu marque la séparation entre le corps de la page et le pied de page.

🏅 La documentation sur le pied de page sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/pied-de-page)

La story sur le pied de page sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrfooter--docs)

## 📐 Structure

Ce composant se structure en plusieurs parties, incluant :

1. **Le Haut du Pied de Page**: Peut être personnalisé avec des slots pour les listes de liens.
2. **Le Corps du Pied de Page**: Contient la marque, des descriptions et des liens vers l'écosystème.
3. **Les Partenaires**: Gérés par le composant `DsfrFooterPartners`.
4. **Le Bas du Pied de Page**: Inclut les liens obligatoires et la licence.

## 🛠️ Props

| nom                    | type                                                                                 | défaut                                                           | obligatoire |
|------------------------|--------------------------------------------------------------------------------------|------------------------------------------------------------------|-------------|
| `a11yCompliance`       | *`string`*                                                                           | `'non conforme'`                                                 |             |
| `a11yComplianceLink`   | *`import('vue-router').RouteLocationRaw`*                                            | `/a11y`                                                          |             |
| `legalLink`            | *`string`*                                                                           | `/mentions-legales`                                              |             |
| `homeLink`             | *`import('vue-router').RouteLocationRaw`*                                            | `/`                                                              |             |
| `homeTitle`            | *`string`*                                                                           | `Retour à l’accueil`                                             |             |
| `partners`             | *`DsfrFooterPartnersProps`*                                                          | `undefined`                                                      |             |
| `personalDataLink`     | *`string`*                                                                           | `/donnees-personnelles`                                          |             |
| `cookiesLink`          | *`string`*                                                                           | `/cookies`                                                       |             |
| `logoText`             | *`string` \| `string[]`*                                                             | `() => ['République', 'Française']`                              |             |
| `descText`             | *`string`*                                                                           | `undefined`                                                      |             |
| `beforeMandatoryLinks` | *`DsfrFooterLinkProps[]`*                                                            | `() => []`                                                       |             |
| `afterMandatoryLinks`  | *`DsfrFooterLinkProps[]`*                                                            | `() => []`                                                       |             |
| `mandatoryLinks`       | *`{label: string, to: import('vue-router').RouteLocationRaw \| undefined}[]`*        | Dynamique (voir script)                                          |             |
| `ecosystemLinks`       | *`{label: string, href: string}[]`*                                                  | Dynamique (voir script)                                          |             |
| `operatorLinkText`     | *`string`*                                                                           | `'Revenir à l’accueil'`                                          |             |
| `operatorTo`           | *`import('vue-router').RouteLocationRaw` \| `undefined`*                             | `/`                                                              |             |
| `operatorImgStyle`     | *`import('vue').StyleValue`*                                                         | `undefined`                                                      |             |
| `operatorImgSrc`       | *`string`*                                                                           | `undefined`                                                      |             |
| `operatorImgAlt`       | *`string`*                                                                           | `''`                                                             |             |
| `licenceTo`            | *`string`*                                                                           | `'https://github.com/etalab/licence-ouverte/blob/master/LO.md'`  |             |
| `licenceLinkProps`     | *`{ href: string }` \| `{ to: import('vue-router').RouteLocationRaw \| undefined }`* | `undefined`                                                      |             |
| `licenceText`          | *`string`*                                                                           | `'Sauf mention contraire, tous les textes de ce site sont sous'` |             |
| `licenceName`          | *`string`*                                                                           | `'licence etalab-2.0'`                                           |             |

**Des boutons après la liste de liens**

Vous pouvez donc insérer un bouton après la liste de liens obligatoires (ou avant dans `beforeMandatoryLink`) en ajoutant un élément avec un contenu similaire à celui-ci :

```ts
const afterMandatoryLinks = [
  // (...)
  {
    label: 'Paramètres d’affichage',
    button: true,
    class: 'fr-icon-theme-fill fr-link--icon-left fr-px-2v',
    to: '/settings',
    onclick: () => console.log('Settings'),
  },
  // (...)
]
```

C’est le cas dans [l’exemple](#exemple).

## 📡 Événements

Aucun événement spécifique pour ce composant.

## 🧩 Slots

1. `footer-link-lists` : Permet de personnaliser les listes de liens dans la partie supérieure du pied de page.
2. `description` : Pour personnaliser la description dans le corps du pied de page.
3. `footer-partners` : Pour personnaliser les liens vers les partenaires, par défaut est généré grâce à la prop `partners`.

## 📝 Exemple

Code de la démo :

```vue
<script lang="ts" setup>
import { getCurrentInstance } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import { VIcon } from '@gouvminint/vue-dsfr'
import { DsfrFooter } from '@gouvminint/vue-dsfr'

import { useScheme } from '@gouvminint/vue-dsfr'

const { setScheme, theme } = useScheme()

const changeTheme = () => {
  setScheme(theme.value === 'light' ? 'dark' : 'light')
}

const beforeMandatoryLinks = [{ label: 'Before', to: '/before' }]
const afterMandatoryLinks = [
  { label: 'After', to: '/after' },
  {
    label: 'Paramètres d’affichage',
    button: true,
    class: 'fr-icon-theme-fill fr-link--icon-left fr-px-2v',
    to: '/settings',
    onclick: changeTheme,
  },
]
const a11yCompliance = 'partiellement conforme'
const logoText = ['République', 'des châtons']
const legalLink = '/mentions-legales'
const personalDataLink = '/donnees-personnelles'
const cookiesLink = '/cookies'
const a11yComplianceLink = '/a11y-conformite'
const descText = 'Description'
const homeLink = '/'
const licenceText = undefined
const licenceTo = undefined
const licenceName = undefined
const licenceLinkProps = undefined
const ecosystemLinks = [
  {
    label: 'legifrance.gouv.fr',
    href: 'https://legifrance.gouv.fr',
    title: 'Légifrance, nouvelle fenêtre',
  },
  {
    label: 'info.gouv.fr',
    href: 'https://info.gouv.fr',
    title: 'Informations gouvernementales, nouvelle fenêtre',
  },
  {
    label: 'service-public.gouv.fr',
    href: 'https://service-public.gouv.fr',
    title: 'Informations et démarches administratives, nouvelle fenêtre',
  },
  {
    label: 'data.gouv.fr',
    href: 'https://data.gouv.fr',
    title: 'Plateforme des données publiques, nouvelle fenêtre',
  },
]

const app = getCurrentInstance()
app?.appContext.app.use(
  createRouter({
    history: createWebHistory(),
    routes: [
      { path: '/', component: { template: '<div>Accueil</div>' } },
      { path: '/a11y-conformite', component: { template: '<div>Conformité RGAA</div>' } },
      { path: '/mentions-legales', component: { template: '<div>Mentions légales</div>' } },
      { path: '/donnees-personnelles', component: { template: '<div>Données personnelles</div>' } },
      { path: '/cookies', component: { template: '<div>cookies</div>' } },
      { path: '/after', component: { template: '<div>after</div>' } },
      { path: '/before', component: { template: '<div>before</div>' } },
      { path: '/_frame', component: { template: '<div>frame</div>' } },
    ],
  }),
).component('VIcon', VIcon)

const partners = {
  titleTag: 'h5',
  title: 'Partenaires',
  mainPartner: {
    name: 'Partenaire 1',
    href: '/partenaire-1',
    logo: 'https://placekittens.com/100/100',
  },
}
</script>

<template>
  <DsfrFooter
    :before-mandatory-links
    :after-mandatory-links
    :a11y-compliance
    :logo-text
    :legal-link
    :personal-data-link
    :cookies-link
    :a11y-compliance-link
    :desc-text
    :home-link
    :licence-text
    :licence-to
    :licence-name
    :licence-link-props
    :ecosystem-links
    :partners
  />
</template>
```

## ⚙️ Code source du composant

DsfrFooter.types.ts :

```ts
import type { VIcon } from '@gouvminint/vue-dsfr'
import type { HTMLAttributes, StyleValue } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

export type DsfrFooterPartner = {
  href: string
  logo: string
  name: string
  alt?: string
}

export type DsfrFooterPartnersProps = {
  mainPartner?: DsfrFooterPartner
  subPartners?: DsfrFooterPartner[]
  title?: string
}

export type DsfrFooterLinkProps = {
  button?: boolean
  icon?: string | InstanceType<typeof VIcon>['$props']
  iconAttrs?: InstanceType<typeof VIcon>['$props'] & HTMLAttributes
  iconRight?: boolean
  label?: string
  target?: string
  onClick?: ($event: MouseEvent) => void
  to?: RouteLocationRaw
  href?: string
  title?: string
}

export type DsfrFooterLinkListProps = {
  categoryName: string
  links: DsfrFooterLinkProps[]
  titleTag?: string
}

export type DsfrFooterProps = {
  a11yCompliance?: string
  a11yComplianceLink?: RouteLocationRaw
  legalLink?: string
  homeLink?: RouteLocationRaw
  homeTitle?: string
  partners?: DsfrFooterPartnersProps
  personalDataLink?: string
  cookiesLink?: string
  logoText?: string | string[]
  descText?: string
  beforeMandatoryLinks?: DsfrFooterLinkProps[]
  afterMandatoryLinks?: DsfrFooterLinkProps[]
  mandatoryLinks?: { label: string, to: RouteLocationRaw | undefined, title?: string }[]
  ecosystemLinks?: { label: string, href: string, title: string, [key: string]: string }[]
  operatorLinkText?: string
  operatorTo?: RouteLocationRaw | undefined
  operatorImgStyle?: StyleValue
  operatorImgSrc?: string
  operatorImgAlt?: string
  licenceTo?: string
  licenceLinkProps?: ({ href: string } | { to: RouteLocationRaw | undefined }) & Record<string, string>
  licenceText?: string
  licenceName?: string
}
```
