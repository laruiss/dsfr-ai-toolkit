> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Curseur - `DsfrRange`

## 🌟 Introduction

Le composant `DsfrRange` affiche un curseur permettant de choisir une valeur, ou un intervalle de deux valeurs (en renseignant aussi la prop `lowerValue`), entre un minimum et un maximum.

Les curseurs sont des entrées numériques qui permettent de voir graphiquement une sélection par rapport a une valeur minimale et maximale. Ils servent à montrer en temps réel les options choisies et éclairer la prise de décision.

🏅 La documentation sur le curseur importante sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/bandeau-d-information-importante)

La story sur le curseur importante sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrnotice--docs)

## 📐 Structure

- Le composant est encapsulé dans une `div` avec la classe `fr-range-group`, qui peut afficher un message d'erreur via `message`.
- Le `label` est affiché en haut, suivi par un texte d'indice (`hint`) si fourni.
- Le curseur (`input type="range"`) est stylisé avec des classes pour gérer la taille et l'état désactivé.
- Les valeurs minimales et maximales sont affichées si `hideIndicators` est `false`.
- Un second curseur est présent si la prop `double` est `true`.
- Les messages d'erreur ou autres sont affichés dans une `div` spécifique.

## 🛠️ Props

| Nom | Type | Défaut | Description |
| --- | --- | --- | --- |
| `id` | `string` | `useRandomId('range')` | Identifiant unique du curseur. Si non fourni, un id est généré aléatoirement. |
| `min` | `number` | `0` | Valeur minimale du curseur. |
| `max` | `number` | `100` | Valeur maximale du curseur. |
| `modelValue` | `number` | `0` | Valeur actuelle du curseur. |
| `label` | `string` | - | Texte de l'étiquette associée au curseur. |
| `hint` | `string` | `undefined` | Texte d'indice optionnel. |
| `message` | `string` | `undefined` | Message à afficher en cas d'erreur. |
| `prefix` | `string` | `undefined` | Texte à afficher avant la valeur. |
| `suffix` | `string` | `undefined` | Texte à afficher après la valeur. |
| `small` | `boolean` | `undefined` | Si `true`, réduit la taille du curseur. |
| `hideIndicators` | `boolean` | `undefined` | Cache les indicateurs de valeur min/max si `true`. |
| `step` | `number` | `undefined` | Pas d'incrément du curseur. |
| `double` | `boolean` | `undefined` | Active un second curseur si `true`. |
| `disabled` | `boolean` | `undefined` | Désactive le curseur si `true`. |

## 📡 Évenements

- **`update:modelValue`**: Émis lors de la modification de la valeur du curseur. Renvoie la nouvelle valeur.

## 📝 Exemple

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrRange } from '@gouvminint/vue-dsfr'

const value = ref<number>(100)
const value2 = ref<number>(100)
const lowerValue = ref<number>(0)
</script>

<template>
  <div class="fr-container fr-py-4w">
    <div>
      <DsfrRange
        v-model="value"
        label="Label du curseur"
      />
    </div>
    <p>
      {{ value }}
    </p>
    <div>
      <DsfrRange
        v-model="value2"
        v-model:lower-value="lowerValue"
        label="Label du curseur"
      />
    </div>
    <p>
      {{ lowerValue }} - {{ value2 }}
    </p>
  </div>
</template>
```

DsfrRange.types.ts :

```ts
export type DsfrRangeProps = {
  id?: string
  min?: number
  max?: number
  modelValue?: number
  lowerValue?: number
  label: string
  hint?: string
  message?: string
  prefix?: string
  suffix?: string
  small?: boolean
  hideIndicators?: boolean
  step?: number
  disabled?: boolean
}
```
