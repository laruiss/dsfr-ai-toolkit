> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Lien de pied de page - `DsfrFooterLink`

## 🌟 Introduction

Le composant `DsfrFooterLink` de Vue.js permet de créer des liens personnalisés dans le pied de page. Ce composant versatile gère différents types de liens (boutons, liens internes, externes, e-mail) et peut être enrichi d'icônes.

🏅 La documentation sur le pied de page sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/pied-de-page)

La story sur le pied de page sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrfooter--docs)

## 📐 Structure

Le composant se compose d'une balise `<script>` avec TypeScript pour la logique et d'une balise `<template>` pour le rendu. La logique détermine le type de lien et la gestion des icônes. Le rendu HTML est dynamique en fonction des propriétés et des conditions d'affichage des icônes.

## 🛠️ Props

| nom         | type                                   | défaut   | obligatoire |
| ----------- | -------------------------------------- | -------- | ----------- |
| `icon`      | `string \| InstanceType\<typeof VIcon>['$props']`                 |      `undefined`          | |
| `iconAttrs` | `InstanceType<typeof VIcon>['$props'] & import('vue').HTMLAttributes`                           | `{}` |           |
| `onClick`   | `($event: MouseEvent) => void`                           | `undefined` |      |
| `target`    | `string`                             | `'_self'`|             |
| `label`     | `string`                             | `''`     |             |
| `href`      | `string`                             |  `undefined`    |             |
| `to`        | `import('vue-router').RouteLocationRaw`            |  `undefined`       |             |
| `path`      | `string`                             | `undefined`     |             |

## 📡Événements

| Nom                 | Description                                                                  |
|---------------------|------------------------------------------------------------------------------|
| `click` | Événement émis lors du clic sur le lien.               |

## 📝 Exemples

Ce composant est utilisé en interne dans DsfrFooter, il n’y a pas de raison de l’utiliser en dehors.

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
