---
name: dsfr-fondamentaux
description: Fondamentaux du DSFR - grille et points de rupture, espacements, couleurs et variables CSS, thème sombre, typographie, élévation, icônes, pictogrammes, médias, favicon. À utiliser pour mettre en page, choisir une couleur, une marge ou une icône, ou écrire du CSS dans un projet DSFR.
---

# Fondamentaux DSFR

| Besoin | Fiche |
| --- | --- |
| Colonnes, gouttières, points de rupture | [grid](./references/grid.md) |
| Marges et espacements | [spacing](./references/spacing.md) |
| Choisir une couleur selon l’usage | [color](./references/color.md) |
| Palette brute et couleurs illustratives | [palette](./references/palette.md) |
| Titres, corps de texte, polices | [typography](./references/typography.md) |
| Ombres et superposition | [elevation](./references/elevation.md) |
| Icônes `fr-icon-*` | [icon](./references/icon.md) |
| Pictogrammes | [pictogram](./references/pictogram.md) |
| Masquer ou afficher un élément | [display](./references/display.md) |
| Images et vidéos | [media](./references/media.md) |
| Favicon | [favicon](./references/favicon.md) |
| Principes généraux | [base](./references/base.md) |

La fiche `icon` est très longue : cherchez-y un mot-clé au lieu de la lire en entier.

## Couleurs

La documentation nomme les couleurs `$background-alt-grey`. En CSS, la variable est `--background-alt-grey` :

```css
.mon-bloc {
  background-color: var(--background-alt-grey);
  color: var(--text-default-grey);
  border: 1px solid var(--border-default-grey);
}
```

Choisissez la variable d’après l’usage (fond, texte, bordure, état), pas d’après la teinte. Elle change seule en thème sombre. Réservez les couleurs d’état (`error`, `success`, `warning`, `info`) à leur sens.

## Mise en page

```html
<div class="fr-container fr-my-6w">
  <div class="fr-grid-row fr-grid-row--gutters">
    <div class="fr-col-12 fr-col-md-8">Contenu principal</div>
    <div class="fr-col-12 fr-col-md-4">Contenu secondaire</div>
  </div>
</div>
```

Dans les classes d’espacement, `v` vaut 4 px et `w` vaut 8 px : `fr-mb-3w` donne 24 px.

## Vérifier qu’un nom existe

```bash
grep -o 'fr-icon-[a-z0-9-]*' node_modules/@gouvfr/dsfr/dist/utility/icons/icons.css | sort -u | grep calendar
```

```bash
grep -oE '^ *--(text|background|border|artwork)-[a-z0-9-]+' node_modules/@gouvfr/dsfr/dist/dsfr.css | sort -u
```
