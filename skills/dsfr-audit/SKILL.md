---
name: dsfr-audit
description: Liste de contrôle pour relire une interface DSFR ou VueDsfr - bon usage des composants, couleurs et thème sombre, structure, formulaires, accessibilité RGAA. À utiliser pour auditer, relire ou vérifier une page, un composant ou une pull request, ou avant de livrer une interface DSFR.
---

# Audit DSFR

Cette liste sert à repérer les problèmes visibles dans le code. Elle ne remplace pas un audit RGAA.

## 1. Repérage rapide

Cherchez ces motifs dans les sources. Chaque résultat est un indice à vérifier, pas un défaut certain.

| Motif (expression régulière) | Ce qu’il révèle |
| --- | --- |
| `#[0-9a-fA-F]{3,8}\b\|rgba?\(` | Couleur en dur |
| `<(div\|span)[^>]*(@click\|onclick)` | Élément cliquable inaccessible au clavier |
| `outline: *(none\|0)` | Focus rendu invisible |
| `!important` | Surcharge du DSFR |
| `tabindex="[1-9]` | Ordre de tabulation forcé |

## 2. Composants

- [ ] Aucun composant maison ne refait un composant DSFR existant.
- [ ] Les classes `fr-*`, props et icônes existent dans la version installée.
- [ ] La structure HTML suit la fiche du composant.
- [ ] Le composant sert à ce pour quoi il est prévu : alerte pour un retour, mise en avant pour une information éditoriale, modale pour une tâche courte.

## 3. Styles

- [ ] Couleurs par variables DSFR, pas en dur.
- [ ] Espacements et grille du DSFR.
- [ ] Le CSS des composants DSFR n’est pas surchargé.
- [ ] La page reste lisible en thème sombre, si le projet le propose.

## 4. Structure de la page

- [ ] `lang="fr"` sur `<html>` et un titre propre à chaque page, mis à jour aussi lors d’un changement de route.
- [ ] Liens d’évitement en premier, vers des ancres qui existent.
- [ ] En-tête, `<main>` et pied de page présents.
- [ ] Un seul `h1`, des niveaux de titre sans saut.
- [ ] Le pied de page contient les liens obligatoires, dont la mention du niveau de conformité « Accessibilité : … ».

## 5. Interactions

- [ ] Liens pour naviguer, boutons pour agir.
- [ ] Tout est utilisable au clavier et le focus reste visible.
- [ ] À la fermeture d’une modale, le focus revient sur l’élément qui l’a ouverte.
- [ ] Les intitulés se comprennent hors contexte (pas de « Cliquez ici »).
- [ ] Les liens qui ouvrent un nouvel onglet l’annoncent.

## 6. Formulaires

- [ ] Un libellé visible et associé à chaque champ.
- [ ] Aide et erreurs reliées par `aria-describedby`.
- [ ] Groupes de champs dans un `fieldset` avec `legend`.
- [ ] `autocomplete` sur les données personnelles de l’usager.
- [ ] Messages d’erreur qui disent comment corriger.

## 7. Images et messages

- [ ] `alt` pertinent, ou `alt=""` si l’image est décorative.
- [ ] Icônes décoratives masquées aux lecteurs d’écran.
- [ ] Aucune information portée par la couleur seule.
- [ ] Les messages ajoutés dynamiquement sont annoncés (`role="alert"` ou `aria-live`).

## Tests manuels à recommander

Navigation complète au clavier, lecteur d’écran (NVDA ou VoiceOver), zoom à 200 %, largeur de 320 px, thème sombre. Un outil automatique comme axe complète ces tests, sans les remplacer.
