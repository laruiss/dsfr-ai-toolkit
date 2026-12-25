> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Champ de saisie - `DsfrInput`

## 🌟 Introduction

Le composant `DsfrInput` affiche un champ de saisie (`input` ou `textarea`) avec son libellé et un texte d’aide facultatif. Il est compatible avec `v-model`.

🏅 La documentation sur le champ de saisie sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/champ-de-saisie)

La story sur le champ de saisie sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrinput--docs)

## 🛠️Props

| Nom             | Type          | Défaut                  | Obligatoire   | Description                                                                                                 |
|-----------------|---------------|-------------------------|---------------|-------------------------------------------------------------------------------------------------------------|
| `id`            | `Function`    | `() => useRandomId(...)`|               | Identifiant unique pour l'input. Si non spécifié, un ID aléatoire est généré.                               |
| `descriptionId` | `string`      | `undefined`             |               | ID pour la description associée à l'input. Utile pour l'accessibilité.                                      |
| `hint`          | `string`      | `''`                    |               | Texte d'indice pour guider l'utilisateur.                                                                   |
| `label`         | `string`      | `''`                    |               | Le libellé de l'input.                                                                                      |
| `labelClass`    | `string`      | `''`                    |               | Classe personnalisée pour le style du libellé.                                                              |
| `modelValue`    | `string`      | `''`                    |               | La valeur liée au modèle de l'input.                                                                        |
| `wrapperClass`  | `string`      | `''`                    |               | Classe personnalisée pour le style du conteneur de l'input.                                                 |

### Attributs implicitement déclarés

**Important**

Toutes les props passées à `<DsfrInput>` dans une template et qui ne sont pas définies dans les props seront passées à la balise `<input>` native du composant (cf. [Attributs implicitement déclarés (Fallthrough attributes)](https://fr.vuejs.org/guide/components/attrs.html) de la documentation officielle de Vue.js.). Comme par exemple `readonly`.

Voici une liste non-exhaustive:

- `name`
- `readonly`
- `disabled`
- `autocomplete`
- `autofocus` ([déconseillé](https://brucelawson.co.uk/2009/the-accessibility-of-html-5-autofocus/))
- `size`
- `maxlength`
- `pattern`

Exemple :

```vue
<script setup>
// (...)
</script>

<template>
  <DsfrInput
    v-model="username"
    label="Nom d’utilisateur"
    name="username"
    pattern="\w{3,20}"
  />
</template>
```

## 📡Événements

| Nom                 | Description                                                                  |
|---------------------|------------------------------------------------------------------------------|
| `update:modelValue` | Événement émis lors de la mise à jour de la valeur de l'input.               |

---

## 🧩 Slots

| Nom              | Description                                                                                       |
|------------------|---------------------------------------------------------------------------------------------------|
| `label`          | Slot pour personnaliser le contenu de la balise `<label>`.                                        |
| `required-tip`   | Slot pour indiquer si le champ est obligatoire. Par défaut, affiche une astérisque si requis.     |

---

## 📝 Exemples

Exemple simple d'utilisation de `DsfrInput` :

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrInput } from '@gouvminint/vue-dsfr'

const name = ref('')
</script>

<template>
  <div class="fr-container fr-my-2w">
    <h2>1. Simple</h2>

    <DsfrInput
      v-model="name"
      label="Nom"
      placeholder="Jean Dupont"
      label-visible
      required
      hint="Indiquez votre nom"
    />
    <p>{{ name }}</p>

    <h2>2. Avec utilisation du slot <code>#required-tip</code></h2>

    <DsfrInput
      v-model="name"
      label="Nom"
      label-visible
      hint="Entrez votre nom complet"
      required
    >
      <template #required-tip>
        <span class="custom-required"> (requis)</span>
      </template>
    </DsfrInput>
  </div>
</template>

<style scoped>
.custom-required {
  color: red;
  font-style: italic;
}
</style>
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

Avec `DsfrInput`, la saisie de données devient aussi élégante que la promenade dans un vignoble en automne. 🍇 Bonne programmation !
