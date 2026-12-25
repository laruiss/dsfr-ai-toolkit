# Guides, recettes et composables VueDsfr

| Fichier | Contenu |
| --- | --- |
| [icones](./icones.md) | Pour utiliser les icônes officielles avec les classes CSS du DSFR, il n’y a pas d’actions en plus à faire, |
| [migrations](./migrations.md) | La seule rupture de compatibilité de la version 9 concerne le composant [`DsfrDataTable`](../../vue-dsfr-composants/references/DsfrDataTable.md). Deux autres changements de ce composant modifient un comportement visible. Ils sont présentés ci-dessous, du plus au moins susceptible de vous concerner. |
| [pictogrammes](./pictogrammes.md) | Ci-dessous sont listés les pictogrammes standards du DSFR. |
| [pour-commencer](./pour-commencer.md) | Ceci est le guide d̛'utilisation de la bibliothèque. Si vous cherchez à contribuer, se référer au |
| [recette-autocompletion](./recette-autocompletion.md) | Cette recette montre comment proposer des communes pendant la saisie, avec le composant [`EdsfrAutocomplete`](../../vue-dsfr-composants/references/EdsfrAutocomplete.md) et le composable [`useAutocompleteSearch`](https://vue-ds.fr/composables/useAutocompleteSearch), à partir de l’[API Découpage administratif](https://geo.api.gouv.fr/decoupage-administratif/communes). |
| [recette-bouton-dans-header](./recette-bouton-dans-header.md) | Il est possible de mettre un bouton parmi les liens rapides qui ne redirigera pas sur une nouvelle page. |
| [recette-toaster](./recette-toaster.md) | Le principe est d’avoir un composable (ici `useToaster`) qui va recevoir les messages et qui saura les gérer, c’est-à-dire en ajouter et en supprimer dans le tableau des messages accesibles par tous les utilisateurs de ce composable. |
| [useAutocompleteSearch](./useAutocompleteSearch.md) | Ce composable charge les suggestions d’un champ d’autocomplétion à partir du texte saisi. Il est conçu pour [`EdsfrAutocomplete`](../../vue-dsfr-composants/references/EdsfrAutocomplete.md), mais fonctionne avec n’importe quel champ. |
| [useScheme](./useScheme.md) | Ce composable permet de gérer simplement le thème du site. Vous trouverez ci-dessous des exemples d’utilisation. |
