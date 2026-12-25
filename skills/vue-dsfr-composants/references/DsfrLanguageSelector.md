> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Sélecteur de langue - Translate - `DsfrLanguageSelector`

## 🌟 Introduction

Le sélecteur de langue permet à l’utilisateur de choisir la langue dans laquelle est affichée le contenu du site, si celui-ci est disponible en plusieurs langues.

Il prend la forme d’un bouton déclenchant l’ouverture d’une liste déroulante, présent dans l’en-tête dans le groupe des accès rapides.

**Important**

Ce composant est utilisé en interne dans [DsfrHeader](./DsfrHeader.md) (avec la prop **`languageSelector`**) et ne devrait pas être utilisé directement.

🏅 La documentation sur le **sélecteur de langue** sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/selecteur-de-langue)

La story sur le **sélecteur de langue** sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrlanguageselector--docs)

## 📐 Structure

- `<DsfrLanguageSelector>` : Le composant principal.
  - Contient un bouton qui ouvre ou ferme un menu déroulant de langues.
  - Affiche une liste des langues disponibles, permettant à l'utilisateur de sélectionner la langue désirée.

## 🛠️ Props

| Propriété         | Type                          | Description                                                                                                  | Valeur par défaut         |
|-------------------|-------------------------------|--------------------------------------------------------------------------------------------------------------|---------------------------|
| `id`              | `string`                      | Identifiant unique pour les éléments de contrôle d'accessibilité.                                            | `useRandomId('language-selector')` |
| `languages`       | [`DsfrLanguageSelectorElement[]`](https://vue-ds.fr/types#dsfrlanguageselector) | Liste des langues disponibles. Chaque langue est représentée par un objet contenant un `codeIso` et un `label`. | `[]`                      |
| `currentLanguage` | `string`                      | Code ISO de la langue actuellement sélectionnée.                                                             | `'fr'`                    |
| `title`           | `string`                      | Attribut `title`                                                                                             | `'Sélectionner une langue'`                    |

## 📡Événements

- `select` : Événement émis lorsqu'une langue est sélectionnée. Passe l'objet `DsfrLanguageSelectorElement` de la langue sélectionnée en tant que payload.

## 🧩 Slots

- `default` : Ce slot permet d'insérer du contenu personnalisé dans le bouton qui affiche la langue sélectionnée.

## 📝 Exemples

Code de la démo :

```vue
<script lang="ts" setup>
import type { DsfrLanguageSelectorElement } from '@gouvminint/vue-dsfr'

import { ref } from 'vue'

import { DsfrLanguageSelector } from '@gouvminint/vue-dsfr'

const languages = [
  { label: 'Français', codeIso: 'fr' },
  { label: 'English', codeIso: 'en' },
  { label: 'Deutsch', codeIso: 'de' },
]
const currentLanguage = ref('fr')

const selectLanguage = (language: DsfrLanguageSelectorElement) => {
  currentLanguage.value = language.codeIso
}
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrLanguageSelector
      id="language-selector"
      :languages
      :current-language
      @select="selectLanguage($event)"
    />
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrLanguageSelector.types.ts :

```ts
export type DsfrLanguageSelectorElement = {
  codeIso: string
  label: string
}

export type DsfrLanguageSelectorProps = {
  id?: string
  languages: DsfrLanguageSelectorElement[]
  currentLanguage?: string
  title?: string
  wrapperTag?: 'div' | 'nav'
}
```
