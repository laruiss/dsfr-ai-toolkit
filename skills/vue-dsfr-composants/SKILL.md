---
name: vue-dsfr-composants
description: Documentation de tous les composants VueDsfr (Dsfr*, EdsfrAutocomplete, VIcon) - props, événements, slots, types TypeScript et exemples. À utiliser dès qu’il faut écrire, modifier ou corriger un template Vue ou Nuxt avec @gouvminint/vue-dsfr.
---

# Composants VueDsfr

## Démarche

1. Trouvez le composant dans [l’index](./references/_index.md).
2. Lisez sa fiche avant d’écrire le code. Elle donne les props, les événements, les slots, les types et une démo complète.
3. En cas de désaccord entre une fiche et `node_modules/@gouvminint/vue-dsfr/types`, les types installés font foi.

## Quel composant choisir

| Besoin | Composant |
| --- | --- |
| Champ de saisie avec erreur ou succès | `DsfrInputGroup` |
| Choix unique parmi quelques options | `DsfrRadioButtonSet` (pas `DsfrRadioButton` seul) |
| Choix multiple | `DsfrCheckboxSet` |
| Une seule case, par exemple un accord | `DsfrCheckbox` |
| Liste déroulante | `DsfrSelect` |
| Liste déroulante à choix multiple | `DsfrMultiselect` (bêta) |
| Suggestions pendant la saisie | `EdsfrAutocomplete` (hors DSFR officiel) |
| Tableau | `DsfrDataTable` (`DsfrTable` n’est plus maintenu) |
| Retour sur une action | `DsfrAlert` |
| Information importante pour tout le site | `DsfrNotice` |
| Mise en page | `DsfrContainer`, `DsfrGrid`, `DsfrGridItem` |

## Pièges fréquents

- **Libellé invisible** : `DsfrInput` et `DsfrInputGroup` masquent visuellement le libellé sans `label-visible`.
- **Envoi involontaire** : dans un formulaire, un `DsfrButton` sans `type="button"` soumet.
- **Bouton avec icône seule** : `icon-only` demande aussi `label`, qui sert d’intitulé.
- **`DsfrCheckboxSet`** : `v-model` est un tableau des `value` cochées. Chaque option a donc besoin d’une `value`.
- **`DsfrTabs`** : l’onglet actif se pilote avec `v-model` (index numérique). `useTabs` est obsolète.
- **`DsfrModal`** : le parent gère l’état. Passez `:opened` et refermez sur `@close`. Le composant ne fait pas de `Teleport`.
- **`DsfrDataTable`** avec sélection : indiquez `row-key`, sinon la sélection contient des positions (`'row-0'`) et non vos identifiants. Pour une clé numérique, écrivez `:row-key="0"`.
- **`DsfrSelect`** : utilisez `hint`, car `description` est obsolète.

## Exemple : modale de confirmation

```vue
<script setup lang="ts">
import type { DsfrButtonProps } from '@gouvminint/vue-dsfr'
import { ref } from 'vue'
import { DsfrButton, DsfrModal } from '@gouvminint/vue-dsfr'

const emit = defineEmits<{ confirm: [] }>()
const opened = ref(false)

const actions: DsfrButtonProps[] = [
  {
    label: 'Supprimer',
    onClick () {
      emit('confirm')
      opened.value = false
    },
  },
  {
    label: 'Annuler',
    secondary: true,
    onClick () {
      opened.value = false
    },
  },
]
</script>

<template>
  <DsfrButton type="button" label="Supprimer la demande" @click="opened = true" />
  <DsfrModal
    :opened="opened"
    title="Supprimer la demande ?"
    :actions="actions"
    @close="opened = false"
  >
    <p>Cette action est définitive.</p>
  </DsfrModal>
</template>
```

Si le projet importe automatiquement les composants, retirez la ligne d’import des composants.
