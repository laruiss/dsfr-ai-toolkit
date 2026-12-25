> Source : VueDsfr 9.4.1, licence MIT (extrait nettoyé).

# Information contextuelle et Infobulle - `DsfrTooltip`

## 🌟 Introduction

Le `DsfrTooltip` est un composant Vue versatile, conçu pour fournir des infobulles contextuelles. Il supporte le déclenchement au survol ou au clic, et s'adapte automatiquement à la position de l'élément source pour une visibilité optimale. Ce composant est idéal pour ajouter des explications ou des informations supplémentaires sans encombrer l'interface utilisateur.

## 🛠️ Props

| Nom        | Type      | Défaut               | Obligatoire | Description                                                 |
|------------|-----------|----------------------|:-----------:|-------------------------------------------------------------|
| `content`  | `string`  |                      | ✅          | Le texte à afficher dans l'infobulle.                       |
| `onHover`  | `boolean` | `false`              |             | Si `true`, l'infobulle s'affiche au survol.                 |
| `id`       | `string`  | `useRandomId('tooltip')` |         | Identifiant unique pour l'infobulle. Utilisé pour l'accessibilité. |

## 📡Évenements

- Aucun événement personnalisé n'est émis par ce composant.

## 🧩 Slots

- `default` : Contenu personnalisé pour l'élément déclencheur de l'infobulle (peut être un lien ou un bouton selon `onHover`).

## 📝 Exemples

```vue
<DsfrTooltip content="Voici une infobulle">
  Survolez-moi
</DsfrTooltip>
```

## 📝 Toutes les variantes 🌈 d’info-bulles

Code de la démo :

```vue
<script lang="ts" setup>
import { DsfrTooltip } from '@gouvminint/vue-dsfr'
</script>

<template>
  <div
    class="flex flex-col justify-between w-full"
    style="height: 1000px"
  >
    <div class="flex justify-between w-full">
      <DsfrTooltip
        on-hover
        content="Texte de l’info-bulle en haut à gauche qui peut être très très long"
      >
        Avec du texte ici
      </DsfrTooltip>
      <DsfrTooltip
        content="Texte de l’info-bulle en haut à droite qui peut être très très long"
      />
    </div>

    <div class="flex justify-center w-full">
      <DsfrTooltip
        content="Texte de l’info-bulle au centre qui peut être très très long"
      />
    </div>

    <div class="flex  justify-between w-full">
      <DsfrTooltip
        on-hover
        content="Texte de l’info-bulle en bas à gauche qui peut être très très long"
      >
        lien qui pointe vers l'id du tooltip
      </DsfrTooltip>
      <DsfrTooltip
        content="Texte de l’info-bulle en bas à droite qui peut être très très long"
      />
    </div>
  </div>
</template>
```

## ⚙️ Code source du composant

DsfrTooltip.types.ts :

```ts
export type DsfrTooltipProps = {
  content: string
  onHover?: boolean
  id?: string
}
```
