---
name: VueDsfr
description: Règles d’utilisation de VueDsfr. À charger pour créer, modifier ou relire des composants Vue ou Nuxt dans un projet qui dépend de @gouvminint/vue-dsfr.
---

# Règles VueDsfr

Ces règles ne valent que si `@gouvminint/vue-dsfr` est dans le `package.json` du projet. Elles complètent les règles DSFR.

- Utilisez le composant `Dsfr*` quand il existe, plutôt que son balisage HTML `fr-*`.
- Ne devinez ni prop, ni événement, ni slot : lisez la fiche du composant dans la skill `vue-dsfr-composants`, ou ses types dans `node_modules/@gouvminint/vue-dsfr/types`.
- Avant d’ajouter un import, regardez si le projet importe automatiquement les composants (`vueDsfrComponentResolver` dans la configuration Vite). Si oui, n’importez rien. Sinon, importez depuis `@gouvminint/vue-dsfr`, jamais depuis un sous-dossier.
- N’importez que le CSS du DSFR, pas son JavaScript : les comportements sont gérés par les composants Vue. Pour la mesure d’audience (Eulerian), suivez la skill `vue-dsfr-mesure-audience` : son plugin charge lui-même ce qu’il faut.
- N’installez pas une version de `@gouvfr/dsfr` hors de la plage demandée par VueDsfr.
- `DsfrButton` rend un `<button>` natif : dans un formulaire, ajoutez `type="button"` s’il ne doit pas soumettre.
- `DsfrInput` et `DsfrInputGroup` masquent visuellement leur libellé par défaut : ajoutez `label-visible`.
- Pour un champ avec message d’erreur ou de succès, utilisez `DsfrInputGroup` avec `error-message` ou `valid-message`.
- Icônes : `fr-icon-*` pour celles du DSFR, `collection:nom` (par exemple `ri:close-line`) pour celles d’Iconify.
- Écrivez les nouveaux composants en `<script setup>`, dans le langage (TypeScript ou JavaScript) déjà utilisé par le projet.
