> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Case à cocher - `DsfrCheckbox`

## 🌟 Introduction

Les cases à cocher permettent à l’utilisateur de sélectionner une ou plusieurs options dans une liste. Elles sont utilisées pour effectuer des sélections multiples (de 0 à N éléments) ou bien pour permettre un choix binaire, lorsque l’utilisateur peut sélectionner ou désélectionner une seule option.

La case à cocher peut être utilisée seule ou en liste. Évitez les listes de plus de 5 items et lorsque vous souhaitez contraindre le choix à un seul élément - utiliser [les boutons radios](./DsfrRadioButton.md).

🏅 La documentation sur **les cases à cocher** sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/case-a-cocher)

La story sur **les cases à cocher** sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrcheckbox--docs)

## 📐 Structure

Le composant `DsfrCheckbox` est composé des éléments suivants :

- Une case à cocher `<input type="checkbox">`
- Un label associé à la case à cocher, défini par la prop `label` et personnalisable avec le slot `label`
- Un message d'information, d'erreur (prop `errorMessage`) ou de validation (prop `validMessage`), affiché en dessous de la case à cocher

## 🛠️ Props

| Nom                   | Type                     | Défaut | Obligatoire | Description                                         |
|-----------------------|----------------------------|--------|--------------|----------------------------------------------------|
| `name`                  | *`string`*                 |      | ✅           | Nom du champ `<input>`                               |
| `modelValue`           | *`boolean`*                |      | ✅           | Valeur booléenne associée à la case à cocher          |
| `label`                 | *`string`*                 |      | ✅           | Texte du label associé à la case à cocher            |
| `errorMessage`         | *`string`*                 | `''`     |           | Message d'erreur à afficher en dessous de la case à cocher |
| `hint`                  | *`string`*                 | `''`     |           | Texte d'information complémentaire affiché en dessous de la case à cocher |
| `id`                    | *`string`*                 | chaîne pseudo-aléatoire     |           | Identifiant unique du composant (générée automatiquement si non fournie) |
| `inline`                | *`boolean`*                | `false`     |           | Affiche la case à cocher en ligne (par défaut : `false`) |
| `required`              | *`boolean`*                | `false`     |           | Indique si la case à cocher est obligatoire (par défaut : `false`)             |
| `readonly`              | *`boolean`*                | `false`     |           | Indique si la case à cocher est en lecture seule*              |
| `readonlyOpacity`              | *`number`*                | `0.75`     |           | Indique l’opacité du conteneur si la case à cocher est en lecture seule*             |
| `small`                 | *`boolean`*                | `false`     |           | Affiche la case à cocher en taille réduite     s|
| `validMessage`         | *`string`*                 | `false`     |           | Message de validation à afficher en dessous de la case à cocher |

*** Note**

Les cases à cocher n’ont pas, nativement, de possibilité d’être en lecture seule (l’attribut `readonly` n’a aucun effet). VueDsfr a choisi d’émuler cette fonctionnalité en ajoutant la classe `"readonly"` à l’élément conteneur (`fr-fieldset__element`) de la case à cocher, d’associer du code CSS qui enlève les actions de la souris sur tout cet élément (déclaration `pointer-events: none;`), et d’utiliser l’attribut `tabindex` avec la valeur `"-1"` pour empêcher d’atteindre la case à cocher par le clavier.

## 📡 Événements

`DsfrCheckbox` émet l'événement suivant :

| Nom                  | type | Description                                         |
|-----------------------|-----| -----------------------------------------------|
| `update:modelValue`   | *`boolean`* | Est émis lorsque la valeur de la case à cocher change  |

## 🧩 Slots

`DsfrCheckbox` fournit les slots suivants pour la personnalisation :

- `label` : Permet de personnaliser le contenu complet du label associé à la case à cocher ;
- `required-tip` : Permet d'ajouter un astérisque indiquant que le champ est obligatoire.

## 📝 Exemples

DsfrCheckboxDemo.vue :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrCheckbox } from '@gouvminint/vue-dsfr'

const hint = 'Indication pour ce champ'
const modelValue = ref(undefined)

const errorMessage = 'Message d’erreur'
const validMessage = 'Message de validation'
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrCheckbox
      v-model="modelValue"
      value="valeur 1"
      name="checkbox-simple"
      label="Case à cocher simple"
    />
    {{ modelValue }}

    <DsfrCheckbox
      v-model="modelValue"
      :value="42"
      name="checkbox-disabled"
      label="Case à cocher désactivée"
      disabled
    />

    <DsfrCheckbox
      v-model="modelValue"
      :value="{ foo: 'foo' }"
      name="checkbox-hint"
      label="Case à cocher avec indication"
      :hint="hint"
    />

    <DsfrCheckbox
      v-model="modelValue"
      name="obligatoire"
      value="obligatoire"
      label="Case à cocher obligatoire"
      required
      :hint="hint"
    />

    <DsfrCheckbox
      v-model="modelValue"
      name="checkbox-required-custom"
      value="custom"
      label="Case à cocher obligatoire personnalisée"
      required
      :hint="hint"
    >
      <template #required-tip>
        <em class="required">&nbsp;(obligatoire)</em>
      </template>
    </DsfrCheckbox>

    <DsfrCheckbox
      v-model="modelValue"
      name="checkbox-error"
      value="avec erreur"
      label="Case à cocher avec message d’erreur"
      required
      :hint="hint"
      :error-message="errorMessage"
    />

    <DsfrCheckbox
      v-model="modelValue"
      name="checkbox-valid"
      value="valide"
      label="Case à cocher avec message de validation"
      required
      :hint="hint"
      :valid-message="validMessage"
    />

    <DsfrCheckbox
      v-model="modelValue"
      name="checkbox-readonly"
      value="valide"
      label="Case à cocher en lecture seule"
      required
      readonly
      :hint="hint"
    />
  </div>
</template>

<style scoped>
.required {
  color: #f60700;
}
</style>
```

## ⚙️ Code source du composant

DsfrCheckbox.types.ts :

```ts
import type { InputHTMLAttributes } from 'vue'

export type DsfrCheckboxProps = {
  id?: string
  name: string
  required?: boolean
  value: unknown
  checked?: boolean
  modelValue: Array<unknown>
  small?: boolean
  inline?: boolean
  readonly?: boolean
  readonlyOpacity?: number
  label?: string
  errorMessage?: string
  validMessage?: string
  hint?: string
}

type PropsWithoutModelValue = Omit<DsfrCheckboxProps, 'modelValue'>

export type DsfrCheckboxSetProps = {
  titleId?: string
  disabled?: boolean
  inline?: boolean
  required?: boolean
  small?: boolean
  errorMessage?: string
  validMessage?: string
  legend?: string
  options?: (PropsWithoutModelValue & InputHTMLAttributes)[]
  modelValue?: Array<unknown>
  ariaInvalid?: boolean
}
```
