> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Regroupement de champs - `DsfrFieldset`

## 🌟 Introduction

Le regroupement de champs permet à l'utilisateur de lier de façon logique et visuelle des éléments de formulaire appartenant à un même ensemble.

La story du regroupement de champs sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrfieldset--docs)

## 📐 Structure

Le regroupement de champs est constitué des éléments suivants :

- un slot par défaut pour le contenu du fieldset
- un slot pour la légende du fieldset appelé `legend`
- un id pour la balise `<legend>` appelé `legendId`
- une classe pour la balise `<legend>` appelée `legendClass`
- un slot pour l'indice placé au dessus du contenu du fieldset appelé `hint`
- un classe pour l'indice appelée `hintClass`

## 🛠️ Props

|  nom                    |   type        |  défaut          | obligatoire |
| ----------------------- | ---------     | ---------------- | --------    |
| `legend`                | *`string`*    | `''`             |             |
| `legendId`              | *`string`*    | `''`             |             |
| `legendClass`           | *`string`*    | `''`             |             |
| `hint`                  | *`string`*    | `''`             |             |
| `hintClass`             | *`string`*    | `''`             |             |

## 🧩 Slots

- Un slot par défaut pour laisser la possibilité à l'utilisateur d'ajouter librement les champs contenus dans le fieldset.
- Un slot pour le contenu de la légende du fieldset (`legend`).
- Un slot pour l'indice placé au dessus du contenu du fieldset (`hint`).

## 📝 Exemple complet

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrRadioButtonSet } from '@gouvminint/vue-dsfr'
import { DsfrFieldset } from '@gouvminint/vue-dsfr'

const options = [
  { label: 'Godzilla', value: 'G' },
  { label: 'La créature de Frankenstein', value: 'F' },
  { label: 'King Kong', value: 'K' },
  { label: 'Le xénomorphe', value: 'X' },
  { label: 'Le prédator', value: 'P' },
  { label: 'Dracula', value: 'D' },
]

const choice = ref('')
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrFieldset>
      <template #legend>
        Quel est votre monstre préféré du cinéma ?
      </template>
      <template #hint>
        Si le vôtre n'est pas cité ici, toutes mes excuses !
      </template>
      <DsfrRadioButtonSet
        :options="options"
        :model-value="choice"
      />
    </DsfrFieldset>
  </div>
</template>
```

## ⚙️ Code source du composant
