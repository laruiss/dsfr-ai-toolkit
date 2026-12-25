> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Composant `DsfrNewsLetter`

## 🌟 Introduction

Le composant `DsfrNewsLetter` est conçu pour afficher un formulaire d'inscription à une lettre d'information (newsletter). Pour avoir un style conforme au [Design System de l'État Français (DSFR)](https://www.systeme-de-design.gouv.fr/) il doit être impérativement être appelé par le composant `DsfrFollow`. Flexible et accessible, il s'adapte à différents cas d'usage grâce à ses props personnalisables.

🏅 La documentation sur la lettre d’information sur le [DSFR](https://www.systeme-de-design.gouv.fr/composants-et-modeles/composants/lettre-d-information-et-reseaux-sociaux)

La story sur la lettre d’information sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrnewsletter--docs)

## 📐 Structure

Le composant offre deux modes :

- **Mode callout** : un simple bouton pour l'inscription à la newsletter.
- **Mode formulaire** : un formulaire complet avec champ email, bouton de soumission, et gestion des erreurs.

---

## 🛠️ Props

| Nom            | Type                              | Défaut                                                                                      | Description                                                                 |
|-----------------|-----------------------------------|--------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------|
| `id`           | `string`                          | identifiant généré                                                                          | Identifiant du champ, dont sont dérivés ceux du bouton, de l’indice et du message d’erreur. |
| `title`        | `string`                          | `'Abonnez-vous à notre lettre d’information'`                                              | Titre affiché en haut de la section newsletter.                            |
| `description`  | `string`                          | `''`                                                                                       | Texte descriptif affiché sous le titre.                                     |
| `email`        | `string`                          | `''`                                                                                       | Valeur initiale du champ email.                                             |
| `error`        | `string`                          | `''`                                                                                       | Message d'erreur à afficher si la saisie est invalide.                      |
| `labelEmail`   | `string`                          | `'Votre adresse électronique (ex. : prenom.nom@example.com)'`                              | Label du champ email.                                                       |
| `placeholder`  | `string`                          | `'prenom.nom@example.com'`                                                                 | Texte de placeholder pour le champ email.                                   |
| `hintText`     | `string`                          | `''`                                                                                       | Texte d'aide affiché sous le champ email.                                   |
| `inputTitle`   | `string`                          | `'Adresse courriel'`                                                                       | Titre de l'input email (pour l'attribut `title` de l'élément HTML).         |
| `buttonText`   | `string`                          | `'S’abonner'`                                                                              | Texte du bouton de soumission.                                              |
| `buttonTitle`  | `string`                          | `'S’abonner à notre lettre d’information'`                                                | Titre du bouton (pour l'attribut `title` de l'élément HTML).                |
| `buttonAction` | `($event: MouseEvent) => void`    | `() => undefined`                                                                          | Action personnalisée exécutée au clic du bouton en mode callout.            |
| `onlyCallout`  | `boolean`                         | `false`                                                                                    | Active le mode "callout" avec un simple bouton au lieu du formulaire complet. |

## 📡Événements

| Nom               | Payload    | Description                                                                     |
|--------------------|------------|---------------------------------------------------------------------------------|
| `update:email`    | `string`   | Émis lorsque l'utilisateur modifie le champ email.                              |

## 🧩 Slots

Aucun slot disponible pour ce composant.

## 📝 Exemples

### Exemple de base

```vue
<DsfrNewsLetter
        email="prenom.nom@example.com"
        title="Abonnez-vous à notre lettre d’information"
        label-email="Votre adresse électronique (ex. : prenom.nom@example.com)"
        input-title="Adresse courriel"
        placeholder="prenom.nom@example.com"
        button-text="S’abonner"
        button-title="S‘abonner à notre lettre d’information"
/>
```

### Exemple complet

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrFollow } from '@gouvminint/vue-dsfr'
import { DsfrNewsLetter } from '@gouvminint/vue-dsfr'

const title = 'Titre de la lettre d’information'
const description = 'Description de la lettre d’information'
const email = ref<string>('email.super@chouette.fr')
const labelEmail = 'Votre adresse électronique'
const inputTitle = 'Adresse électronique'
const placeholder = 'james.bond@mi6.gov.uk'
const hintText = 'En renseignant votre adresse électronique, vous acceptez de recevoir nos actualités par courriel. Vous pouvez vous désinscrire à tout moment à l’aide des liens de désinscription ou en nous contactant.'
const buttonText = 'S’abonner'
const buttonTitle = 'Titre du bouton (attribut `title`) de la balise `button`'
</script>

<template>
  <DsfrFollow>
    <!-- Important, car ce div est dans un div.fr-grid-row -->
    <div class="fr-col-12">
      <DsfrNewsLetter
        v-model:email="email"
        :title="title"
        :description="description"
        :label-email="labelEmail"
        :input-title="inputTitle"
        :placeholder="placeholder"
        :hint-text="hintText"
        :button-text="buttonText"
        :button-title="buttonTitle"
      />
    </div>
  </DsfrFollow>
</template>
```

## ⚙️Code source du composant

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
