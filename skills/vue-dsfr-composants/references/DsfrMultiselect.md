> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Liste déroulante riche - `DsfrMultiselect`

**Composant bêta du DSFR**
`DsfrMultiselect` implémente la « Liste déroulante riche » du DSFR, un composant **en version bêta**. Le DSFR ne le fournit qu’en maquettes, sans code, et précise que son design et ses fonctionnalités peuvent encore évoluer. Ce composant pourra donc changer pour suivre les évolutions du DSFR.

## 🌟 Introduction

Le `DsfrMultiselect` est un composant Vue permettant à un utilisateur de choisir un ou plusieurs élément dans une liste donnée.

La liste déroulante fournit une liste d’option parmi lesquelles l’utilisateur peut choisir. L'utilisateur peut filtrer cette liste et utiliser un bouton pour sélectionner/déselectionner tous les éléments visibles

🏅 La documentation sur la **liste déroulante riche** (bêta) sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/liste-deroulante-riche)

## 📐 Structure

1. Libellé - Obligatoire (prop `label`)
2. Une description - Optionnelle (prop `hint` ou slot `hint`)
3. Une liste, composée d’un ensemble d’options sélectionnables - Obligatoire (prop `options`)

    À l’intérieur de la liste :

     4. Un bouton “tout sélectionner” “tout désélectionner” - Optionnel (props `selectAll` et `selectAllLabel`)
     5. Un champs de saisie - Optionnel

     Une section de formulaire (fieldset) contenant :

     6. Une légende - Optionnelle (qui peut être masquée à l’écran - prop `legend` ou slot `legend`, et prop `legendVisible`)
     7. Une description du groupe - Optionnelle, affichée seulement avec une légende (qui peut être masquée à l’écran - props `legendHint` et `legendHintVisible`)
     8. Une liste d’options - Obligatoire (prop `options`)

| nom                | type                                  | défaut                                        | obligatoire | Description                                                                   |
|--------------------|---------------------------------------|-----------------------------------------------|-------------|------------------------------------------------------------------------------|
| `id`               | *`string`*                            | *random string*                               |             | Identifiant unique pour l'input. Si non spécifié, un ID aléatoire est généré. |
| `modelValue`       | *`(string \| number)[]`*              | ``                                            | ✅          | La valeur liée au modèle de l'input.                                          |
| `options`          | *`(T \| string \| number)[]`*         |                                               | ✅          | Options sélectionnables.                                                      |
| `label`            | *`string`*                            |                                               | ✅          | Le libellé de l'input.                                                        |
| `labelVisible`     | *`boolean`*                           | `true`                                        |             | Gére l'affichage du label ou non.                                             |
| `labelClass`       | *`string`*                            | `''`                                          |             | Classe personnalisée pour le style du libellé.                                |
| `legend`           | *`string`*                            | `''`                                          |             | Légende du groupe d’options.                                                  |
| `legendHint`       | *`string`*                            | `''`                                          |             | Description du groupe d’options, affichée sous la légende (nécessite une légende). |
| `legendVisible`    | *`boolean`*                           | `true`                                        |             | Affiche la légende à l’écran. À `false`, elle reste lue par les lecteurs d’écran. |
| `legendHintVisible`| *`boolean`*                           | `true`                                        |             | Affiche la description du groupe à l’écran. À `false`, elle reste lue par les lecteurs d’écran. |
| `hint`             | *`string`*                            | `''`                                          |             | Texte d'indice pour guider l'utilisateur.                                     |
| `successMessage`   | *`string`*                            | `''`                                          |             | Message de validation à afficher en dessous du select.                        |
| `errorMessage`     | *`string`*                            | `''`                                          |             | Message d'erreur à afficher en dessous du select.                             |
| `buttonLabel`      | *`string`*                            | `Sélectionner une option, ...`                |             | Texte qui s'affiche sur le bouton.                                            |
| `selectAll`        | *`boolean`*                           | `true`                                        |             | Gérer l'affichage du bouton de 'sélectionner tout'.                           |
| `search`           | *`boolean`*                           | `true`                                        |             | Gérer le label du 'sélectionner tout'.                                        |
| `selectAllLabel`   | *`[string, string]`*                  | `["Tout sélectionner", "Tout désélectionner"]`|             | Gérer le label du 'sélectionner tout'.                                        |
| `idKey`            | *`keyof T`*                           | `id`                                          |             | Voir ci dessous.                                                              |
| `labelKey`         | *`keyof T`*                           | `label`                                       |             | Voir ci dessous.                                                              |
| `filteringKeys`    | *`(keyof T)[]`*                       | `['label']`                                   |             | Voir ci dessous.                                                              |
| `maxOverflowHeight`| *`CSSStyleDeclaration['maxHeight']`*  | `'400px'`                                     |             | Taille maximum du dropdown.                                                   |
| `wrapperClass`     | *`string`*                            | `''`                                          |             | Classe(s) du conteneur `div.fr-select-group`. Les attributs comme `class` vont au bouton. |

## ⚠️ Cas particuliers

### Cas d'utilisation d'objets dans des options

Pour l'utilisation d'objets comme props, il peut être nécessaire de renseigner `idKey`, `labelKey` et `filteringKeys`:

- `idKey` est la clef d'un identifiant unique de chaque élément. C'est cette valeur qui sera utilisée dans `modelValue`
- `labelKey` est la clef utilisée pour afficher le label des checkboxs
- `filteringKeys` est une array de clefs qui sont utilisé pour filtrer dans le search

### Attributs implicitement déclarés

**Important**

Toutes les props passées à `<DsfrMultiselect>` dans une template et qui ne sont pas définies dans les props seront passées à la balise `<button>` native du composant (cf. [Attributs implicitement déclarés (Fallthrough attributes)](https://fr.vuejs.org/guide/components/attrs.html) de la documentation officielle de Vue.js.). Comme par exemple `readonly`.

C’est aussi le cas de `class` et de `style`, qui s’appliquent au bouton et non au conteneur `fr-select-group`. Aucun attribut n’est appliqué au conteneur.

Voici une liste non-exhaustive:

- `name`
- `readonly`
- `disabled`
- `autocomplete`
- `autofocus` ([déconseillé](https://brucelawson.co.uk/2009/the-accessibility-of-html-5-autofocus/))
- `size`
- `maxlength`
- `pattern`

### DsfrMultiselect dans une iframe

**Important**

Si DsfrMultiselect est placé dans une iframe, il n'aura pas accès aux clics exterieurs pour se fermer.

## 📡Évenements

`DsfrMultiselect` émet l'événement suivant :

| Nom                | type                     | Description                                  |
|--------------------|--------------------------|----------------------------------------------|
| `update:modelValue`| *`Array<(T \| string \| number)>`* | Est émis lorsque la valeur du select change. |

## 🧩 Slots

`DsfrMultiselect` permet les slots suivants :

| Nom                | props                                          | Description                                                             |
|--------------------|------------------------------------------------|-------------------------------------------------------------------------|
| `label`            |                                                | Permet de changer le label.                                             |
| `required-tip`     |                                                | Permet de changer le required-tip.                                      |
| `hint`             |                                                | Permet de changer le hint.                                              |
| `button-label`     |                                                | Permet de changer le label du bouton.                                   |
| `legend`           |                                                | Contenu de la légende du groupe d’options, rendu dans la `<legend>` (remplace la prop `legend`). |
| `checkbox-label`   | *`(props: { option: T \| string \| number })`* | Permet de changer le label des checkboxs.                               |
| `no-results`       |                                                | Permet de changer l'affichage lorsque la recherche donne aucun élément. |

## 📝 Exemples

### Exemple Basique

DsfrMultiselectDemoSimple.vue :

```vue
<script setup lang="ts">
import { ref } from 'vue'

import { DsfrMultiselect } from '@gouvminint/vue-dsfr'

const options = [
  'Dupont',
  'Martin',
  'Durand',
  'Petit',
  'Lefevre',
]

const values = ref<string[]>([])
</script>

<template>
  <div class="flex flex-col">
    <div style="padding-left: 5rem; padding-right: 5rem">
      {{ values }}
      <DsfrMultiselect
        v-model="values"
        :options="options"
        search
        select-all
      />
    </div>
  </div>
</template>
```

### Exemple Complexe

DsfrMultiselectDemoComplexe.vue :

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

import { DsfrMultiselect } from '@gouvminint/vue-dsfr'

const options = [
  {
    nom: 'Dupont',
    prenom: 'Marie',
    age: 28,
  },
  {
    nom: 'Martin',
    prenom: 'Paul',
    age: 34,
  },
  {
    nom: 'Durand',
    prenom: 'Lucie',
    age: 22,
  },
  {
    nom: 'Petit',
    prenom: 'Julien',
    age: 45,
  },
  {
    nom: 'Lefevre',
    prenom: 'Elise',
    age: 30,
  },
]

const values = ref<string[]>([])

const buttonLabel = computed(() => {
  const nbElements = values.value.length
  if (nbElements === 0) {
    return '0 option'
  }
  return `${nbElements} option${nbElements > 1 ? 's' : ''}`
})

const errorMessage = computed(() => values.value.length ? '' : 'Érreur')
</script>

<template>
  <div class="flex flex-col">
    <div style="padding-left: 5rem; padding-right: 5rem">
      {{ values }}
      <DsfrMultiselect
        v-model="values"
        :options="options"
        :button-label="buttonLabel"
        legend="DsfrMultiselect"
        search
        select-all
        :error-message="errorMessage"
        id-key="nom"
        :filtering-keys="['nom', 'prenom']"
      >
        <template #label>
          DsfrMultiselect exemple
        </template>
        <template #checkbox-label="{ option }">
          {{ option.nom }} - {{ option.prenom }} {{ option.age }}
        </template>
      </DsfrMultiselect>
    </div>
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrMultiselect.types.ts :

```ts
export type DsfrMultiSelectProps<T> = {
  modelValue: (string | number)[]
  options: T[]
  label: string
  labelVisible?: boolean
  labelClass?: string
  hint?: string
  legend?: string
  /** Description du groupe d’options, affichée sous la légende (nécessite une légende) */
  legendHint?: string
  /** Affiche la légende à l’écran (sinon, elle n’est lue que par les technologies d’assistance) */
  legendVisible?: boolean
  /** Affiche la description du groupe à l’écran (sinon, elle n’est lue que par les technologies d’assistance) */
  legendHintVisible?: boolean
  /** Classe(s) du conteneur `div.fr-select-group` */
  wrapperClass?: string
  errorMessage?: string
  successMessage?: string
  buttonLabel?: string
  id?: string
  selectAll?: boolean
  search?: boolean
  selectAllLabel?: [string, string]
  idKey?: keyof {
    [K in keyof T as T[K] extends string | number ? K : never]: T[K];
  }
  labelKey?: keyof {
    [K in keyof T as T[K] extends string | number ? K : never]: T[K];
  }
  filteringKeys?: (keyof T)[]
  maxOverflowHeight?: CSSStyleDeclaration['maxHeight']
}
```
