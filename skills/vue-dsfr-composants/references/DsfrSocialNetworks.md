> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Réseaux Sociaux - `DsfrSocialNetworks`

## 🌟 Introduction

Le sous composant `DsfrSocialNetworks` est conçu pour afficher une liste de boutons vers des réseaux sociaux. Pour avoir un style conforme au [Design System de l'État Français (DSFR)](https://www.systeme-de-design.gouv.fr/) il doit être impérativement être appelé par le composant `DsfrFollow`. Il permet d'encourager les utilisateurs à suivre votre organisation sur les plateformes sociales.

🏅 La documentation sur Réseaux Sociaux sur le [DSFR](https://www.systeme-de-design.gouv.fr/composants-et-modeles/composants/lettre-d-information-et-reseaux-sociaux)

La story sur Réseaux Sociaux sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrsocialnetworks--docs)

## 📐 Structure

Le composant affiche :

- un titre (dont la balise peut être configurée avec la prop `titleTag`) ;
- une liste de boutons pour chaque réseau social fourni dans les props.

Chaque bouton :

- utilise une classe CSS correspondant au type de réseau (par exemple, `fr-btn--facebook`) ;
- affiche le nom du réseau ;
- redirige vers l'URL spécifiée en ouvrant un nouvel onglet.

## 🛠️Props

| Nom         | Type                                   | Défaut     | Description                                                                 |
|-------------|----------------------------------------|------------|-----------------------------------------------------------------------------|
| `networks`  | `DsfrSocialNetwork[]`                 | `[]`       | Liste des réseaux sociaux à afficher, avec leurs détails (`type`, `name`, `href`). |
| `titleTag`  | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | `'h3'`    | Tag HTML utilisé pour le titre du composant.                                |

### Format de `DsfrSocialNetwork`

Chaque réseau est un objet de type :

| Nom   | Type                   | Description                                                                 |
|-------|------------------------|-----------------------------------------------------------------------------|
| `type` | `'facebook' \| 'twitter-x' \| 'instagram' \| 'linkedin' \| 'youtube'` | Type de réseau social (icône et style associés).                          |
| `name` | `string`              | Nom affiché pour le réseau social.                                          |
| `href` | `string`              | URL vers le profil ou la page sociale.                                      |

## 📡Événements

Aucun événement spécifique n'est émis par ce composant.

## 🧩 Slots

Aucun slot disponible pour ce composant.

## 📝 Exemples

### Exemple de base

```vue
<DsfrSocialNetworks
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
import type { DsfrSocialNetwork } from '@gouvminint/vue-dsfr'

import { DsfrSocialNetworks } from '@gouvminint/vue-dsfr'

const titleTag = 'h2'

const networks: DsfrSocialNetwork[] = [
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
    name: 'Youtube',
    type: 'youtube',
    href: 'https://www.youtube.com',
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
    name: 'Bluesky',
    type: 'bluesky',
    href: 'https://bsky.app/',
  },
]
</script>

<template>
  <DsfrFollow>
    <!-- ajout d'une div de class `fr-follow` (incluse dans DsfrFollow) pour un affichage correct des icones pour cette démo
    C'est lié au css des icônes de réseau pour `follow` qui ne sont pas dans `share` du DSFR -->
    <div class="fr-follow">
      <!-- Important, car ce div est dans un div.fr-grid-row -->
      <div class="fr-col-12">
        <DsfrSocialNetworks
          :is="titleTag"
          :networks="networks"
        />
      </div>
    </div>
  </DsfrFollow>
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
