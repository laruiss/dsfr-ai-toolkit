---
name: dsfr-composants
description: Documentation officielle des composants du DSFR en HTML, CSS et JavaScript natifs (structure, classes fr-*, variantes, API JavaScript, accessibilité). À utiliser pour écrire ou corriger du balisage DSFR sans VueDsfr (HTML, Twig, Django, Angular, React…), ou pour connaître les règles d’usage et d’accessibilité d’un composant.
---

# Composants DSFR (HTML natif)

Si le projet utilise VueDsfr, écrivez le code avec la skill `vue-dsfr-composants`. Les fiches d’ici restent utiles pour les règles d’usage et d’accessibilité.

## Démarche

1. Trouvez le composant dans [l’index](./references/_index.md). Les fichiers portent le nom anglais du DSFR : bouton → `button`, bandeau d’information importante → `notice`, étapes → `stepper`.
2. Lisez sa fiche en entier : usage, code, accessibilité. Reprenez la structure HTML telle quelle, y compris les attributs ARIA et les conteneurs intermédiaires.
3. Remplacez tous les `id` des exemples par des identifiants uniques dans la page, et mettez à jour `for`, `aria-controls`, `aria-labelledby` et `aria-describedby`.

## CSS et JavaScript

- L’essentiel : `dist/dsfr.min.css`, puis `dist/utility/utility.min.css` pour les icônes et les classes utilitaires.
- Les composants interactifs (modale, accordéon, onglets, navigation…) ont besoin de `dist/dsfr.module.min.js`, chargé avec `type="module"`.
- L’élément `<html>` porte `lang="fr"` et `data-fr-scheme` (`system`, `light` ou `dark`).
- Dans une application qui gère elle-même le DOM, le JavaScript du DSFR peut entrer en conflit avec le framework : cherchez d’abord un portage maintenu.

## Champ de saisie avec erreur

```html
<div class="fr-input-group fr-input-group--error">
  <label class="fr-label" for="courriel">
    Adresse électronique
    <span class="fr-hint-text">Format attendu : nom@domaine.fr</span>
  </label>
  <input class="fr-input" id="courriel" name="courriel" type="email" autocomplete="email" aria-describedby="courriel-messages">
  <div class="fr-messages-group" id="courriel-messages" aria-live="polite">
    <p class="fr-message fr-message--error">Saisissez une adresse au format nom@domaine.fr</p>
  </div>
</div>
```
