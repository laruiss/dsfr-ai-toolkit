> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Barre de recherche - `DsfrSearchBar`

## 🌟 Introduction

La barre de recherche est un système de navigation qui permet à l'utilisateur d’accéder rapidement à un contenu en lançant une recherche sur un mot clé ou une expression.

🏅 La documentation sur la barre de recherche sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/barre-de-recherche)

La story sur la barre de recherche sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrsearchbar--docs)

## 📐 Structure

La barre de recherche se compose des éléments suivants :

- un champs de saisie ;
- un bouton primaire.

## 🛠️ Props

| Nom         | Type     | Défaut            | Obligatoire | Description                                                             |
|-------------|----------|-------------------|-------------|-------------------------------------------------------------------------|
| `id`        | `Function`| `() => useRandomId('search', 'input')`| | Identifiant unique pour la barre de recherche.                          |
| `label`     | `String` | `''`              |             | Libellé de la barre de recherche.                                       |
| `buttonText`| `String` | `''`              |             | Texte du bouton de recherche.                                           |
| `modelValue`| `String` | `''`              |             | Valeur liée à la barre de recherche.                                    |
| `placeholder`| `String`| `'Rechercher'`    |             | Placeholder pour la barre de recherche.                                 |
| `large`     | `Boolean`| `false`           |             | Si `true`, utilise une version plus grande de la barre de recherche.    |
| `disabled`  | `Boolean` | `false`          |             | Si `true`, désactive la barre de recherche.                             |

## 📡Événements

- **`update:modelValue`**: Événement émis lorsque la valeur de la barre de recherche est mise à jour.
- **`search`**: Événement émis lors de l'exécution d'une recherche.

## 📝 Exemple

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrSearchBar } from '@gouvminint/vue-dsfr'

const value = ref('')
</script>

<template>
  <div class="fr-container fr-py-4w">
    <div>
      <DsfrSearchBar
        v-model="value"
        label="Label de la barre de recherche"
      />
    </div>
    <p class="fr-my-4w">
      {{ value }}
    </p>
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrSearchBar.types.ts :

```ts
export type DsfrSearchBarProps = {
  id?: string
  label?: string
  large?: boolean
  buttonText?: string
  modelValue?: string
  placeholder?: string
  disabled?: boolean
}
```
