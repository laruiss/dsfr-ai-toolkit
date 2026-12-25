> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Tableau - `DsfrDataTable`

## 🌟 Introduction

Le composant `DsfrDataTable` est un élément puissant et polyvalent pour afficher des données sous forme de tableaux dans vos applications Vue avec une intégration facile du **tri** et de la **pagination**, entre autres.
Il a été enrichi pour remplacer complètement DsfrTable (qui n’est plus maintenu mais toujours présent dans la bibliothèque) et pour répondre à la version [1.14.3 du DSFR](https://github.com/GouvernementFR/dsfr/releases/tag/v1.14.3).  Utilisant une combinaison de slots, de props, et d'événements personnalisés, ce composant offre une grande flexibilité.

**Prudence**

Ce composant est complexe. Son API ne devrait pas changer, elle devrait s’étoffer dans les prochaines semaines ou les prochains mois.

Si vous avez des propositions, veuillez lancer une [**discussion**](https://github.com/dnum-mi/vue-dsfr/discussions) avant d’ouvrir une issue.

**Vous passez de la version 8 à la version 9 ?**

L’identification des lignes (`rowKey`), et donc les valeurs de la sélection, la copie des cellules au clavier et le slot `#cell` ont changé. Consultez la [migration vers 9.x](https://vue-ds.fr/guide/migrations#migration-vers-9-x-depuis-8-x).

🏅 La documentation sur le tableau sur le [DSFR](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tableau/)

La story sur le tableau de données sur le storybook de [VueDsfr](https://storybook.vue-ds.fr/?path=/docs/composants-dsfrdatatable--docs)

## 📐 Structure

Le composant `DsfrDataTable` s'utilise pour afficher des données structurées sous forme de tableau. Il prend en charge le tri des colonnes, la pagination des lignes, et l'ajout de boutons ou d'icônes pour effectuer des actions spécifiques sur les données.

Rappel de la structure du tableau DSFR : ce qui concerne la sélection se trouve au dessus du tableau. Les informations concernant le tableau complet, la pagination et les actions globales se trouvent en dessous du tableau.

### Accessibilité

Le composant gère automatiquement l'attribut `aria-sort` sur les en-têtes de colonnes triables :
- `aria-sort="ascending"` pour une colonne triée en ordre croissant
- `aria-sort="descending"` pour une colonne triée en ordre décroissant
- `aria-sort="none"` pour les colonnes triables non actuellement triées
- Pas d'attribut `aria-sort` pour les colonnes non triables

Cela permet aux lecteurs d'écran d'annoncer correctement l'état de tri de chaque colonne aux utilisateurs.

La copie de cellule au clavier (`Ctrl+C`/`Cmd+C`) est désactivée par défaut : les cellules ne sont pas focusables (pas de `tabindex`), pour éviter d'ajouter un arrêt de tabulation par cellule sur un grand tableau. Activez la prop `copyableCells` pour la rendre focusable et copiable ; un `title` indique alors le raccourci disponible.

## 🛠️Props

| Nom               | Type                                           | Défaut    | Obligatoire | Description                                                                                         |
|-------------------|------------------------------------------------|-----------|-------------|-----------------------------------------------------------------------------------------------------|
| `id`                        | `string`                                             | `undefined`              |             | Identifiant unique du tableau.                                                                                                               |
| `title`                     | `string`                                            |                          | ✅          | Titre du tableau.                                                                                                                         |
| `headersRow`                | `Array<string \| DsfrDataTableHeaderCellObject>`     | `[]`                     |             | Les en-têtes de votre tableau. Peut être remplacé par le slot `thead`. Mutuellement exclusif avec `columns` : fournir les deux en même temps lève une erreur. |
| `columns`                   | `Array<DsfrDataTableColumn>`                         | `undefined`              |             | Tableau de colonnes définissant pour chacune : la clé (optionnelle), le libellé, les attributs HTML (optionnels), si la colonne est fixe (`fixed`: `true` ou `sm`, `md`, `lg`) et si les cellules doivent être des en-têtes de ligne. Mutuellement exclusif avec `headersRow`. |
| `rows`                      | `T[]`                                                | `[]`                     |             | Les données de chaque rangée dans le tableau.                                                                                                |
| `rowKey`                    | `string \| number`                                   | `undefined`              |             | Clé de la colonne dont la valeur identifie chaque ligne (par exemple `'id'`). Cette valeur sert de clé Vue et d’attribut `data-row-key` à la ligne, et c’est elle que contient `selection`. Pour des lignes-tableaux avec des en-têtes en chaînes, les clés de colonnes sont des nombres : écrivez `:row-key="0"`, pas `row-key="0"`. Sans `rowKey`, ou si aucune colonne ne correspond, la ligne est identifiée par sa position (`'row-0'`, `'row-1'`…). |
| `topActionsRow`             | `string[]`                                           | `undefined`              |             | Actions affichées en haut du tableau.                                                                                                        |
| `bottomActionsRow`          | `string[]`                                           | `undefined`              |             | Actions affichées en bas du tableau.                                                                                                        |
| `selectableRows`            | `boolean`                                            | `false`                  |             | Si `true`, permet la sélection des lignes via des cases à cocher.                                                                            |
| `sortableRows`              | `boolean \| string[]`                                | `false`                  |             | Si `true`, permet le tri des lignes selon chaque colonne du header. Peut être un tableau de clés pour spécifier les colonnes triables.      |
| `sorted`                    | `string`                                             | `undefined`              |             | Clé de la colonne actuellement triée.                                                                                                       |
| `sortFn`                    | `(a: T, b: T) => number`                             | `undefined`              |             | Fonction de tri personnalisée pour les lignes du tableau.                                                                                    |
| `manualSort`                | `boolean`                                            | `false`                  |             | Si `true`, désactive le tri local des lignes : `sortedBy`/`sortedDesc` et l'UI des en-têtes restent pilotables, mais `rows` est affiché tel quel. À utiliser quand le tri est délégué à une source externe (ex. tri appliqué côté serveur en pagination lazy). |
| `copyableCells`             | `boolean`                                            | `false`                  |             | Si `true`, rend les cellules focusables (`tabindex="0"`) et copiables avec `Ctrl+C`/`Cmd+C`. Désactivé par défaut pour ne pas ajouter d'arrêts de tabulation superflus. |
| `verticalBorders`           | `boolean`                                            | `false`                  |             | Si `true`, affiche des bordures verticales entre les colonnes.                                                                               |
| `bottomCaption`             | `boolean`                                            | `false`                  |             | Si `true`, affiche une légende en bas du tableau.                                                                                            |
| `noCaption`                 | `boolean`                                            | `false`                  |             | Si `true`, supprime la légende du tableau.                                                                                                   |
| `captionDetail`             | `string`                                             | `undefined`              |             | Détails supplémentaires pour la légende du tableau.                                                                                          |
| `multilineTable`            | `boolean`                                            | `false`                  |             | Si `true`, permet le contenu multi-lignes dans les cellules.                                                                                 |
| `noScroll`                  | `boolean`                                            | `false`                  |             | Si `true`, désactive le défilement horizontal du tableau.                                                                                    |
| `size`                      | `'sm' \| 'md' \| 'lg'`                               | `'md'`                   |             | Taille du tableau (petit, moyen, grand).                                                                                                     |
| `topBarDetail`         | `string`                                             | `undefined`              |             | Détails qui concernent uniquement la selection effectuée affichés dans la barre supérieure du tableau.                                                                                        |
| `topBarButtons`        | `(DsfrButtonProps & { tertiary?: undefined })[]`     | `undefined`              |             | Boutons d'action qui concernent uniquement la selection effectuée affichés dans la barre supérieure du tableau.                                                                                        |
| `topBarButtonsSize`    | `DsfrButtonGroupProps['size']`                       | `undefined`              |             | Taille des boutons de la barre supérieure.                                                                                                   |
| `pages`                     | `Page[]`                                             | `undefined`              |             | Liste des pages pour la pagination. Si non définie, les pages sont générées automatiquement.                                                 |
| `pagination`                | `boolean`                                            | `false`                  |             | Si `true`, active la pagination des lignes du tableau.                                                                                       |
| `paginationOptions`         | `number[]`                                           | `[5, 10, 20]`            |             | Options disponibles pour le nombre de lignes par page.                                                                                       |
| `paginationAriaLabel`       | `string`                                             | `undefined`              |             | Attribut aria-label pour la pagination.                                                                                                     |
| `paginationSelectLabel`     | `string`                                             | `undefined`              |             | Label pour le sélecteur de lignes par page.                                                                                                  |
| `currentPage`               | `number`                                             | `1`                      |             | Numéro de la page actuellement affichée.                                                                                                     |
| `rowsPerPage`               | `number`                                             | `10`                     |             | Nombre de lignes à afficher par page.                                                                                                        |
| `bottomActionBarClass`      | `string \| Record<string, boolean> \| Array<string \| Record<string, boolean>>` | `undefined` |             | Classe CSS pour la barre d'actions en bas du tableau.                                                                                        |
| `paginationWrapperClass`    | `string \| Record<string, boolean> \| Array<string \| Record<string, boolean>>` | `undefined` |             | Classe CSS pour l'élément englobant la pagination.                                                                                           |
| `tableBottomBarDetail`      | `string`                                             | `undefined`              |             | Détails qui concernent l'ensemble du tableau affichés dans la barre inférieure du tableau.                                                                                        |
| `tableBottomBarButtons`     | `DsfrButtonProps[]`                                  | `undefined`              |             | Boutons d'action qui concernent l'ensemble du tableau affichés dans la barre inférieure du tableau.                                                                                        |
| `tableBottomBarButtonsSize` | `DsfrButtonGroupProps['size']`                       | `undefined`              |             | Taille des boutons de la barre inférieure.                                                                                                   |

### Typage générique des lignes

`DsfrDataTable` est un composant générique (`generic="T"`) : le type `T` est déduit de la prop `rows` et propagé à `sortFn` et à la prop `row` du slot `cell`. Une `interface` métier est acceptée (inutile de la déclarer avec `type`), et aucun cast n’est nécessaire dans le slot :

```vue
<script setup lang="ts">
interface Demande {
  id: number
  nom: string
}

const demandes: Demande[] = [/* … */]
</script>

<template>
  <DsfrDataTable
    title="Demandes"
    :rows="demandes"
    :columns="[{ key: 'nom', label: 'Nom' }]"
    row-key="id"
  >
    <template #cell="{ row }">
      <!-- row est typé Demande -->
      <a :href="`/demandes/${row.id}`">{{ row.nom }}</a>
    </template>
  </DsfrDataTable>
</template>
```

## 📡 Events

| Nom                      | Payload                | Description                                                                                   |
|--------------------------|------------------------|-----------------------------------------------------------------------------------------------|
| `update:selection`       | `string[]`             | Émis lors du changement de la sélection de lignes. Utilisable avec `v-model:selection`.       |
| `update:current-page`    | `number`               | Émis lors du changement du numéro de page. Utilisable avec `v-model:currentPage`.             |
| `update:rows-per-page`   | `number`               | Émis lors du changement du nombre de lignes à afficher par page. Utilisable avec `v-model:rowsPerPage`. |
| `update:sorted-by`       | `string \| undefined`  | Émis lors du changement de l'identifiant de la colonne à trier. Utilisable avec `v-model:sortedBy`.    |
| `update:sorted-desc`     | `boolean`              | Émis lors du changement du sens de tri (ascendant/descendant). Utilisable avec `v-model:sortedDesc`.   |

### Utilisation de v-model

Vous pouvez utiliser `v-model` pour les propriétés suivantes :

```vue
<DsfrDataTable
  v-model:selection="selectedRows"
  v-model:current-page="pageNum"
  v-model:rows-per-page="itemsPerPage"
  v-model:sorted-by="sortColumn"
  v-model:sorted-desc="isDescending"
  :title="tableTitle"
  :headers-row="headers"
  :rows="data"
/>
```

## 🧩 Slots

### Structure du tableau

| Nom               | Scope        | Description                                                                                         |
|-------------------|--------------|-----------------------------------------------------------------------------------------------------|
| **`tableTopBar`** | | Remplace l'ensemble de la barre supérieure du tableau. Permet de personnaliser complètement la structure.    |
| **`tableTopBarDetail`** | | Détails/informations affichés en haut du tableau concernant la sélection effectuée.                |
| **`tableTopBarSearch`** | | Zone pour ajouter un composant de recherche dans la barre supérieure.                             |
| **`tableTopBarButtons`** | | Boutons d'action contextuels (concernant la sélection) affichés en haut du tableau.               |
| **`tableTopBarSegmented`** | | Espace pour ajouter des contrôles segmentés.              |
| **`captionDescription`** | | Description/détails additionnels de la légende du tableau (`<caption>`).                          |
| **`Thead`** | | Remplace l'en-tête complet du tableau (`<thead>` par défaut).                                      |
| **`header`** | `{ key: string \| number, label: string }` | Personnalisation du rendu de chaque en-tête de colonne.                       |
| **`tbody`** | | Remplace le corps du tableau (`<tbody>` par défaut et toutes les lignes).                           |
| **`cell`** | `{ colKey: string \| number, cell: string \| number \| boolean \| bigint \| symbol, row: T, rowIndex: number }` | Personnalisation du rendu de chaque cellule. `row` et `rowIndex` permettent d'accéder aux autres colonnes de la même ligne (ex. construire un lien à partir d'un identifiant non affiché). |
| **`tableBottomBar`** | | Remplace l'ensemble de la barre inférieure du tableau. Permet de personnaliser complètement la structure.    |
| **`pagination`** | | Remplace la pagination par défaut. Utile pour intégrer un composant de pagination personnalisé.   |
| **`tableBottomBarActions`** | | Boutons d'action globaux affichés en bas du tableau (concernent l'ensemble des données).         |

## 📝 Exemples

### Exemple Basique

DsfrDataTableDemoSimple.vue :

```vue
<script lang="ts" setup>
import { DsfrDataTable } from '@gouvminint/vue-dsfr'

const headers = [
  'ID',
  'Name',
  'Email',
]

const rows = [
  [1, 'John Doe', 'john.doe@gmail.com'],
  [2, 'Jane Doe', 'jane.doe@gmail.com'],
]
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrDataTable
      title="Titre du tableau (caption)"
      :headers-row="headers"
      no-caption
      :rows="rows"
    />
  </div>
</template>

<style scoped>

</style>
```

### Exemple Complexe

DsfrDataTableDemoComplexe.vue :

```vue
<script lang="ts" setup>
import type { DsfrDataTableProps } from '@gouvminint/vue-dsfr'

import { ref } from 'vue'

import { DsfrDataTable } from '@gouvminint/vue-dsfr'

const headers: DsfrDataTableProps['headersRow'] = [
  {
    key: 'id',
    label: 'ID',
  },
  {
    key: 'name',
    label: 'Name',
  },
  {
    key: 'email',
    label: 'Email',
  },
]

const rows = [
  [1, 'John Doe', 'john.doe@gmail.com'],
  [2, 'Jane Doe', 'jane.doe@gmail.com'],
  [3, 'James Bond', 'james.bond@mi6.gov.uk'],
]

const click = (event: MouseEvent, key: string | number) => {
  console.warn(event, key)
}

const selection = ref<string[]>([])
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrDataTable
      v-model:selection="selection"
      title="Titre du tableau (caption)"
      :headers-row="headers"
      :rows="rows"
      selectable-rows
      sortable-rows
      row-key="id"
      vertical-borders
    >
      <template #header="{ key, label }">
        <div @click="click($event, key)">
          <em>{{ label }}</em>
        </div>
      </template>

      <template #cell="{ colKey, cell, row }">
        <template v-if="colKey === 'email'">
          <a :href="`mailto:${cell as string}`">{{ cell }}</a>
        </template>
        <!-- `row` donne accès aux autres colonnes de la ligne : ici, l’identifiant de la 1re colonne -->
        <template v-else-if="colKey === 'name'">
          <a :href="`#utilisateur-${row[0]}`">{{ cell }}</a>
        </template>
        <template v-else>
          {{ cell }} <em>({{ colKey }})</em>
        </template>
      </template>
    </DsfrDataTable>
    IDs sélectionnées : {{ selection }}
  </div>
</template>
```

### Exemple Plus Complexe

DsfrDataTableDemoPlusComplexe.vue :

```vue
<script lang="ts" setup>
import type { DsfrDataTableProps } from '@gouvminint/vue-dsfr'
import type { Ref } from 'vue'

import { computed, ref } from 'vue'

import { DsfrDataTable } from '@gouvminint/vue-dsfr'

const headers: DsfrDataTableProps['headersRow'] = [
  {
    key: 'id',
    label: 'ID',
  },
  {
    key: 'name',
    label: 'Name',
  },
  {
    key: 'email',
    label: 'Email',
  },
]

const rows = [
  { id: 2, name: 'Jane Doe', email: 'jane.doe@gmail.com' },
  { id: 1, name: 'John Doe', email: 'john.doe@gmail.com' },
  { id: 3, name: 'James Bond', email: 'james.bond@mi6.gov.uk' },
]

const selection = ref<string[]>([])
const currentPage = ref<number>(0)

const getTopDetail = (selRef: Ref<string[]>) => {
  const selectionLengthText = String(selRef.value.length)
  const isPlural = selRef.value.length > 1
  const plural = isPlural ? 's' : ''
  let detail = 'Selectionnez des lignes pour y appliquer des actions de groupe'
  if (selRef.value.length > 0) {
    detail = selectionLengthText.concat(' ligne', plural, ' sélectionnée', plural)
  }
  return detail
}
const topBarDetail = computed(() => getTopDetail(selection))

const clicked = ref(0)
const actions = ref([]) as Ref<Array<[number, string[]]>>
const topBarButtons: DsfrDataTableProps['topBarButtons'] = [
  {
    label: 'Action sur la selection',
    secondary: true,
    onClick: () => {
      clicked.value += 1
      actions.value.push([clicked.value, selection.value])
    },
  },
]
const bottomBarButtons: DsfrDataTableProps['bottomBarButtons'] = [
  {
    label: 'Action globale',
    secondary: false,
    onClick: () => {
      clicked.value += 1
      actions.value.push([clicked.value, ['toutes']])
    },
  },
]
</script>

<template>
  <div class="fr-container fr-my-2v w-[800px]">
    <DsfrDataTable
      v-model:selection="selection"
      v-model:current-page="currentPage"
      :headers-row="headers"
      :rows="rows"
      selectable-rows
      row-key="id"
      title="Titre du tableau (caption)"
      pagination
      :pagination-options="[1, 2, 3]"
      sorted="id"
      :sortable-rows="['id']"
      :top-bar-detail="topBarDetail"
      :top-bar-buttons="topBarButtons"
      :bottom-bar-detail="`${rows.length} lignes au total`"
      :bottom-bar-buttons="bottomBarButtons"
    >
      <template #tableTopBarDetail />
      <template #header="{ label }">
        <em>{{ label }}</em>
      </template>

      <template #cell="{ colKey, cell }">
        <template v-if="colKey === 'email'">
          <a :href="`mailto:${cell as string}`">{{ cell }}</a>
        </template>
        <template v-else>
          {{ cell }} <em>({{ colKey }})</em>
        </template>
      </template>
    </DsfrDataTable>
    IDs sélectionnées : {{ selection }}
    <div class="fr-mt-2v">
      <strong>Actions déclenchées :</strong>
      <ul>
        <li
          v-for="(action, index) in actions"
          :key="index"
        >
          {{ action[0] }} action déclanchée sur les IDs : [{{ action[1].join(', ') }}]
        </li>
      </ul>
    </div>
  </div>
</template>
```

### Exemple Colonnes d'en-tête multiple

DsfrDataTableDemoColonnesEnteteMultiple.vue :

```vue
<script lang="ts" setup>
import { DsfrDataTable } from '@gouvminint/vue-dsfr'

const columns = [
  { label: 'Nom', isHeader: true },
  { label: 'Prénom', isHeader: true },
  { label: 'Email' },
  { label: 'Téléphone' },
  { label: 'Adresse' },
  { label: 'Code postal' },
  { label: 'Ville' },
]

const rows = [
  ['Doe', 'John', 'john.doe@exemple.com', '01 23 45 67 89', '123 Rue de la Paix', '75001', 'Paris'],
  ['Doe', 'Jane', 'jane.doe@exemple.com', '01 23 45 67 90', '456 Avenue des Champs-Élysées', '75008', 'Paris'],
  ['Ré', 'Hilde', 'hilde.re@exemple.com', '05 23 45 67 91', '789 Place Carnot', '17590', 'Ars en Ré'],
  ['Fa', 'Mulan', 'mulan.fa@exemple.com', '01 23 45 67 92', '1011 Boulevard Saint-Germain', '75005', 'Paris'],
]
</script>

<template>
  <div class="fr-container fr-my-2v">
    <DsfrDataTable
      title="Titre du tableau (caption)"
      no-caption
      :columns="columns"
      :rows="rows"
    />
  </div>
</template>

<style scoped>

</style>
```

### Exemple Colonnes Fixes

DsfrDataTableDemoColonnesFixes.vue :

```vue
<script lang="ts" setup>
import type { DsfrDataTableColumn } from '@gouvminint/vue-dsfr'

import { DsfrDataTable } from '@gouvminint/vue-dsfr'

const columns: DsfrDataTableColumn[] = [
  { key: 'agent', label: 'Agent', isHeader: true, fixed: true },
  { key: 'service', label: 'Service', fixed: 'md' },
  { key: 'site', label: 'Site', fixed: 'sm' },
  { key: 'poste', label: 'Poste', fixed: true },
  { key: 'email', label: 'Email' },
  { key: 'telephone', label: 'Téléphone' },
  { key: 'statut', label: 'Statut' },
]

const rows = [
  { agent: 'Camille Martin', service: 'Numerique', site: 'Paris', poste: 'Dev front', email: 'camille.martin@example.fr', telephone: '01 44 10 00 01', statut: 'Actif' },
  { agent: 'Thomas Petit', service: 'Juridique', site: 'Lille', poste: 'Juriste', email: 'thomas.petit@example.fr', telephone: '03 20 10 00 02', statut: 'Actif' },
  { agent: 'Nadia Lopez', service: 'RH', site: 'Bordeaux', poste: 'Chargee RH', email: 'nadia.lopez@example.fr', telephone: '05 56 10 00 03', statut: 'Absence' },
  { agent: 'Ines Robert', service: 'Numerique', site: 'Lyon', poste: 'UX designer', email: 'ines.robert@example.fr', telephone: '04 78 10 00 04', statut: 'Actif' },
  { agent: 'Yanis Dupont', service: 'Finances', site: 'Paris', poste: 'Controleur', email: 'yanis.dupont@example.fr', telephone: '01 44 10 00 05', statut: 'Actif' },
]
</script>

<template>
  <div class="fr-container fr-my-2v w-[760px]">
    <DsfrDataTable
      title="Démo colonnes fixes"
      :columns="columns"
      :rows="rows"
      no-caption
      vertical-borders
    />
  </div>
</template>
```

### Exemple Emploi du temps

DsfrDataTableDemoSchedule.vue :

```vue
<script lang="ts" setup>
import { getCurrentInstance } from 'vue'

import { DsfrTag } from '@gouvminint/vue-dsfr'
import { DsfrDataTable } from '@gouvminint/vue-dsfr'

getCurrentInstance()?.appContext.app.component('DsfrTag', DsfrTag)

const title = 'Emploi du temps complexe avec cellules fusionnées et rowspan et colspan et bordures verticales'
</script>

<template>
  <DsfrDataTable
    :title="title"
    vertical-borders
    :headers-row="[]"
    :rows="[]"
  >
    <template #captionDescription>
      (Résumé) Emploi du temps horaire des Groupes 1 et 2, le matin des jours de la semaine ouvrée (Lundi au Vendredi) :
      <ul>
        <li>la première colonne représente le planning de la journée de Lundi pour les groupes 1 et 2,</li>
        <li>la deuxième colonne représente le planning de la journée de Mardi pour les groupes 1 et 2,</li>
        <li>la troisième colonne représente le planning des journées de Mercredi et Jeudi pour le groupe 1,</li>
        <li>la quatrième colonne représente le planning des journées de Mercredi et Jeudi pour le groupe 2,</li>
        <li>la cinquième colonne représente le planning de la journée de Vendredi pour les groupes 1 et 2.</li>
      </ul>
    </template>
    <template #thead>
      <tr>
        <th
          id="complex-thead-0-col-0"
          class="fr-cell--fixed"
          role="columnheader"
          rowspan="2"
        >
          Horaires
        </th>
        <th id="complex-thead-0-col-1">
          Lundi
        </th>
        <th id="complex-thead-0-col-2">
          Mardi
        </th>
        <th
          id="complex-thead-0-col-3"
          colspan="2"
        >
          Mercredi & Jeudi<br>Exemple de 2 cellules fusionnées dans le Header
        </th>
        <th id="complex-thead-0-col-4">
          Vendredi
        </th>
      </tr>
      <tr>
        <th
          id="complex-thead-1-col-0"
          headers="complex-thead-0-col-1"
        >
          Groupes 1 & 2
        </th>
        <th
          id="complex-thead-1-col-1"
          headers="complex-thead-0-col-2"
        >
          Groupes 1 & 2
        </th>
        <th
          id="complex-thead-1-col-2"
          headers="complex-thead-0-col-3"
        >
          Groupe 1
        </th>
        <th
          id="complex-thead-1-col-3"
          headers="complex-thead-0-col-3"
        >
          Groupe 2
        </th>
        <th
          id="complex-thead-1-col-4"
          headers="complex-thead-0-col-4"
        >
          Groupes 1 & 2
        </th>
      </tr>
    </template>
    <template #tbody>
      <tr
        id="table-13-row-key-1"
        data-row-key="1"
      >
        <th
          id="complex-row-0"
          class="fr-cell--fixed"
          headers="complex-thead-0-col-0"
        >
          8h
        </th>
        <td headers="complex-row-0 complex-thead-0-col-1 complex-thead-1-col-1">
          Français
        </td>
        <td headers="complex-row-0 complex-thead-0-col-2 complex-thead-1-col-2">
          Mathématiques
        </td>
        <td headers="complex-row-0 complex-thead-0-col-3 complex-thead-1-col-3">
          LV1
        </td>
        <td headers="complex-row-0 complex-thead-0-col-3 complex-thead-1-col-4">
          Histoire - Géographie
        </td>
        <td headers="complex-row-0 complex-thead-0-col-4 complex-thead-1-col-4">
          EPS
        </td>
      </tr>
      <tr
        id="table-13-row-key-2"
        data-row-key="2"
      >
        <th
          id="complex-row-1"
          class="fr-cell--fixed"
          headers="complex-thead-0-col-0"
        >
          9h
        </th>
        <td
          colspan="5"
          headers="complex-row-1 complex-thead-0-col-1 complex-thead-0-col-2 complex-thead-0-col-3 complex-thead-0-col-4 complex-thead-1-col-1 complex-thead-1-col-2 complex-thead-1-col-3 complex-thead-1-col-4 complex-thead-1-col-4"
        >
          Etude dirigée Exemple de colspan sur toute la ligne
        </td>
      </tr>
      <tr
        id="table-13-row-key-3"
        data-row-key="3"
      >
        <th
          id="complex-row-2"
          class="fr-cell--fixed"
          headers="complex-thead-0-col-0"
        >
          10h
        </th>
        <td headers="complex-row-2 complex-thead-0-col-1 complex-thead-1-col-1">
          Mathématiques
        </td>
        <td headers="complex-row-2 complex-thead-0-col-2 complex-thead-1-col-2">
          Histoire - Géographie
        </td>
        <td
          rowspan="2"
          headers="complex-row-2 complex-row-3 complex-thead-0-col-3 complex-thead-1-col-3"
        >
          Arts
          appliqués
        </td>
        <td headers="complex-row-2 complex-thead-0-col-3 complex-thead-1-col-4">
          LV2
        </td>
        <td headers="complex-row-2 complex-thead-0-col-4 complex-thead-1-col-4">
          Sciences
        </td>
      </tr>
      <tr
        id="table-13-row-key-4"
        data-row-key="4"
      >
        <th
          id="complex-row-3"
          class="fr-cell--fixed"
          headers="complex-thead-0-col-0"
        >
          11h
        </th>
        <td headers="complex-row-3 complex-thead-0-col-1 complex-thead-1-col-1">
          Français
        </td>
        <td headers="complex-row-3 complex-thead-0-col-2 complex-thead-1-col-2">
          EPS
        </td>
        <td headers="complex-row-3 complex-thead-0-col-3 complex-thead-1-col-4">
          Histoire - Géographie
        </td>
        <td headers="complex-row-3 complex-thead-0-col-4 complex-thead-1-col-4">
          Physique - Chimie
        </td>
      </tr>
      <tr
        id="table-13-row-key-5"
        data-row-key="5"
      >
        <th
          id="complex-row-4"
          class="fr-cell--fixed"
          headers="complex-thead-0-col-0"
        >
          12h
        </th>
        <td headers="complex-row-4 complex-thead-0-col-1 complex-thead-1-col-1">
          Sciences
        </td>
        <td headers="complex-row-4 complex-thead-0-col-2 complex-thead-1-col-2">
          LV1
        </td>
        <td
          colspan="2"
          headers="complex-row-4 complex-thead-0-col-3 complex-thead-1-col-3 complex-thead-1-col-4"
        >
          EPS
          Exemple de colspan sur 2 cellules
        </td>
        <td headers="complex-row-4 complex-thead-0-col-4 complex-thead-1-col-4">
          LV2
        </td>
      </tr>
    </template>
  </DsfrDataTable>
</template>

<style scoped>
:deep(.info) {
  color: var(--info-425-625);
  background-color: var(--info-950-100);
}

:deep(.error) {
  color: var(--error-425-625);
  background-color: var(--error-950-100);
}

:deep(.success) {
  color: var(--success-425-625);
  background-color: var(--success-950-100);
}
</style>
```

## ⚙️Code source du composant

DsfrDataTable.types.ts :

```ts
import type { DsfrButtonGroupProps, DsfrButtonProps } from '@gouvminint/vue-dsfr'
import type { Page } from '@gouvminint/vue-dsfr'

export type DsfrDataTableRow = (string | number | boolean | bigint | symbol)[]
  | Record<string | symbol | number, unknown>

export type DsfrDataTableHeaderCellObject = { key: string | number, label: string, headerAttrs?: Record<string, unknown> }
export type DsfrDataTableHeaderCell = (string | DsfrDataTableHeaderCellObject)

/**
 * Contrainte acceptée pour une ligne du tableau : un tableau de valeurs ou n’importe quel objet.
 * `object` (et non `Record<…, unknown>`) permet d’utiliser une `interface` métier,
 * qui n’a pas de signature d’index implicite.
 */
export type DsfrDataTableRowConstraint = DsfrDataTableRow | object

export type DsfrDataTableCommonProps<T extends DsfrDataTableRowConstraint = DsfrDataTableRow> = {
  id?: string
  title: string
  rowKey?: string | number
  rows?: T[]
  topActionsRow?: string[]
  bottomActionsRow?: string[]
  selectableRows?: boolean
  sortableRows?: boolean | string[]
  sorted?: string
  sortFn?: (a: T, b: T) => number
  manualSort?: boolean
  copyableCells?: boolean
  verticalBorders?: boolean
  bottomCaption?: boolean
  noCaption?: boolean
  captionDetail?: string
  multilineTable?: boolean
  noScroll?: boolean
  size?: 'sm' | 'md' | 'lg'
  topBarDetail?: string
  topBarButtons?: Omit<DsfrButtonProps, 'tertiary'>[]
  topBarButtonsSize?: DsfrButtonGroupProps['size']
  pages?: Page[]
  pagination?: boolean
  paginationOptions?: number[]
  paginationAriaLabel?: string
  paginationSelectLabel?: string
  currentPage?: number
  rowsPerPage?: number
  bottomActionBarClass?: string | Record<string, boolean> | Array<string | Record<string, boolean>>
  paginationWrapperClass?: string | Record<string, boolean> | Array<string | Record<string, boolean>>
  bottomBarDetail?: string
  bottomBarButtons?: DsfrButtonProps[]
  bottomBarButtonsSize?: DsfrButtonGroupProps['size']
}

/**
 * `columns` et `headersRow` sont mutuellement exclusifs : fournir les deux
 * à la fois déclenche une erreur à l'exécution (voir DsfrDataTable.vue).
 *
 * Note : l'exclusivité n'est pas exprimée par une union de types
 * (`{ columns: T, headersRow?: never } | { headersRow: T, columns?: never }`)
 * car ce pattern empêche vue-tsc d'extraire les props de `defineProps<DsfrDataTableProps>()`,
 * qui retombe alors sur `Record<string, any>` (aucune prop vérifiée, y compris `title`).
 */
export interface DsfrDataTableProps<T extends DsfrDataTableRowConstraint = DsfrDataTableRow> extends DsfrDataTableCommonProps<T> {
  columns?: DsfrDataTableColumn[]
  headersRow?: DsfrDataTableHeaderCell[]
}

/**
 * Décrit une colonne du tableau.
 * key: identifiant de la colonne (optionnel, sera dérivé si absent)
 * label: texte affiché dans l'en-tête
 * fixed: active le mode colonne fixe.
 *   - `true` => classe `fr-cell--fixed`
 *   - `sm` | `md` | `lg` => classe `fr-cell--fixed@{breakpoint}`
 * isHeader: true si les cellules de cette colonne doivent être rendues en tant qu'en-têtes de ligne (<th scope="row">)
 */
export interface DsfrDataTableColumn {
  key?: string
  label: string
  attrs?: Record<string, unknown>
  fixed?: boolean | 'sm' | 'md' | 'lg'
  isHeader?: boolean
}
```
