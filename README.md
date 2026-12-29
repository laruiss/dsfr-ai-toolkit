# DSFR & VueDsfr – Boîte à outils IA

Cette extension apprend au chat de VS Code à travailler avec le [Système de Design de l’État (DSFR)](https://www.systeme-de-design.gouv.fr/) et [VueDsfr](https://vue-ds.fr/). Elle apporte des instructions, des agents et des skills. Elle n’exécute aucun code et ne collecte aucune donnée.

## Contenu

### Agents

À choisir dans la liste des agents du chat.

| Agent | Rôle |
| --- | --- |
| **DSFR Développeur** | Conçoit et code des interfaces, en HTML ou avec VueDsfr |
| **DSFR Auditeur** | Relit une interface et liste les écarts, sans modifier de fichier |

### Skills

Chargées au besoin par l’agent, ou appelées avec `/` dans le chat.

| Skill | Contenu |
| --- | --- |
| `vue-dsfr-composants` | Props, événements, slots, types et exemples des composants VueDsfr |
| `vue-dsfr-projet` | Installation, configuration, icônes, thèmes, migrations, recettes |
| `vue-dsfr-mesure-audience` | Mesure d’audience Eulerian : questions à se poser, domaine de collecte, consentement, contrôle |
| `dsfr-composants` | HTML, variantes, API JavaScript et accessibilité des composants DSFR |
| `dsfr-fondamentaux` | Grille, espacements, couleurs, typographie, icônes |
| `dsfr-formulaires-pages` | Modèles de formulaires, connexion, inscription, pages d’erreur |
| `dsfr-audit` | Liste de contrôle DSFR et accessibilité |

### Instructions

Deux jeux de règles, `DSFR` et `VueDsfr`, que le chat charge quand la tâche s’y prête. Elles ne s’appliquent pas aux projets sans DSFR.

## Versions documentées

DSFR 1.14.4 et VueDsfr 9.5.0. VueDsfr 9.5.0 demande `@gouvfr/dsfr` `~1.14.4` : la documentation suit cette version plutôt que la dernière du DSFR.

La skill `vue-dsfr-mesure-audience` décrit un plugin apparu avec VueDsfr 9.5.0. Elle vérifie la version installée avant de l’ajouter.

## Développement

```bash
npm install
```

| Commande | Effet |
| --- | --- |
| `npm run generate` | Régénère `skills/*/references` depuis les sources officielles |
| `npm run validate` | Vérifie les métadonnées, les liens, et que les classes, variables et composants cités existent |
| `npm test` | Teste le script d’annonce des releases sur Discord |
| `npm run package` | Valide puis crée le fichier `.vsix` |

Pour essayer l’extension, ouvrez le dossier dans VS Code et appuyez sur `F5`.

Ne modifiez pas les dossiers `references` à la main : ils sont écrasés par la génération. Le reste (`SKILL.md`, `agents`, `instructions`) s’écrit à la main.

### Suivre une nouvelle version

1. Changez les versions de `@gouvfr/dsfr` et `@gouvminint/vue-dsfr` dans `package.json`, en gardant un DSFR accepté par VueDsfr.
2. Lancez `npm install`, `npm run generate`, puis `npm run validate`.
3. Relisez les différences et mettez à jour les versions citées dans ce fichier et dans `NOTICE.md`.

### Publier

Les commits suivent les [Commits conventionnels](https://www.conventionalcommits.org/fr/v1.0.0/). À chaque `feat` ou `fix` poussé sur `main`, release-please ouvre ou met à jour une PR de version, avec le numéro et le journal des modifications. Fusionner cette PR crée la release GitHub et publie l’extension sur le Marketplace.

Ne changez pas `version` dans `package.json` à la main. Si la publication échoue, relancez le job `publish` en échec.

Une fois l’extension publiée, le job `notify-discord` annonce la release sur Discord. Il lit l’URL du webhook dans le secret `DISCORD_RELEASE_WEBHOOK_URL`. S’il échoue, il se relance seul, sans republier l’extension.

## Licence

Code et textes originaux sous licence MIT. Les documentations du DSFR et de VueDsfr gardent leur licence : voir `NOTICE.md`.

Cette extension n’est pas un produit officiel du Service d’information du Gouvernement. Le DSFR est réservé aux sites et applications de l’État.
