> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# `useAutocompleteSearch`

Ce composable charge les suggestions d’un champ d’autocomplétion à partir du texte saisi. Il est conçu pour [`EdsfrAutocomplete`](../../vue-dsfr-composants/references/EdsfrAutocomplete.md), mais fonctionne avec n’importe quel champ.

Il règle trois problèmes qu’il est facile d’oublier :

- **Trop d’appels** : la recherche n’est lancée qu’après un délai sans saisie (`debounce`), et seulement à partir d’un nombre minimal de caractères (`minLength`).
- **Requêtes inutiles** : la recherche précédente est annulée par un `AbortSignal` dès que le texte change.
- **Réponses dans le désordre** : si la réponse pour « Pa » arrive après celle pour « Pau », elle est ignorée. Les suggestions affichées correspondent toujours à la recherche la plus récente, même si la fonction de recherche ne tient pas compte du signal.

La [recette sur l’autocomplétion](https://vue-ds.fr/recettes/autocompletion) montre comment l’utiliser avec `EdsfrAutocomplete` et l’API des communes, et explique ces problèmes en détail.

## Utilisation

```ts
import { ref } from 'vue'
import { useAutocompleteSearch } from '@gouvminint/vue-dsfr'

const query = ref('')

const { options, loading, error } = useAutocompleteSearch(
  query,
  (text, signal) => fetch(`https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(text)}`, { signal })
    .then(response => response.json()),
  { debounce: 300, minLength: 2 },
)
```

## Paramètres

| Nom                 | Type                                                            | Par défaut | Description |
|---------------------|-----------------------------------------------------------------|------------|-------------|
| `query`             | `MaybeRefOrGetter<string>`                                      |            | Texte saisi : une `ref`, une `ref` calculée ou une fonction. |
| `search`            | `(query: string, signal: AbortSignal) => T[] \| Promise<T[]>`   |            | Fonction de recherche. Transmettez `signal` à `fetch` pour annuler les requêtes devenues inutiles. Elle peut renvoyer directement un tableau pour filtrer des données locales. |
| `options.debounce`  | `number`                                                        | `300`      | Délai sans saisie avant de lancer la recherche, en millisecondes. |
| `options.minLength` | `number`                                                        | `2`        | Nombre minimal de caractères pour lancer une recherche. En dessous, les suggestions sont vidées. |

## Valeur renvoyée

| Nom       | Type                   | Description |
|-----------|------------------------|-------------|
| `options` | `ComputedRef<T[]>`     | Suggestions de la recherche la plus récente. Vide en dessous de `minLength` ou après une erreur. |
| `loading` | `ComputedRef<boolean>` | Vrai dès que le texte change et atteint `minLength`, délai compris, jusqu’à la fin de la recherche la plus récente. |
| `error`   | `ComputedRef<unknown>` | Erreur de la recherche la plus récente, ou `null`. Une annulation n’est jamais considérée comme une erreur. |

La recherche en cours est annulée quand le composant qui utilise le composable est démonté.

**Avec `EdsfrAutocomplete`**
Donnez la même valeur à `minLength` ici et sur le composant : c’est ce qui lui permet de distinguer un texte trop court d’une recherche sans résultat, et donc d’annoncer « Aucune suggestion » au bon moment.

## Démo

La recherche de la démo est simulée : elle répond après un délai aléatoire, pour que les réponses arrivent parfois dans le désordre.

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrInputGroup } from '@gouvminint/vue-dsfr'
import { useAutocompleteSearch } from '@gouvminint/vue-dsfr'

const fruits = ['Abricot', 'Ananas', 'Banane', 'Cerise', 'Citron', 'Clémentine', 'Figue', 'Fraise', 'Framboise', 'Kiwi', 'Mangue', 'Melon', 'Mûre', 'Orange', 'Pamplemousse', 'Pêche', 'Poire', 'Pomme', 'Prune', 'Raisin']

/**
 * Recherche simulée : répond après un délai aléatoire, pour que les réponses arrivent
 * parfois dans le désordre, et respecte le signal d’annulation comme le ferait `fetch`.
 */
function searchFruits (query: string, signal: AbortSignal): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      const normalizedQuery = query.toLocaleLowerCase()
      resolve(fruits.filter(fruit => fruit.toLocaleLowerCase().includes(normalizedQuery)))
    }, 200 + Math.random() * 800)
    signal.addEventListener('abort', () => {
      clearTimeout(timeout)
      reject(new DOMException('Recherche annulée', 'AbortError'))
    })
  })
}

const query = ref('')
const { options, loading, error } = useAutocompleteSearch(query, searchFruits, { debounce: 300, minLength: 2 })
</script>

<template>
  <div>
    <DsfrInputGroup
      v-model="query"
      label="Fruit"
      label-visible
      hint="Saisissez au moins 2 caractères"
    />
    <p
      v-if="loading"
      class="fr-text--sm"
    >
      Chargement…
    </p>
    <p
      v-else-if="error"
      class="fr-error-text"
    >
      La recherche a échoué.
    </p>
    <ul v-else-if="options.length">
      <li
        v-for="fruit of options"
        :key="fruit"
      >
        {{ fruit }}
      </li>
    </ul>
    <p
      v-else-if="query.length >= 2"
      class="fr-text--sm"
    >
      Aucun fruit ne correspond.
    </p>
  </div>
</template>
```

useAutocompleteSearch.ts :

```ts
import type { ComputedRef, MaybeRefOrGetter } from 'vue'

import { computed, onScopeDispose, ref, shallowRef, toValue, watch } from 'vue'

/**
 * Fonction de recherche des suggestions.
 *
 * Elle reçoit le texte saisi et un `AbortSignal`, annulé quand une recherche plus récente démarre :
 * le transmettre à `fetch` évite de terminer des requêtes devenues inutiles.
 * Elle peut renvoyer directement un tableau, pour filtrer des suggestions locales.
 */
export type AutocompleteSearchFunction<T> = (query: string, signal: AbortSignal) => T[] | Promise<T[]>

export interface UseAutocompleteSearchOptions {
  /** Délai sans saisie avant de lancer la recherche, en millisecondes (300 par défaut) */
  debounce?: number
  /** Nombre minimal de caractères pour lancer une recherche (2 par défaut) */
  minLength?: number
}

export interface UseAutocompleteSearchReturn<T> {
  /** Suggestions de la recherche la plus récente */
  options: ComputedRef<T[]>
  /** Vrai pendant le délai de saisie et pendant la recherche la plus récente */
  loading: ComputedRef<boolean>
  /** Erreur de la recherche la plus récente, ou `null` */
  error: ComputedRef<unknown>
}

function isAbortError (error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'name' in error && error.name === 'AbortError'
}

/**
 * Charge les suggestions d’un champ d’autocomplétion (`EdsfrAutocomplete`) à partir du texte saisi.
 *
 * - attend `debounce` ms sans saisie avant d’appeler `search` ;
 * - n’appelle pas `search` pour un texte de moins de `minLength` caractères ;
 * - annule la recherche précédente (`AbortSignal`) et ignore sa réponse, même si `search`
 *   ne tient pas compte du signal : une réponse arrivée en retard ne remplace jamais
 *   les suggestions d’une recherche plus récente.
 *
 * @param query - Texte saisi (`ref`, `ref` calculée ou fonction)
 * @param search - Fonction de recherche des suggestions
 * @param options - Délai de saisie et longueur minimale
 * @param options.debounce - Délai sans saisie avant de lancer la recherche, en millisecondes (300 par défaut)
 * @param options.minLength - Nombre minimal de caractères pour lancer une recherche (2 par défaut)
 */
export function useAutocompleteSearch<T> (
  query: MaybeRefOrGetter<string>,
  search: AutocompleteSearchFunction<T>,
  { debounce = 300, minLength = 2 }: UseAutocompleteSearchOptions = {},
): UseAutocompleteSearchReturn<T> {
  const options = shallowRef<T[]>([])
  const loading = ref(false)
  const error = shallowRef<unknown>(null)

  let timer: ReturnType<typeof setTimeout> | undefined
  let controller: AbortController | undefined
  // Numéro de la recherche la plus récente : une réponse dont le numéro diffère est obsolète
  let latestSearchId = 0

  function cancelPendingSearch () {
    clearTimeout(timer)
    timer = undefined
    controller?.abort()
    controller = undefined
    latestSearchId++
  }

  async function runSearch (text: string) {
    const searchId = latestSearchId
    controller = new AbortController()
    try {
      const results = await search(text, controller.signal)
      if (searchId === latestSearchId) {
        options.value = results
      }
    } catch (searchError) {
      if (searchId === latestSearchId && !isAbortError(searchError)) {
        options.value = []
        error.value = searchError
      }
    } finally {
      if (searchId === latestSearchId) {
        loading.value = false
      }
    }
  }

  watch(() => toValue(query), (text) => {
    cancelPendingSearch()

    if (text.length < minLength) {
      options.value = []
      loading.value = false
      error.value = null
      return
    }

    // Le chargement commence dès la saisie : pendant le délai, il ne faut pas
    // annoncer « Aucune suggestion » alors que la recherche n’a pas encore eu lieu.
    loading.value = true
    error.value = null
    timer = setTimeout(runSearch, debounce, text)
  }, { immediate: true })

  onScopeDispose(() => {
    cancelPendingSearch()
    loading.value = false
  })

  return {
    options: computed(() => options.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
  }
}
```
