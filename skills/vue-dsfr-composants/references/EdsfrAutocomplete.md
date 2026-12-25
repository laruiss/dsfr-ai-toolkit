> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Champ avec suggestions - `EdsfrAutocomplete`

**Composant complémentaire (hors DSFR)**
Ce composant est un complément de VueDsfr : il **ne fait pas partie du DSFR**, qui ne propose pas de champ d’autocomplétion. Il reprend les styles et les règles d’accessibilité du DSFR, mais ne doit pas être présenté comme un composant officiel. Voir la [règle de préfixe `Edsfr`](https://vue-ds.fr/guide/guide-contributeur#prefixe-des-composants).

## 🌟 Introduction

`EdsfrAutocomplete` est un champ texte qui propose des suggestions pendant la saisie : une commune, une adresse, un organisme… L’utilisateur peut choisir une suggestion, ou garder le texte qu’il a saisi : **les suggestions ne sont pas imposées**.

Quand l’utilisateur choisit une suggestion, le composant donne accès à l’**objet complet** (code INSEE, coordonnées…), et pas seulement au texte affiché.

Pour choisir parmi une liste fermée d’options, utilisez plutôt [`DsfrSelect`](./DsfrSelect.md) ou [`DsfrMultiselect`](./DsfrMultiselect.md).

La story sur le champ avec suggestions sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-compl%C3%A9mentaires-edsfrautocomplete--docs)

## 📐 Structure

Le composant suit le [motif combobox de l’APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) (ARIA Authoring Practices Guide), avec une liste de suggestions et une sélection manuelle :

- un champ DSFR (`DsfrInputGroup` et `DsfrInput`) qui porte `role="combobox"` et garde le focus en permanence ;
- une liste `role="listbox"` sous le champ, dont l’option active est indiquée par `aria-activedescendant` ;
- une zone d’annonce, lue par les lecteurs d’écran, qui indique le chargement et le nombre de suggestions.

Le composant n’effectue aucune recherche : il affiche les `options` que lui fournit le parent. Pour les charger depuis une API, utilisez le composable [`useAutocompleteSearch`](https://vue-ds.fr/composables/useAutocompleteSearch), qui gère le délai de saisie, l’annulation et les réponses arrivées dans le désordre. La [recette sur l’autocomplétion](https://vue-ds.fr/recettes/autocompletion) montre comment les utiliser ensemble.

## 🛠️ Props

| Nom            | Type                          | Par défaut                       | Description |
|----------------|-------------------------------|----------------------------------|-------------|
| `options`      | `T[]`                         | `[]`                             | Suggestions à proposer. |
| `optionLabel`  | `(option: T) => string`       | `String(option)`                 | Texte d’une suggestion, affiché dans la liste et inséré dans le champ à la sélection. Il doit rester recherchable (voir ci-dessous). |
| `loading`      | `boolean`                     | `false`                          | Indique que les suggestions sont en cours de chargement. |
| `minLength`    | `number`                      | `1`                              | Nombre minimal de caractères à partir duquel les annonces sont faites. À aligner sur l’option `minLength` de `useAutocompleteSearch`. |
| `label`        | `string`                      | `''`                             | Libellé du champ. |
| `labelVisible` | `boolean`                     | `false`                          | Affiche le libellé (sinon, il n’est lisible que par les technologies d’assistance). |
| `hint`         | `string`                      | `undefined`                      | Texte d’aide sous le libellé. |
| `errorMessage` | `string \| string[]`          | `undefined`                      | Message(s) d’erreur, qui mettent le champ en erreur. |
| `validMessage` | `string \| string[]`          | `undefined`                      | Message(s) de succès, qui mettent le champ en succès. |
| `id`           | `string`                      | identifiant aléatoire            | Identifiant du champ. |
| `wrapperClass` | `string`                      | `undefined`                      | Classe(s) du conteneur `fr-input-group`. |
| `loadingText`  | `string`                      | `'Chargement…'`                  | Annonce pendant le chargement. |
| `noResultText` | `string`                      | `'Aucune suggestion'`            | Annonce quand aucune suggestion ne correspond. |
| `resultsText`  | `(count: number) => string`   | `'1 suggestion'`, `'N suggestions'` | Annonce du nombre de suggestions. |

Les autres attributs (`placeholder`, `name`, `disabled`, `required`…) sont appliqués au champ. `autocomplete="off"` est appliqué par défaut, pour que les suggestions du navigateur ne recouvrent pas la liste.

**Un libellé recherchable**
Après une sélection, le champ contient `optionLabel(option)`. Si l’utilisateur modifie ce texte, c’est lui qui sert à chercher de nouvelles suggestions. Gardez donc un libellé que la recherche sait retrouver, comme le nom d’une commune, et affichez les détails (code postal, département…) avec le slot `option`. Avec un libellé comme « Pau (64000) », la recherche de « Pau (6400 » ne trouverait rien.

## 🔄 Modèles

| Nom                 | Type         | Description |
|---------------------|--------------|-------------|
| `v-model`           | `string`     | Texte du champ : texte libre, ou libellé de la suggestion choisie. |
| `v-model:selection` | `T \| null`  | Suggestion choisie. Elle repasse à `null` dès que le texte ne correspond plus à son libellé, par exemple quand l’utilisateur le modifie. |

## 📡 Événements

| Nom      | Paramètres  | Description |
|----------|-------------|-------------|
| `select` | `option: T` | Émis quand l’utilisateur choisit une suggestion, avec la suggestion complète. |

## 🧩 Slots

| Nom      | Props                                               | Description |
|----------|-----------------------------------------------------|-------------|
| `option` | `{ option: T, index: number, active: boolean }`     | Contenu d’une suggestion dans la liste. Le texte inséré dans le champ reste `optionLabel(option)`. |

## ⌨️ Clavier et souris

| Action                  | Comportement |
|-------------------------|--------------|
| Saisie                  | Met à jour `v-model`. La liste s’ouvre dès qu’il y a des suggestions, sans option active. |
| <kbd>↓</kbd> / <kbd>↑</kbd> | Ouvre la liste si besoin, puis active l’option suivante ou précédente, en boucle. Le focus reste dans le champ. |
| <kbd>Entrée</kbd>       | Avec une option active : la sélectionne. Sans option active : n’est pas interceptée, le formulaire peut être envoyé. |
| <kbd>Échap</kbd>        | Ferme la liste, sans vider le champ. |
| <kbd>Tab</kbd>          | Ferme la liste sans sélectionner, et passe au champ suivant. |
| Clic sur une suggestion | La sélectionne, sans faire perdre le focus au champ. |

Après une sélection, la liste reste fermée jusqu’à la prochaine saisie.

## 📝 Exemples

### Suggestions sous forme de chaînes

Code de la démo :

```vue
<script lang="ts" setup>
import { computed, ref } from 'vue'

import { EdsfrAutocomplete } from '@gouvminint/vue-dsfr'

const fruits = ['Abricot', 'Ananas', 'Banane', 'Cerise', 'Citron', 'Clémentine', 'Figue', 'Fraise', 'Framboise', 'Kiwi', 'Mangue', 'Melon', 'Orange', 'Pamplemousse', 'Pêche', 'Poire', 'Pomme', 'Prune', 'Raisin']

const fruit = ref('')

// Filtrage local : un simple `computed` suffit
const suggestions = computed(() => {
  const query = fruit.value.toLocaleLowerCase()
  return query ? fruits.filter(name => name.toLocaleLowerCase().includes(query)) : []
})
</script>

<template>
  <EdsfrAutocomplete
    v-model="fruit"
    :options="suggestions"
    label="Fruit"
    label-visible
    hint="Choisissez un fruit dans la liste, ou saisissez-en un autre"
  />
  <p class="fr-mt-2w">
    Texte saisi&nbsp;: <strong>{{ fruit }}</strong>
  </p>
</template>
```

### Suggestions sous forme d’objets

La commune choisie est récupérée avec `v-model:selection` : elle disparaît dès que l’utilisateur modifie le texte.

Code de la démo :

```vue
<script lang="ts" setup>
import { computed, ref } from 'vue'

import { DsfrTag } from '@gouvminint/vue-dsfr'
import { EdsfrAutocomplete } from '@gouvminint/vue-dsfr'

interface Commune {
  nom: string
  code: string
  codesPostaux: string[]
}

// Extrait de l’API https://geo.api.gouv.fr/communes, pour une démo sans appel réseau
const communes: Commune[] = [
  { nom: 'Paars', code: '02581', codesPostaux: ['02220'] },
  { nom: 'Pantin', code: '93055', codesPostaux: ['93500'] },
  { nom: 'Paris', code: '75056', codesPostaux: ['75001'] },
  { nom: 'Pau', code: '64445', codesPostaux: ['64000'] },
  { nom: 'Pessac', code: '33318', codesPostaux: ['33600'] },
]

const MIN_LENGTH = 2

const query = ref('')
// Commune choisie : repasse à `null` dès que le texte du champ est modifié
const commune = ref<Commune | null>(null)

const suggestions = computed(() => {
  const text = query.value.toLocaleLowerCase()
  return text.length >= MIN_LENGTH ? communes.filter(({ nom }) => nom.toLocaleLowerCase().includes(text)) : []
})

// Libellé court et recherchable : si l’utilisateur modifie le texte après une sélection,
// la recherche porte encore sur un nom de commune. Le code postal est affiché par le slot `option`.
const communeLabel = (option: Commune) => option.nom
</script>

<template>
  <p v-if="commune">
    <DsfrTag
      :label="`${commune.nom} (code INSEE ${commune.code})`"
      :link="`?code=${commune.code}`"
    />
  </p>
  <EdsfrAutocomplete
    v-model="query"
    v-model:selection="commune"
    :options="suggestions"
    :option-label="communeLabel"
    :min-length="MIN_LENGTH"
    label="Commune"
    label-visible
    hint="Par exemple&nbsp;: Pau"
  >
    <template #option="{ option }">
      <strong>{{ option.nom }}</strong> {{ option.codesPostaux[0] }}
    </template>
  </EdsfrAutocomplete>
</template>
```

## ⚙️ Code source du composant

EdsfrAutocomplete.types.ts :

```ts
export interface EdsfrAutocompleteProps<T> {
  /** Suggestions à proposer, fournies par le parent (par exemple avec `useAutocompleteSearch`) */
  options?: T[]
  /**
   * Texte d’une suggestion, affiché dans la liste et inséré dans le champ à la sélection.
   * Par défaut : `String(option)`
   */
  optionLabel?: (option: T) => string
  /** Indique que les suggestions sont en cours de chargement */
  loading?: boolean
  /**
   * Nombre minimal de caractères à partir duquel les annonces (chargement, nombre de suggestions,
   * absence de suggestion) sont faites. À aligner sur l’option `minLength` de `useAutocompleteSearch`.
   * Par défaut : 1
   */
  minLength?: number
  /** Identifiant du champ */
  id?: string
  /** Libellé du champ */
  label?: string
  /** Affiche le libellé (sinon, il n’est lisible que par les technologies d’assistance) */
  labelVisible?: boolean
  /** Texte d’aide sous le libellé */
  hint?: string
  /** Message(s) d’erreur, qui mettent le champ en erreur */
  errorMessage?: string | string[]
  /** Message(s) de succès, qui mettent le champ en succès */
  validMessage?: string | string[]
  /** Classe(s) du conteneur `fr-input-group` */
  wrapperClass?: string
  /** Annonce pendant le chargement. Par défaut : « Chargement… » */
  loadingText?: string
  /** Annonce quand aucune suggestion ne correspond. Par défaut : « Aucune suggestion » */
  noResultText?: string
  /** Annonce du nombre de suggestions. Par défaut : « 1 suggestion », « N suggestions » */
  resultsText?: (count: number) => string
}
```
