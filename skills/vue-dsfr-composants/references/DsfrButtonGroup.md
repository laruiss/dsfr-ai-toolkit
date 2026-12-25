> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Groupe de boutons - `DsfrButtonGroup`

## 🌟 Introduction

Les boutons dans le contexte d'un groupe suivent les mêmes règles que le composant bouton :

- Il prend en charge les 2 types de boutons (primaire, secondaire) ;
- Il gère les 3 tailles (prop `size` valeurs `sm`, `md`, `lg`) et les variantes ( Icônes / texte seul, avec icônes à gauche / droite).

## 📐 Structure

Ce composant est une simple balise `ul` qui peut recevoir un tableau de `DsfrButtonProps & ButtonHTMLAttributes` pour mettre chaque bouton dans un `li`.

Le slot par défaut peut être utilisé pour mettre vos boutons si la prop `buttons` est absente (ou un tableau vide).

## 🛠️ Props

Aucune prop n’est obligatoire

| Nom              | Type                     | Défaut             | Description |
|------------------|--------------------------|---------------     |-------------|
| align            | 'right' / 'center' / String   | undefined                 | Définit l'alignement des boutons dans le groupe. Peut être 'right' ou 'center'. |
| buttons          | `(DsfrButtonProps & ButtonHTMLAttributes)[]`                    | () => []           | Liste des boutons à afficher. Chaque bouton est un objet qui peut inclure toutes les props d’un [DsfrButton](./DsfrButton.md), y compris un gestionnaire `onClick`. |
| equisized        | `boolean`                       | false                  | Si `true`, tous les boutons du groupe auront la même largeur. |
| inlineLayoutWhen | `string \| boolean`         | 'never'                  | Détermine quand les boutons doivent être affichés sur une seule ligne. Peut être `'always'`, `'never'`, ou correspondre à une taille spécifique (`'sm'`, `'md'`, `'lg'`). |
| iconRight        | `boolean`                       | false             | Si `true`, place les icônes à droite du texte dans tous les boutons. |
| size             | `'sm' \| 'md' \| 'lg'`   | 'md'                 | Détermine la taille des boutons. Peut être `'sm'` (petit), `'md`' (moyen, défaut), `'lg'` (grand). |

## 🧩 Slots

Le slot par défaut peut être utilisé pour mettre des boutons personnalisés.

**Important**

Si vous utilisez le slot, il faut bien envelopper chaque bouton dans une balise `<li>` Cf. les exemples

## 📝 Exemples

Code de la démo :

```vue
<script lang="ts" setup>
import { ref } from 'vue'

import { DsfrButton } from '@gouvminint/vue-dsfr'
import { DsfrButtonGroup } from '@gouvminint/vue-dsfr'

const nb1 = ref(0)
const nb2 = ref(0)

const buttons = [
  {
    label: 'Bouton du premier groupe',
    onclick: () => {
      nb1.value++
    },
  },
  {
    label: 'Bouton secondaire du premier groupe',
    secondary: true,
    onclick: () => {
      nb2.value++
    },
  },
]
</script>

<template>
  <div class="fr-container fr-my-2w">
    <div>
      <p class="fr-text--lg">
        Premier groupe, 2 petits boutons avec utilisation de la prop `buttons`
      </p>
      <DsfrButtonGroup
        size="sm"
        :buttons="buttons"
      />
      <p class="fr-text--sm">
        Bouton primaire cliqué {{ nb1 }} fois
      </p>
      <p class="fr-text--sm">
        Bouton secondaire cliqué {{ nb2 }} fois
      </p>
    </div>
    <div>
      <p class="fr-text--lg">
        Deuxième groupe, avec utilisation du slot
      </p>
      <DsfrButtonGroup
        equisized
        inline-layout-when="always"
      >
        <li>
          <DsfrButton
            label="1re"
            primary
          />
        </li>
        <li>
          <DsfrButton
            label="2re"
            secondary
          />
        </li>
        <li>
          <DsfrButton
            label="3re"
            tertiary
          />
        </li>
        <li>
          <DsfrButton
            label="3re ss bord"
            tertiary
            no-outline
          />
        </li>
      </DsfrButtonGroup>
    </div>
  </div>
</template>
```

DsfrButton.types.ts :

```ts
import type { VIcon } from '@gouvminint/vue-dsfr'
import type { ButtonHTMLAttributes } from 'vue'

export type DsfrButtonProps = {
  disabled?: boolean
  label?: string
  secondary?: boolean
  tertiary?: boolean
  iconRight?: boolean
  iconOnly?: boolean
  noOutline?: boolean
  size?: 'sm' | 'small' | 'lg' | 'large' | 'md' | 'medium' | '' | undefined
  icon?: string | InstanceType<typeof VIcon>['$props']
  onClick?: ($event: MouseEvent) => void
}

export type DsfrButtonGroupProps = {
  buttons?: (DsfrButtonProps & ButtonHTMLAttributes)[]
  reverse?: boolean
  equisized?: boolean
  iconRight?: boolean
  align?: 'right' | 'center' | '' | undefined
  inlineLayoutWhen?: 'always' | 'never' | 'sm' | 'small' | 'lg' | 'large' | 'md' | 'medium' | '' | true | undefined
  size?: 'sm' | 'small' | 'lg' | 'large' | 'md' | 'medium' | undefined
}
```
