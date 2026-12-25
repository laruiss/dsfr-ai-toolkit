> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Modale - `DsfrModal`

## 🌟 Introduction

La modale permet de concentrer l’attention de l’utilisateur exclusivement sur une tâche ou un élément d’information, sans perdre le contexte de la page en cours. Ce composant nécessite une action de l’utilisateur afin d'être ouvert ou fermé.

Le composant `DsfrModal` est une fenêtre modale configurable, offrant des fonctionnalités avancées telles que le piégeage de focus, l'écoute des touches d'échappement pour la fermeture, et la gestion des boutons d'action. Ce composant est conçu pour afficher des dialogues et des alertes de manière accessible et ergonomique.

Le composant n'intègre pas de `Teleport` par défaut. Vous pouvez envelopper `DsfrModal` dans un `Teleport` côté application (par exemple vers `body`) selon vos contraintes de structure, de stacking context ou d'intégration. Ce choix est volontaire pour laisser un maximum de latitude au développeur.

🏅 La documentation sur la modale sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/modale/)

La story sur la modale sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrmodal--docs)

## 📐 Structure

La modale par défaut permet de mettre en évidence une information qui ne nécessite pas d’action de l’utilisateur. Elle s’affiche à la suite du clic sur un bouton.

Elle se compose des éléments suivants :

- Le bouton Fermer
- Le titre **obligatoire** (prop **`title`**), avec icône, *optionnelle*.
- La zone de contenu (**slot par défaut**), **obligatoire**.
- La zode de **pied de modale** qui peut être rempli en utilisant le slot nommé **`"footer"`** et/ou avec des boutons (prop **`actions`** qui contient un tableau d’objets de type [`DsfrButtonProps`](https://vue-ds.fr/types#dsfrbutton-et-dsfrbuttongroup))

## 🛠️ Props

| Propriété            | Type                           | Description                                                                                                    | Valeur par défaut                                              | Obligatoire  |
|----------------------|--------------------------------|----------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------|--------------|
| `title`              | `string`                       | Titre de la modale.                                                                                            |                                                                | ✅            |
| `titleTag`           | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | Balise HTML du titre de la modale.                                                             | `'h1'`                                                         |              |
| `modalId`            | `string`                       | Identifiant unique pour la modale.                                                                             | `useRandomId('modal', 'dialog')`                               |              |
| `opened`             | `boolean`                      | Indique si la modale est ouverte.                                                                              | `false`                                                        |              |
| `actions`            | `DsfrButtonProps[]`            | Liste des boutons d'action pour le pied de page de la modale.                                                  | `[]`                                                           |              |
| `isAlert`            | `boolean`                      | Spécifie si la modale est une alerte (si `true`: rôle `"alertdialog"` en cas d'actions ou rôle `"alert"` si la modale n'est qu'informative) ou non (si `false`: pas besoin de rôle car la balise est `"<dialog>"`). | `false`                                                        |              |
| `origin`             | `{ focus: () => void }`        | Référence à l'élément d'origine pour redonner le focus après fermeture.                                        | `{ focus() {} }`                                               |              |
| `icon`               | `string`                       | Nom de l'icône à afficher dans le titre de la modale.                                                          | `undefined`                                                    |              |
| `size`               | `'sm' \| 'md' \| 'lg' \| 'xl'` | Taille de la modale.                                                                                           | `'md'`                                                         |              |
| `closeButtonLabel`   | `string`                       | Label du bouton de fermeture˘.                                                                                 | `'Fermer'`                                                     |              |
| `closeButtonTitle`   | `string`                       | Titre pour le bouton de fermeture (pour l'accessibilité).                                                      | `'Fermer la fenêtre modale'`                                   |              |
| `disableOutsideInteraction` | `boolean`              | Désactive la fermeture de la modale au clic en dehors de son contenu (overlay).                               | `false`                                                        |              |

Lorsque `disableOutsideInteraction` vaut `true`, la modale ne se ferme pas lors d'un clic à l'extérieur de `.fr-modal__body`. La fermeture reste possible via le bouton de fermeture, les actions de votre interface, ou `Escape` (sauf comportement spécifique applicatif).

**♿ Accessibilité — niveau de titre de la modale**

La [documentation DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/modale/accessibilite-de-la-modale) indique que la modale doit avoir un titre de niveau `h1` à `h6` (jamais une balise `<p>`, qui n'a pas de valeur de titre pour les technologies d'assistance).

Le niveau par défaut est `h1` : la modale étant considérée comme hors du flux normal de la page (elle capte l'intégralité de l'attention), ce choix garantit une accessibilité correcte même si vous ne personnalisez pas `titleTag`.

Si vous préférez considérer la modale comme faisant partie du flux du document, adaptez `titleTag` au niveau de titre cohérent avec la hiérarchie de votre page (par exemple `h2` si la modale est ouverte depuis une section de niveau `h1`).

## 📡Événements

- `close` : Événement émis lorsque la modale est fermée.

## 🧩 Slots

- `default` : Slot pour le contenu principal de la modale.
- `footer` : Slot pour le pied de page de la modale, contenant les boutons d'action supplémentaires.

## 📝 Exemples

### Modale simple

Code de la démo :

```vue
<script setup lang="ts">
import { ref } from 'vue'

import { DsfrModal } from '@gouvminint/vue-dsfr'

import { DsfrButton } from '@gouvminint/vue-dsfr'

const opened = ref(false)
const title = 'Titre de la modale'
const isAlert = ref(false)
const icon = ref('ri-checkbox-circle-line')
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrButton @click="opened = true">
      Ouvrir la modale
    </DsfrButton>
    <DsfrModal
      :opened
      :title
      :icon
      :is-alert
      @close="opened = false"
    >
      <template #default>
        <p>Contenu de la modale (slot par défaut)</p>
      </template>
    </DsfrModal>
  </div>
</template>
```

**N.B.**

la modale apparaît ici **en bas de l’écran** parce que l’iframe qui les contient est contenu dans une **largeur** correspondant à un **appareil mobile**. Sur un écran plus large, la modale apparaît au milieu de l’écran.

### Modale avec actions

Code de la démo :

```vue
<script setup lang="ts">
import type { DsfrButtonProps } from '@gouvminint/vue-dsfr'

import { ref } from 'vue'

import { DsfrModal } from '@gouvminint/vue-dsfr'

import { DsfrButton } from '@gouvminint/vue-dsfr'

const opened = ref(false)
const title = 'Titre de la modale'
const isAlert = ref(false)
const icon = ref('ri-checkbox-circle-line')
const validated = ref<boolean>()

const actions: DsfrButtonProps[] = [
  {
    label: 'Valider',
    onClick () {
      validated.value = true
      opened.value = false
    },
  },
  {
    label: 'Non, merci',
    secondary: true,
    onClick () {
      validated.value = false
      opened.value = false
    },
  },
  {
    label: 'Annuler',
    tertiary: true,
    onClick () {
      opened.value = false
    },
  },
]
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrButton @click="opened = true">
      Ouvrir la modale
    </DsfrButton>

    <p
      v-if="validated !== undefined"
      class="fr-my-2v"
    >
      Veut des patates : {{ validated ? 'Oui' : 'Non' }}
    </p>
    <DsfrModal
      :opened
      :title
      :icon
      :is-alert
      :actions
      @close="opened = false"
    >
      <template #default>
        <p>Êtes-vous sur de vouloir des patates ?</p>
        <p><em>Ajout de Lorem Ipsum pour le comportement du scroll et affichage de la classe fr-scroll-divider</em></p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad atque debitis laudantium expedita, inventore corporis ut magnam explicabo eum eveniet rerum repellendus fugiat porro, itaque illum voluptas labore soluta provident?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad atque debitis laudantium expedita, inventore corporis ut magnam explicabo eum eveniet rerum repellendus fugiat porro, itaque illum voluptas labore soluta provident?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad atque debitis laudantium expedita, inventore corporis ut magnam explicabo eum eveniet rerum repellendus fugiat porro, itaque illum voluptas labore soluta provident?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad atque debitis laudantium expedita, inventore corporis ut magnam explicabo eum eveniet rerum repellendus fugiat porro, itaque illum voluptas labore soluta provident?</p>
      </template>
    </DsfrModal>
  </div>
</template>
```

### Modale avec interaction exterieure désactivée

Code de la démo :

```vue
<script setup lang="ts">
import { ref } from 'vue'

import { DsfrModal } from '@gouvminint/vue-dsfr'

import { DsfrButton } from '@gouvminint/vue-dsfr'

const opened = ref(false)
const title = 'Modale avec interaction extérieure désactivée'
const icon = ref('ri-checkbox-circle-line')
const disableOutsideInteraction = ref(true)
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrButton @click="opened = true">
      Ouvrir la modale
    </DsfrButton>

    <DsfrModal
      :opened
      :title
      :icon
      :disable-outside-interaction
      @close="opened = false"
    >
      <template #default>
        <p>Modale sans fermeture au clic sur l'arrière-plan</p>
      </template>
    </DsfrModal>
  </div>
</template>
```

### Modale pour changer le thème

Code de la démo :

```vue
<script setup lang="ts">
import type { Preferences, UseSchemeResult } from '@gouvminint/vue-dsfr'

import darkThemeSvg from '@gouvfr/dsfr/dist/artwork/pictograms/environment/moon.svg'
import lightThemeSvg from '@gouvfr/dsfr/dist/artwork/pictograms/environment/sun.svg'
import systemThemeSvg from '@gouvfr/dsfr/dist/artwork/pictograms/system/system.svg'
import { onMounted, reactive, ref, watchEffect } from 'vue'

import { DsfrModal } from '@gouvminint/vue-dsfr'

import { DsfrButton } from '@gouvminint/vue-dsfr'
import { DsfrRadioButtonSet } from '@gouvminint/vue-dsfr'
import { useScheme } from '@gouvminint/vue-dsfr'

const isThemeModalOpen = ref(false)

const preferences: Preferences = reactive({
  theme: 'light',
  scheme: 'light',
})

onMounted(() => {
  const { theme, scheme, setScheme } = useScheme() as UseSchemeResult
  preferences.scheme = scheme.value

  watchEffect(() => { preferences.theme = theme.value })

  watchEffect(() => setScheme(preferences.scheme))
})

const options = [
  {
    label: 'Thème clair',
    value: 'light',
    svgPath: lightThemeSvg,
  },
  {
    label: 'Thème sombre',
    value: 'dark',
    svgPath: darkThemeSvg,
  },
  {
    label: 'Thème système',
    value: 'system',
    hint: 'Utilise les paramètres système',
    svgPath: systemThemeSvg,
  },
]
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrButton
      @click="isThemeModalOpen = true"
    >
      Changer le thème
    </DsfrButton>

    <DsfrModal
      :opened="isThemeModalOpen"
      title="Changer le thème"
      @close="isThemeModalOpen = false"
    >
      <DsfrRadioButtonSet
        v-model="preferences.scheme"
        :options="options"
        name="theme-selector"
        legend="Choisissez un thème pour personnaliser l’apparence du site."
      />
    </DsfrModal>
  </div>
</template>
```

**N.B.**

la modale apparaît ici **en bas de l’écran** et avec les **boutons d’actions verticaux** parce que l’iframe qui les contient est contenu dans une **largeur** correspondant à un **appareil mobile**. Sur un écran plus large, la modale apparaît au milieu de l’écran et les boutons sont par défaut distribués horizontalement.

## ⚙️ Code source du composant

DsfrModal.types.ts :

```ts
import type { TitleTag } from '@gouvminint/vue-dsfr'
import type { DsfrButtonProps } from '@gouvminint/vue-dsfr'

export type DsfrModalProps = {
  modalId?: string
  opened?: boolean
  actions?: DsfrButtonProps[]
  isAlert?: boolean
  origin?: { focus: () => void }
  title: string
  titleTag?: TitleTag
  icon?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeButtonLabel?: string
  closeButtonTitle?: string
  disableOutsideInteraction?: boolean
}
```

DsfrButton.types.ts :

```ts
import type { VIcon } from '@gouvminint/vue-dsfr'
import type { ButtonHTMLAttributes } from 'vue'

export type DsfrButtonProps = {
  disabled?: boolean
  label?: string
  secondary?: boolean
  tertiary?: boolean
  iconRight?: boolean
  iconOnly?: boolean
  noOutline?: boolean
  size?: 'sm' | 'small' | 'lg' | 'large' | 'md' | 'medium' | '' | undefined
  icon?: string | InstanceType<typeof VIcon>['$props']
  onClick?: ($event: MouseEvent) => void
}

export type DsfrButtonGroupProps = {
  buttons?: (DsfrButtonProps & ButtonHTMLAttributes)[]
  reverse?: boolean
  equisized?: boolean
  iconRight?: boolean
  align?: 'right' | 'center' | '' | undefined
  inlineLayoutWhen?: 'always' | 'never' | 'sm' | 'small' | 'lg' | 'large' | 'md' | 'medium' | '' | true | undefined
  size?: 'sm' | 'small' | 'lg' | 'large' | 'md' | 'medium' | undefined
}
```
