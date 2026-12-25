> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Groupe de champs de saisie - `DsfrInputGroup`

## 🌟 Introduction

Le composant `DsfrInputGroup` enveloppe un ou plusieurs champs de saisie et leur associe un message d’erreur ou de succès commun.

Ce composant est très utile si vous souhaitez afficher un message d’erreur ou de succès pour un ou plusieurs champs de saisie `DsfrInput`.

🏅 La documentation sur le champ de saisie sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/champ-de-saisie)

La story sur le champ de saisie sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrinputgroup--docs)

## 🛠️ Props

| Nom             | Type        | Défaut                  | Obligatoire   | Description                                                   |
|-----------------|-------------|-------------------------|---------------|---------------------------------------------------------------|
| `descriptionId` | `Function`           | `() => useRandomId(...)`|               | ID unique pour la description du groupe, généré automatiquement si non spécifié. |
| `hint`          | `string`             | `''`                    |               | Texte d'indice pour guider l'utilisateur dans le groupe de champs. |
| `label`         | `string`             | `''`                    |               | Le libellé associé au groupe de champs.                       |
| `labelClass`    | `string`             | `''`                    |               | Classe CSS personnalisée pour le style du libellé.            |
| `modelValue`    | `string`             | `''`                    |               | La valeur liée au modèle du composant `DsfrInput`.            |
| `wrapperClass`  | `string`             | `''`                    |               | Classe CSS pour le style du conteneur du groupe.              |
| `placeholder`   | `string`             | `undefined`             |               | Texte de l'espace réservé pour l'input.                       |
| `errorMessage`  | `string \| string[]` | `undefined`             |               | Message(s) d’erreur à afficher si une erreur est présente. Une chaîne ou un tableau vide n’active pas l’état d’erreur. Le champ reçoit alors `aria-invalid="true"`. |
| `validMessage`  | `string \| string[]` | `undefined`             |               | Message(s) de validation à afficher si l'input est valide.       |

### Attributs implicitement déclarés

**Important**

Toutes les props passées à `<DsfrInputGroup>` dans une template et qui ne sont pas définies dans les props seront passées à la balise `<DsfrInput>`. Si ces props ne sont pas définies non plus en tant que props dans `DsfrInput`, elles seront passés à la balise native `<input>`, comme par exemple `readonly` ou `disabled`.

Cf. la [note important sur DsfrInput](./DsfrInput.md#attributs-implicitement-declares)

## 📡Événements

| Nom                 | Description                                                                  |
|---------------------|------------------------------------------------------------------------------|
| `update:modelValue` | Événement émis lors de la mise à jour de la valeur de l'input.               |

## 🧩 Slots

| Nom             | Description                                                                                       |
|-----------------|---------------------------------------------------------------------------------------------------|
| `before-input`  | Slot pour insérer du contenu avant le champ de saisie principal.                                  |
| `default`       | Slot par défaut pour le contenu principal du groupe de champ. Utilisé pour insérer des éléments personnalisés. |

## 📝 Exemples

Voici comment vous pourriez utiliser `DsfrInputGroup` :

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrInput } from '@gouvminint/vue-dsfr'
import { DsfrInputGroup } from '@gouvminint/vue-dsfr'

const type = 'text'
const label = 'Label champ de saisie'
const placeholder = 'Yo'
const modelValue = ref('')
const modelValue2 = ref('')
const validMessage1 = 'Message de validation'
const errorMessage1 = 'Message d’erreur'
const errorMessage2 = 'Message d’erreur 2'
const hint = 'Texte d’indice du champ'
const readonly = ''
</script>

<template>
  <div class="fr-container fr-my-2w">
    <h2>1. Désactivé</h2>

    <DsfrInputGroup
      :placeholder="placeholder"
      :readonly="readonly !== ''"
      :model-value="modelValue"
      :label="label"
      :type="type"
      :hint="hint"
      label-visible
      disabled
    />

    <h2>2. Avec un message de succès</h2>

    <DsfrInputGroup
      :valid-message="validMessage1"
      :placeholder="placeholder"
      :readonly="readonly !== ''"
      :model-value="modelValue"
      :label="label"
      :type="type"
      :hint="hint"
      label-visible
    />

    <h2>3. Avec un message d’erreur</h2>

    <DsfrInputGroup
      :error-message="errorMessage1"
      :placeholder="placeholder"
      :readonly="readonly !== ''"
      :model-value="modelValue"
      :label="label"
      :type="type"
      :hint="hint"
      label-visible
    />

    <h2>4. Avec plusieurs messages</h2>

    <DsfrInputGroup
      :error-message="[errorMessage1, errorMessage2]"
      :valid-message="[validMessage1]"
      :placeholder="placeholder"
      :readonly="readonly !== ''"
      :model-value="modelValue"
      :label="label"
      :type="type"
      :hint="hint"
      label-visible
    />

    <h2>5. Avec plusieurs champs de saisie</h2>

    <DsfrInputGroup
      v-slot="slotProps"
      valid-message="Tout va bien pour ces deux champs"
    >
      <p>
        <DsfrInput
          v-bind="slotProps"
          :placeholder="placeholder"
          :readonly="readonly !== ''"
          :model-value="modelValue"
          :label="label"
          :type="type"
          :hint="hint"
          label-visible
        />
      </p>

      <p>
        <DsfrInput
          v-bind="slotProps"
          :placeholder="placeholder"
          :readonly="readonly !== ''"
          :model-value="modelValue2"
          :label="label"
          :type="type"
          :hint="hint"
          label-visible
        />
      </p>
    </DsfrInputGroup>
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrInput.types.ts :

```ts
export type DsfrInputProps = {
  id?: string
  descriptionId?: string
  hint?: string
  isInvalid?: boolean
  isValid?: boolean
  isTextarea?: boolean
  isWithWrapper?: boolean
  labelVisible?: boolean
  label?: string
  labelClass?: string
  modelValue?: string | number | undefined
  wrapperClass?: string
}

export type DsfrInputGroupProps = {
  inputGroupId?: string
  descriptionId?: string
  hint?: string
  labelVisible?: boolean
  label?: string
  labelClass?: string
  modelValue?: string | number | undefined
  placeholder?: string
  errorMessage?: string | string[]
  validMessage?: string | string[]
  wrapperClass?: string
}
```
