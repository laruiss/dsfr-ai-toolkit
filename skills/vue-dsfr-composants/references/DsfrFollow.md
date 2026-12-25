> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Suivre (lettre d’information et réseaux sociaux) - `DsfrFollow`

## 🌟 Introduction

Le composant `DsfrFollow` est un conteneur pratique permettant d'afficher une section combinée pour une inscription à une newsletter et une liste de réseaux sociaux. Idéal pour renforcer l'engagement des utilisateurs sur votre site, ce composant combine flexibilité et respect des standards de la [Design System de l'État Français (DSFR)](https://www.systeme-de-design.gouv.fr/).

🏅 La documentation sur « Suivre » sur le [DSFR](https://www.systeme-de-design.gouv.fr/composants-et-modeles/composants/lettre-d-information-et-reseaux-sociaux)

La story sur « Suivre » sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrfollow--docs)

## 📐 Structure

Le composant affiche une grille responsive contenant :

- Une **section newsletter**, propulsée par le composant enfant `DsfrNewsLetter`.
- Une **section réseaux sociaux**, utilisant le composant `DsfrSocialNetworks`.
- Un **slot par défaut**, permettant d'insérer un contenu personnalisé.

## 🛠️Props

| Nom              | Type                                                      | Défaut       | Description                                                                 |
|-------------------|-----------------------------------------------------------|--------------|-----------------------------------------------------------------------------|
| `newsletterData` | `DsfrNewsLetterProps`                                      | `undefined`  | Données pour configurer la section newsletter.                             |
| `networks`       | `DsfrSocialNetwork[]`                                      | `[]`         | Liste des réseaux sociaux à afficher avec leurs détails (`type`, `name`, `href`). |
| `onlyCallout`    | `boolean` (hérité de `DsfrNewsLetterProps`)                | `false`      | Indique si seule une version "callout" de la newsletter doit être utilisée. |

### 🛠️Props de `DsfrNewsLetter`

Voici les principales options de configuration pour `newsletterData` :

| Nom             | Type                     | Défaut       | Description                                                                 |
|------------------|--------------------------|--------------|-----------------------------------------------------------------------------|
| `title`         | `string`                 | `undefined`  | Titre de la section newsletter.                                            |
| `description`   | `string`                 | `undefined`  | Texte descriptif au-dessus du champ email.                                 |
| `email`         | `string`                 | `undefined`  | Adresse email pré-remplie (si applicable).                                 |
| `error`         | `string`                 | `undefined`  | Message d'erreur à afficher en cas de problème.                            |
| `placeholder`   | `string`                 | `undefined`  | Placeholder du champ email.                                                |
| `buttonText`    | `string`                 | `undefined`  | Texte du bouton d'action.                                                  |
| `buttonAction`  | `($event: MouseEvent) => void` | `undefined`  | Fonction déclenchée au clic du bouton.                                     |

### 🛠️Props de `DsfrSocialNetworks`

Les réseaux sociaux (`networks`) sont des objets de type :

| Nom   | Type                   | Description                                                               |
|-------|------------------------|---------------------------------------------------------------------------|
| `type` | `'facebook' \| 'twitter-x' \| 'instagram' \| 'linkedin' \| 'youtube'` | Type de réseau social (icône associée). |
| `name` | `string`              | Nom à afficher pour le réseau social.                                     |
| `href` | `string`              | URL vers le profil ou la page sociale.                                    |

## 📡Événements

Aucun événement spécifique n'est émis par ce composant. Les événements doivent être gérés via les props des sous-composants `DsfrNewsLetter` et `DsfrSocialNetworks`.

## 🧩 Slots

| Nom     | Contenu                                                                                      |
|---------|----------------------------------------------------------------------------------------------|
| `default` | Permet d'insérer du contenu personnalisé dans le conteneur global du composant.             |

## 📝 Exemples

### Exemple de base

```vue
<DsfrFollow
  :newsletterData="{
    title: 'Abonnez-vous à notre newsletter !',
    description: 'Restez informé(e) de nos actualités et nouveautés.',
    buttonText: 'S\'inscrire',
    placeholder: 'Votre email'
  }"
  :networks="[
    { type: 'facebook', name: 'Facebook', href: 'https://facebook.com' },
    { type: 'twitter-x', name: 'Twitter', href: 'https://twitter.com' },
    { type: 'linkedin', name: 'LinkedIn', href: 'https://linkedin.com' }
  ]"
/>
```

### Exemple complet

Code de la démo :

```vue
<script lang="ts" setup>
import type { DsfrSocialNetwork as DsfrSocialNetworkType } from '@gouvminint/vue-dsfr'

import { DsfrFollow } from '@gouvminint/vue-dsfr'

const networks: DsfrSocialNetworkType[] = [

  {
    name: 'Facebook',
    type: 'facebook',
    href: 'https://www.facebook.com',
  },
  {
    name: 'X (anciennement Twitter)',
    type: 'twitter-x',
    href: 'https://www.x.com',
  },
  {
    name: 'Linkedin',
    type: 'linkedin',
    href: 'https://www.linkedin.com',
  },
  {
    name: 'Instagram',
    type: 'instagram',
    href: 'https://www.instagram.com',
  },
  {
    name: 'Youtube',
    type: 'youtube',
    href: 'https://www.youtube.com',
  },
  {
    name: 'Bluesky',
    type: 'bluesky',
    href: 'https://bsky.app/',
  },
]
const newsletterData = {
  title: 'Titre de la lettre d’informations',
  description: 'Description de la lettre d’informations',
  email: '',
  labelEmail: 'Label du champ adresse électronique',
  placeholder: 'james.bond@mi6.gov.uk',
  hintText: 'Mise en garde concernant l’abonnement à la lettre d’information',
  buttonText: 'S’abonner',
  buttonTitle:
      'Titre du bouton (valeur de l’attribut `title` de la balise `button`)',
  buttonAction: () => undefined,
  onlyCallout: false,
}
</script>

<template>
  <DsfrFollow
    :networks="networks"
    :newsletter-data="newsletterData"
  />
</template>
```

## ⚙️ Code source du composant

DsfrFollow.types.ts :

```ts
export enum DsfrSocialNetworkIcon {
  bluesky,
  dailymotion,
  facebook,
  github,
  instagram,
  linkedin,
  mastodon,
  snapchat,
  telegram,
  threads,
  tiktok,
  twitch,
  'twitter-x',
  vimeo,
  youtube,
}

export type DsfrSocialNetworkName = keyof typeof DsfrSocialNetworkIcon
export type DsfrSocialNetwork = {
  type: DsfrSocialNetworkName
  name: string
  href: string
}

export type DsfrSocialNetworksProps = {
  networks?: DsfrSocialNetwork[]
  titleTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export type DsfrNewsLetterProps = {
  /**
   * Identifiant du champ, dont sont dérivés ceux du bouton, de l’indice et du message d’erreur
   */
  id?: string
  title?: string
  description?: string
  email?: string
  error?: string
  labelEmail?: string
  placeholder?: string
  hintText?: string
  inputTitle?: string
  buttonText?: string
  buttonTitle?: string
  buttonAction?: ($event: MouseEvent) => void
  onSubmit?: (email: string | undefined) => void
  onlyCallout?: boolean
}

export type DsfrFollowProps = {
  newsletterData?: DsfrNewsLetterProps
  networks?: DsfrSocialNetwork[]
}
```
