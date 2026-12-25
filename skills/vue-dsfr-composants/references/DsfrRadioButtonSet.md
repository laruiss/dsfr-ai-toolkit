> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Groupe de Bouton radio (et bouton radio riche) - `DsfrRadioButtonSet`

## 🌟 Introduction

Les groupes de boutons radio (riches) permettent d’éviter d’écrire plusieurs fois le composant [`DsfrRadioButton`](./DsfrRadioButton.md), il est fortement conseillé de l’utiliser plutôt que de répéter `DsfrRadioButton`.

🏅 La documentation sur le [bouton radio](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/bouton-radio) et le [bouton radio riche](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/bouton-radio-riche) sur le DSFR

La story sur le groupe de boutons radio sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrradiobuttonset--docs)

## 📐 Structure

Le composant `DsfrRadioButtonSet` est composé des éléments suivants :

- Un élément `<div>` englobant l'ensemble du groupe de radio.
- Un élément `<fieldset>` contenant les boutons radio et les messages associés.
- Une légende (`legend`) définie par la prop `legend` et personnalisable avec le slot `legend`.
- Un hint (`hint`) définie par la prop `hint` et personnalisable avec le slot `hint`.
- Un groupe de boutons radio individuels rendus par le composant `DsfrRadioButton`.
- Un message d'information, d'erreur ou de validation, affiché en dessous du groupe de boutons radio (facultatif).

## 🛠️ Props

| Nom            | Type                                           | Description                                                                                                            | Obligatoire |
|----------------|------------------------------------------------|------------------------------------------------------------------------------------------------------------------------|-------------|
| `titleId`      | *`string`*                                     | Identifiant unique du champ (générée automatiquement si non fournie)                                                   | Non         |
| `disabled`     | *`boolean`*                                    | Indique si l'ensemble des boutons radio est désactivé                                                                  | Non         |
| `required`     | *`boolean`*                                    | Indique si le groupe de radio est obligatoire                                                                          | Non         |
| `small`        | *`boolean`*                                    | Affiche les boutons radio en taille réduite                                                                            | Non         |
| `inline`       | *`boolean`*                                    | Affiche les boutons radio en ligne (par défaut : non)                                                                  | Non         |
| `name`         | *`string`*                                     | Nom du champ `<input>` associé à l'ensemble des boutons radio du tableau données dans la prop `options`, cf. plus loin | Oui         |
| `errorMessage` | *`string`*                                     | Message d'erreur global à afficher                                                                                     | Non         |
| `validMessage` | *`string`*                                     | Message de validation global à afficher                                                                                | Non         |
| `legend`       | *`string`*                                     | Texte de la légende                                                                                                    | Non         |
| `hint`         | *`string`*                                     | Texte du hint                                                                                                          | Non         |
| `modelValue`   | *`string`* ou *`number`* ou *`boolean`*        | Valeur courante du composant (sélection courante)                                                                      | Non         |
| `options`      | *`Omit<DsfrRadioButtonProps, 'modelValue'>[]`* | Tableau d'options définissant les boutons radio individuels                                                            | Oui         |

**Important**

L’attribut `name` des boutons radio est très important. Sa valeur doit être identique pour tous les boutons radio d’un même groupe. Il y a différentes façons de donner la valeur de cet attribut :

- Soit dans la **prop `name`** de `DsfrRadioButtonSet` si la prop `options` est utilisée et que le slot par défaut n’est pas utilisé, et que chaque élément du tableau d’`options` ne contient pas de propriété dont la clé est `name` (***exemple 1***).
- Soit en tant que propriété de chaque objet du tableau passé en prop `options` à `DsfrRadioButtonSet` (***exemple 2***)
- Soit en tant que prop de chaque `DsfrRadioButton` dans le slot par défaut de `DsfrRadioButtonSet` (***exemple 3***)

La prop `name` est inutile sur `DsfrRadioButtonSet` si le slot par défaut est utilisé (déconseillé) avec des `DsfrRadioButton` (sur lesquels il faudra ***obligatoirement*** la même prop `name`).

**Exemples:**

```vue [Exemple 1 (valide - conseillé)]
<script>
const options = [
  {
    label: 'Première valeur',
    id: 'name1-1',
    value: 'name1-1',
    hint: 'Description de la première valeur',
  },
  {
    label: 'Deuxième valeur',
    id: 'name1-2',
    value: 'name1-2',
    hint: 'Description de la deuxième valeur',
  },
] // pas de propriété `name` sur les objets de `options`
</script>

<template>
  <DsfrRadioButtonSet
    name="name-1"
    :options="options"
  />
</template>
```

```vue [Exemple 2 (valide)]
<script>
const options = [
  {
    label: 'Première valeur',
    id: 'name1-1',
    name: 'name1', // propriété `name` identique sur chaque objet de `options`
    value: 'name1-1',
    hint: 'Description de la première valeur',
  },
  {
    label: 'Deuxième valeur',
    id: 'name1-2',
    name: 'name1', // propriété `name` identique sur chaque objet de `options`
    value: 'name1-2',
    hint: 'Description de la deuxième valeur',
  },
]
</script>

<template>
  <DsfrRadioButtonSet
    :options="options"
  />
</template>
```

```vue [Exemple 3 (valide - déconseillé)]
<script>
const options = [
  {
    label: 'Première valeur',
    id: 'name1-1',
    value: 'name1-1',
    hint: 'Description de la première valeur',
  },
  {
    label: 'Deuxième valeur',
    id: 'name1-2',
    value: 'name1-2',
    hint: 'Description de la deuxième valeur',
  },
] // pas de propriété `name` sur les objets de `options`
</script>

<template>
  <DsfrRadioButtonSet>
    <DsfrRadioButton
      v-for="option of options"
      :key="option.id"
      v-model="modelValue1"
      name="name-1"
      v-bind="option"
    />
  </DsfrRadioButtonSet>
</template>
```

```vue [Exemple 4 (invalide)]
<script>
const options = [
  {
    label: 'Première valeur',
    id: 'name1-1',
    value: 'name1-1',
    hint: 'Description de la première valeur',
  },
  {
    label: 'Deuxième valeur',
    id: 'name1-2',
    value: 'name1-2',
    hint: 'Description de la deuxième valeur',
  },
] // pas de propriété `name` sur les objets de `options`
</script>

<template>
  <!-- Il manque la prop name sur DsfrRadioButtonSet -->
  <DsfrRadioButtonSet
    :options="options"
  />
</template>
```

```vue [Exemple 5 (invalide aussi)]
<script>
const options = [
  {
    label: 'Première valeur',
    id: 'name1-1',
    value: 'name1-1',
    hint: 'Description de la première valeur',
  },
  {
    label: 'Deuxième valeur',
    id: 'name1-2',
    value: 'name1-2',
    hint: 'Description de la deuxième valeur',
  },
] // pas de propriété `name` sur les objets de `options`
</script>

<template>
  <DsfrRadioButtonSet>
    <!-- Il manque la prop name sur DsfrRadioButton -->
    <DsfrRadioButton
      v-for="option of options"
      :key="option.id"
      v-model="modelValue1"
      v-bind="option"
    />
  </DsfrRadioButtonSet>
</template>
```

## 📡 Événements

`DsfrRadioButtonSet` émet l'événement suivant :

| Nom                 | Description                                                   |
|---------------------|---------------------------------------------------------------|
| `update:modelValue` | Est émis lorsque la valeur d'un bouton radio est sélectionnée |

## 🧩 Slots

`DsfrRadioButtonSet` fournit les slots suivants pour la personnalisation :

- `legend` : Permet de personnaliser le contenu de la légende.
- `hint` : Permet de personnaliser le contenu d'un hint.
- `required-tip` : Permet d'ajouter un astérisque indiquant que le champ est obligatoire (fonctionne uniquement si l'attribut `required` est défini sur le composant).

## 🪆 Relation avec `DsfrRadioButton`

Le composant `DsfrRadioButtonSet` utilise le composant `DsfrRadioButton` pour rendre visuellement chaque option du groupe. Chaque bouton radio individuel hérite des props du composant `DsfrRadioButtonSet` excepté `modelValue`.

## 📝 Exemples

DsfrRadioButtonSetDemo.vue :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrRadioButtonSet } from '@gouvminint/vue-dsfr'

const modelValue1 = ref()
const modelValue2 = ref()
const modelValue3 = ref()
const modelValue4 = ref()
const modelValue5 = ref()
const modelValue6 = ref()

const options1 = [
  {
    label: 'Première valeur',
    id: 'name1-1',
    value: 'name1-1',
    hint: 'Description one',
  },
  {
    label: 'Deuxième valeur',
    id: 'name1-2',
    value: 'name1-2',
    hint: 'Description two',
  },
  {
    label: 'Troisième valeur',
    id: 'name1-3',
    value: 'name1-3',
    hint: 'Description three',
  },
]

const options2 = structuredClone(options1).map(option => Object.fromEntries(
  Object.entries(option).map(([key, value]) => [key, value.replace('name1', 'name2')]),
))

const options3 = structuredClone(options1).map(option => Object.fromEntries(
  Object.entries(option).map(([key, value]) => [key, value.replace('name1', 'name3')]),
))

const options4 = structuredClone(options1).map(option => Object.fromEntries(
  Object.entries(option).filter(([key]) => key !== 'hint').map(([key, value]) => [key, value.replace('name1', 'name4')]),
))

const options5 = structuredClone(options1).map(option => Object.fromEntries(
  Object.entries(option).filter(([key]) => key !== 'hint').map(([key, value]) => [key, value.replace('name1', 'name5')]),
))

const options6 = structuredClone(options1).map(option => Object.fromEntries(
  Object.entries(option).filter(([key]) => key !== 'hint').map(([key, value]) => [key, value.replace('name1', 'name6')]),
))
</script>

<template>
  <div class="fr-container fr-my-2v">
    <div>
      <DsfrRadioButtonSet
        v-model="modelValue1"
        legend="Groupe de boutons radio simple"
        hint="Texte de description additionnel"
        :options="options1"
        name="name-1"
      />
      <p>
        modelValue1: {{ modelValue1 }}
      </p>
    </div>

    <div>
      <DsfrRadioButtonSet
        v-model="modelValue2"
        legend="Groupe de boutons radio avec message d’erreur"
        :options="options2"
        name="name-2"
        error-message="Message d’erreur"
      />
    </div>

    <div>
      <DsfrRadioButtonSet
        v-model="modelValue3"
        legend="Groupe de boutons radio avec message de validation"
        :options="options3"
        name="name-3"
        valid-message="Message de validation"
      />
    </div>

    <div>
      <DsfrRadioButtonSet
        v-model="modelValue4"
        legend="Groupe de boutons radio en ligne"
        :options="options4"
        name="name-4"
        inline
      />
      <p>
        modelValue4: {{ modelValue4 }}
      </p>
    </div>

    <div>
      <DsfrRadioButtonSet
        v-model="modelValue5"
        legend="Groupe de boutons radio en ligne avec message d’erreur"
        :options="options5"
        name="name-5"
        inline
        error-message="Message d’erreur"
      />
    </div>

    <div>
      <DsfrRadioButtonSet
        v-model="modelValue6"
        legend="Groupe de boutons radio en ligne avec message de validation"
        :options="options6"
        name="name-6"
        inline
        valid-message="Message de validation"
      />
    </div>
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrRadioButton.types.ts :

```ts
export type DsfrRadioButtonProps = {
  id?: string
  name?: string
  modelValue: string | number | boolean | undefined
  disabled?: boolean
  small?: boolean
  inline?: boolean
  value: string | number | boolean
  label?: string
  hint?: string
  rich?: boolean
  img?: string
  imgTitle?: string
  svgPath?: string
  svgAttrs?: Record<string, unknown>
}

export type DsfrRadioButtonOptions = (Omit<DsfrRadioButtonProps, 'modelValue'>)[]

export type DsfrRadioButtonSetProps = {
  titleId?: string
  disabled?: boolean
  required?: boolean
  small?: boolean
  inline?: boolean
  name?: string
  errorMessage?: string
  validMessage?: string
  legend?: string
  hint?: string
  rich?: boolean
  modelValue?: string | number | boolean | undefined
  options?: Omit<DsfrRadioButtonProps, 'modelValue'>[]
  ariaInvalid?: boolean | 'grammar' | 'spelling'
}
```
