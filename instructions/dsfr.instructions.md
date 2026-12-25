---
name: DSFR
description: Règles du Système de Design de l’État (DSFR). À charger pour créer, modifier ou relire une interface (HTML, CSS, templates) dans un projet qui utilise @gouvfr/dsfr, @gouvminint/vue-dsfr ou des classes `fr-*`.
---

# Règles DSFR

Ces règles ne valent que si le projet utilise le DSFR (dépendance `@gouvfr/dsfr` ou `@gouvminint/vue-dsfr`, ou classes `fr-*`). Sinon, ignorez-les.

## Avant de coder

- Partez d’un composant DSFR existant. Un composant maison ne se justifie que si aucun ne répond au besoin, et cela se dit dans la réponse.
- Ne devinez ni une classe `fr-*`, ni un nom d’icône, ni une variable CSS : vérifiez dans les skills `dsfr-composants` et `dsfr-fondamentaux`, ou dans `node_modules/@gouvfr/dsfr/dist`.
- La version installée dans le projet fait foi. Si elle diffère de celle indiquée en tête des références, vérifiez dans `node_modules`.

## Mise en page et styles

- Grille : `fr-container` > `fr-grid-row` > `fr-col-*`, en partant du mobile (`fr-col-12 fr-col-md-6`).
- Espacements : classes utilitaires `fr-m*-*` et `fr-p*-*` plutôt que des valeurs en dur.
- Couleurs : variables de décision (`var(--text-default-grey)`, `var(--background-alt-grey)`…), jamais de code hexadécimal. C’est ce qui fait fonctionner le thème sombre.
- Ne surchargez pas le CSS des composants DSFR et ne changez pas leur police.

## Accessibilité (RGAA)

- Un lien (`<a>`) mène quelque part, un bouton (`<button>`) déclenche une action.
- Un seul `h1` par page et des niveaux de titre sans saut. L’apparence se règle avec `fr-h1` à `fr-h6`, pas en changeant de balise.
- Chaque champ a un `<label>` associé. Aide et messages d’erreur sont reliés par `aria-describedby`.
- Une information n’est jamais portée par la couleur ou l’icône seule.
- Icône décorative : `aria-hidden="true"`. Bouton avec icône seule : intitulé textuel obligatoire.
- Tout fonctionne au clavier, avec un focus visible.

## Cadre d’usage

Le DSFR est réservé aux sites et applications de l’État. Si le projet n’en relève manifestement pas, signalez-le une fois, sans bloquer.
