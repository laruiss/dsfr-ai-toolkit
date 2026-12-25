> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Groupe d'interrupteurs - `DsfrToggleSwitchGroup`

## 🌟 Introduction

Le groupe d’interrupteurs est utilisé pour constituer une liste d’actions de même nature.
Les interrupteurs du groupe auront un comportement uniforme pour la bordure basse et pour le texte à afficher sous l'interrupteur lorsqu’il est activé ou désactivé.
Le Statut d’erreur est commun pour l’ensemble du groupe

## 🛠️ Props

Aucune prop n’est obligatoire

| Nom              | Type                          | Défaut             | Description                                                               |
|------------------|-------------------------------|--------------------|---------------------------------------------------------------------------|
| id               | `string`                        |                    | Identifiant unique pour le groupe. Utilisé pour l’accessibilité.          |
| legend           | `string`                        |                    | Légende pour l’ensemble des éléments                                      |
| disabled         | `boolean`                       | `false`            | Désactive tous les interrupteurs du groupe                                 |
| toggleSwitches   | `DsfrToggleSwitchProps[]`       |                    | Tableau d’interrupteurs à afficher. Chaque interrupteur est un objet [DsfrToggleSwitch](./DsfrToggleSwitch.md) `borderBottom`, `activeText`, `inactiveText`, `noText` sont gérés au niveau du groupe et sont inutiles |
| borders          | `boolean`                       |                    | Affiche une bordure sous chaque interrupteur et label.                    |
| activeText       | `string`                        |                    | Texte à afficher sous le groupe d’interrupteurs lorsqu’il est activé      |
| inactiveText     | `string`                        |                    | Texte à afficher sous le groupe d’interrupteurs lorsqu’il est désactivé   |
| noText           | `boolean`                       |                    | Désactive l’affichage de activeText et inactiveText                       |
| status           | `undefined \| 'valid' \| 'error'` |                    | statut du message du groupe d’interrupteurs                               |
| validMessage     | `string`                        |                    | Message de validité du groupe d’interrupteurs                             |
| errorMessage     | `string`                        |                    | Message d’erreur du groupe d’interrupteurs                                |

## 📝 Exemples

### Groupe d'interrupteurs simple

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrToggleSwitchGroup } from '@gouvminint/vue-dsfr'

const toggleSwitches = [
  {
    modelValue: true,
    label: 'Premier élément du groupe',
  },
  {
    modelValue: false,
    label: 'Deuxième élément du groupe',
  },
  {
    modelValue: true,
    label: 'Troisième élément du groupe',
  },
]
</script>

<template>
  <div
    class="flex flex-col"
  >
    <div>
      <DsfrToggleSwitchGroup
        id="toggle-group-1"
        :toggle-switches="toggleSwitches"
        legend="Légende pour l'ensemble des éléments du groupe"
        borders
        active-text="Oui"
        inactive-text="Non"
      />
    </div>
  </div>
</template>
```

### Groupe d'interrupteurs désactivé

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrToggleSwitchGroup } from '@gouvminint/vue-dsfr'

const toggleSwitches = [
  {
    modelValue: true,
    label: 'Premier élément du groupe',
  },
  {
    modelValue: false,
    label: 'Deuxième élément du groupe',
  },
  {
    modelValue: true,
    label: 'Troisième élément du groupe',
  },
]
</script>

<template>
  <div
    class="flex flex-col"
  >
    <div>
      <DsfrToggleSwitchGroup
        disabled
        :toggle-switches="toggleSwitches"
        legend="Légende pour l'ensemble des éléments du groupe"
        borders
        active-text="Oui"
        inactive-text="Non"
      />
    </div>
  </div>
</template>
```

### Groupe d'interrupteurs en erreur

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrToggleSwitchGroup } from '@gouvminint/vue-dsfr'

const toggleSwitches = [
  {
    modelValue: true,
    label: 'Premier élément du groupe',
  },
  {
    modelValue: false,
    label: 'Deuxième élément du groupe',
  },
  {
    modelValue: true,
    label: 'Troisième élément du groupe',
  },
]
</script>

<template>
  <div
    class="flex flex-col"
  >
    <div>
      <DsfrToggleSwitchGroup
        :toggle-switches="toggleSwitches"
        legend="Légende pour l'ensemble des éléments du groupe"
        borders
        active-text="Oui"
        inactive-text="Non"
        error-message="Il y a une erreur dans ce groupe de boutons"
        status="error"
      />
    </div>
  </div>
</template>
```

## ⚙️Code source du composant

DsfrToggleSwitch.types.ts :

```ts
import type { InputHTMLAttributes } from 'vue'

export type DsfrToggleSwitchProps = {
  modelValue?: boolean
  inputId?: string
  hint?: string
  label?: string
  disabled?: boolean
  labelLeft?: boolean
  borderBottom?: boolean
  activeText?: string
  inactiveText?: string
  noText?: boolean
  name?: string
  status?: undefined | 'valid' | 'error'
  validMessage?: string
  errorMessage?: string
}
export type DsfrToggleSwitchGroupProps = {
  id?: string
  legend?: string
  disabled?: boolean
  toggleSwitches?: (DsfrToggleSwitchProps & InputHTMLAttributes)[]
  borders?: boolean
  activeText?: string
  inactiveText?: string
  noText?: boolean
  status?: undefined | 'valid' | 'error'
  validMessage?: string
  errorMessage?: string
}
```
