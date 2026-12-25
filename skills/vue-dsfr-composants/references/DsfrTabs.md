> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Onglets - `DsfrTabs`

## 🌟 Introduction

Le composant onglet permet aux utilisateurs de naviguer dans différentes sections de contenu au sein d’une même page.

Le système d'onglet aide à regrouper différents contenus dans un espace limité et permet de diviser un contenu dense en sections accessibles individuellement afin de faciliter la lecture pour l'utilisateur.

🏅 La documentation sur les onglets sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/onglet/)

La story sur les onglets sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrtabs--docs)

## 📐 Structure

Chaque onglet se compose des éléments suivants :

- un icône à gauche du titre - optionnel.
- un titre cliquable - obligatoire ( permet d’afficher la zone de contenu qui lui est associée).

Si le nombre d’onglets dépasse la largeur du container, un scroll horizontal permet de naviguer entre les différents onglets.

## 🛠️ Props

| Nom                  | Type                      | Défaut       | Obligatoire | Description                                                |
|----------------------|---------------------------|--------------|-------------|------------------------------------------------------------|
| `tabContents`          | `string[]`                   | `[]`   |             | Contenus (simples) des onglets.                                      |
| `modelValue` | `number`                  | `0`          |             | Index de l'onglet sélectionné au chargement (*existe depuis VueDsfr v6.0.0*).               |
| `tabTitles`            | `string[]`                   | `[]`   |             | Titres des onglets avec les id des panneaux et onglets associés. |

## 📡Événements

|  nom                   |   donnée (*payload*) | détail de la donnée
| ---------------------- |  ---------            | --- |
| `'update:modelValue'` |       *`number`*       | Émis lorsqu'un onglet est sélectionné. Envoyant l'index de l'onglet sélectionné. |

**Important**
Depuis la v6, le composant `DsfrTabs` déclarant la prop `modelValue` et émettant l’événement `update:modelValue`, il est recommandé d’utiliser la directive `v-model`. Elle contient l’index (commençant à 0) de l’onglet à afficher.

Aussi, plus besoin, depuis la v6, d’utiliser le composable `useTabs()`. Cf. les exemples ci-dessous.

## 🧩 Slots

| Nom          | Description                                                        |
|--------------|--------------------------------------------------------------------|
| `tab-items`    | Slot nommé pour insérer des titres d’onglets personnalisés. Si rempli, la prop `tabTitles` n’a aucun effet. |
| `default`      | Slot par défaut pour le contenu des onglets.                       |

## L es méthodes exposées

- `DsfrTabs#renderTabs()`: permet de forcer le recalcul de la hauteur de l’onglet

**Important depuis la v6**

Méthodes supprimées :

- `DsfrTabs#selectFirst()` : permet de sélectionner le premier onglet (raccourci de `selectIndex(0)`)
- `DsfrTabs#selectLast()` : permet de sélectionner le dernier onglet (raccourci de `selectIndex(tabs.length - 1)`)
- `DsfrTabs#selectIndex(index: number)` : permet de sélectionner un onglet particulier

Ces méthodes n’existent plus, il faut désormais utiliser directement la *ref* utilisée dans le `v-model` de `DsfrTabs`.

Au lieu de :

```vue
<script lang="ts">
import { ref } from 'vue'

const tabs = ref<HTMLElement>()
const activeTab = ref(0)

// Quelque part dans le code :
tabs.value.selectFirst()
tabs.value.selectLast()
tabs.value.selectIndex(activeTab.value)

// (...)
</script>

<template>
  <!-- eslint-disable-next-line vue/no-unused-refs -->
  <DsfrTabs ref="tabs">
    <!-- (...) -->
  </DsfrTabs>
</template>
```

Utiliser :

```vue
<script lang="ts">
import { ref } from 'vue'

const activeTab = ref(0)
// Quelque part dans le code :
activeTab.value = 0 // active le premier onglet
activeTab.value = n // active l’onglet n
activeTab.value = tabTitles.length - 1 // active le dernier onglet

// (...)
</script>

<template>
  <DsfrTabs v-model="activeTab">
    <!-- (...) -->
  </DsfrTabs>
</template>
```

## 📝 Exemples

1. **Onglets Simples :**

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrTabs } from '@gouvminint/vue-dsfr'

const tabListName = 'Liste d’onglet'
const title1 = 'Titre 1'
const tabTitles = [
  { title: title1, icon: 'ri-checkbox-circle-line' },
  { title: 'Titre 2', icon: 'ri-checkbox-circle-line' },
  { title: 'Titre 3', icon: 'ri-checkbox-circle-line' },
  { title: 'Titre 4', icon: 'ri-checkbox-circle-line' },
]
const tabContents = [
  'Contenu 1 avec seulement des strings',
  'Contenu 2 avec seulement des strings',
  'Contenu 3 avec seulement des strings',
  'Contenu 4 avec seulement des strings',
]
const activeTab = ref(0)
</script>

<template>
  <div class="fr-container fr-my-2w">
    <DsfrTabs
      v-model="activeTab"
      :tab-list-name="tabListName"
      :tab-titles="tabTitles"
      :tab-contents="tabContents"
    />
  </div>
</template>
```

2. **Onglets Complexes :**

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrButton } from '@gouvminint/vue-dsfr'
import { DsfrTabContent } from '@gouvminint/vue-dsfr'
import { DsfrTabItem } from '@gouvminint/vue-dsfr'
import { DsfrTabs } from '@gouvminint/vue-dsfr'

const tabListName = 'Liste d’onglet'
const title1 = 'Titre 1'
const tabTitles = [
  { title: title1, icon: 'ri-checkbox-circle-line', tabId: 'tab-0', panelId: 'tab-content-0' },
  { title: 'Titre 2', icon: 'ri-checkbox-circle-line', tabId: 'tab-1', panelId: 'tab-content-1' },
  { title: 'Titre 3', icon: 'ri-checkbox-circle-line', tabId: 'tab-2', panelId: 'tab-content-2' },
  { title: 'Titre 4', icon: 'ri-checkbox-circle-line', tabId: 'tab-3', panelId: 'tab-content-3' },
]

const activeTab = ref(0)
const selectPrevious = async () => {
  const newIndex = activeTab.value === 0 ? tabTitles.length - 1 : activeTab.value - 1
  activeTab.value = newIndex
}
const selectNext = async () => {
  const newIndex = activeTab.value === tabTitles.length - 1 ? 0 : activeTab.value + 1
  activeTab.value = newIndex
}
const selectFirst = async () => {
  activeTab.value = 0
}
const selectLast = async () => {
  activeTab.value = tabTitles.length - 1
}
</script>

<template>
  <div class="fr-container fr-my-2w">
    <DsfrTabs
      v-model="activeTab"
      :tab-list-name="tabListName"
    >
      <template #tab-items>
        <DsfrTabItem
          v-for="(tab, index) of tabTitles"
          :key="tab.tabId"
          :tab-id="tab.tabId"
          :panel-id="tab.panelId"
          :icon="tab.icon"
          @click="activeTab = index"
          @next="selectNext()"
          @previous="selectPrevious()"
          @first="selectFirst()"
          @last="selectLast()"
        >
          {{ tab.title }}
        </DsfrTabItem>
      </template>
      <DsfrTabContent
        panel-id="tab-content-0"
        tab-id="tab-0"
      >
        <div>Contenu 1 avec d'<em>autres composants</em></div>
      </DsfrTabContent>

      <DsfrTabContent
        panel-id="tab-content-1"
        tab-id="tab-1"
      >
        <div>Contenu 2 avec d'<strong>autres composants</strong></div>
      </DsfrTabContent>

      <DsfrTabContent
        panel-id="tab-content-2"
        tab-id="tab-2"
      >
        <div>Contenu 3 avec d'<em><strong>autres composants</strong></em></div>
      </DsfrTabContent>

      <DsfrTabContent
        panel-id="tab-content-3"
        tab-id="tab-3"
      >
        <div>
          <p>Contenu 4 avec beaucoup de contenus</p>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae fugit sit et eos a officiis adipisci nulla repellat cupiditate? Assumenda, explicabo ullam laboriosam ex sit corporis enim illum a itaque.</p>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quasi animi quis quos consectetur alias delectus recusandae sunt quisquam incidunt provident quidem, at voluptatibus id, molestias et? Temporibus perspiciatis aut voluptates.</p>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quibusdam obcaecati at delectus iusto possimus! Molestiae, iusto veritatis. Nostrum magni officiis autem, in ullam aliquid, mollitia, commodi architecto vitae omnis vero.</p>
        </div>
      </DsfrTabContent>
    </DsfrTabs>
    <div style="display: flex; gap: 1rem; margin-block: 1rem;">
      <DsfrButton
        label="Activer le 1er onglet"
        :disabled="activeTab === 0"
        @click="activeTab = 0"
      />
      <DsfrButton
        label="Activer le 2è onglet"
        :disabled="activeTab === 1"
        @click="activeTab = 1"
      />
      <DsfrButton
        label="Activer le 3è onglet"
        :disabled="activeTab === 2"
        @click="activeTab = 2"
      />
      <DsfrButton
        label="Activer le dernier onglet"
        :disabled="activeTab === tabTitles.length - 1"
        @click="activeTab = tabTitles.length - 1"
      />
    </div>
  </div>
</template>
```

## ⚙️ Code source des composants

DsfrTabs.types.ts :

```ts
export type DsfrTabItemProps = {
  panelId: string
  tabId: string
  icon?: string
}

export type DsfrTabContentProps = {
  panelId: string
  tabId: string
}

export type DsfrTabsProps = {
  modelValue: number
  tabListName: string
  tabTitles?: (Partial<DsfrTabItemProps> & { title: string })[]
  tabContents?: string[]
}
```

injection-key.ts :

```ts
import type { InjectionKey, Ref } from 'vue'

type RegisterTab = (title: Ref<string>) => {
  isVisible: Ref<boolean>
  asc?: Ref<boolean>
}

export const registerTabKey: InjectionKey<RegisterTab> = Symbol('tabs')
```
