---
name: vue-dsfr-mesure-audience
description: Ajouter, configurer ou dépanner la mesure d’audience (analytics, statistiques, Eulerian) dans une application VueDsfr avec le plugin facultatif @gouvminint/vue-dsfr/analytics - questions à poser, domaine de collecte et variables d’environnement, consentement, pages vues, clics, recherche, tunnel. À utiliser dès qu’il est question d’Eulerian, de createDsfrAnalytics, de useDsfrAnalytics ou de statistiques de visite avec VueDsfr.
---

# Mesurer l’audience avec VueDsfr

Le plugin `createDsfrAnalytics` charge le module analytics du DSFR et le script Eulerian, puis envoie une page vue au chargement et à chaque changement de chemin de Vue Router. Il est facultatif.

Avancez dans cet ordre : vérifier le projet, poser les questions, installer, contrôler. N’inventez jamais un domaine de collecte, une entité ou un choix de consentement.

## 1. Vérifier le projet

- **La version installée contient-elle le plugin ?** Il faut VueDsfr 9.5.0 ou plus récent. Lisez la version dans `node_modules/@gouvminint/vue-dsfr/package.json`. Si elle est plus ancienne, proposez la mise à jour (skill `vue-dsfr-projet`) et attendez l’accord de l’utilisateur. Ne recopiez pas le code du plugin dans le projet.
- **Une mesure existe-t-elle déjà ?** Cherchez `eulerian`, `EA_push`, `window.dsfr`, `matomo`, `gtag`, `tarteaucitron`. Deux installations d’Eulerian compteraient les visites en double : retirez l’extrait de code Eulerian ou le JavaScript du DSFR déjà présent, avec l’accord de l’utilisateur.
- **Comment le projet est-il configuré ?** Relevez Vite ou Nuxt, les fichiers `.env*`, la configuration lue à l’exécution, les environnements déployés, la politique CSP, le bandeau de consentement et les `meta.title` des routes.

Les types installés font foi : `node_modules/@gouvminint/vue-dsfr/types/analytics/`. Le guide officiel est sur <https://vue-ds.fr/guide/mesure-audience>.

## 2. Poser les questions

Ne demandez que ce que le code ne dit pas, en un seul message, avec votre recommandation pour chaque point.

| Question | Recommandation |
| --- | --- |
| Avez-vous un compte Eulerian et un **domaine de collecte** ? | Sans domaine, préparez le code avec une variable vide : rien ne sera chargé. Pour un site de l’État, Eulerian relève du marché interministériel porté par le SIG : adressez-vous au référent mesure d’audience de votre entité. |
| Quels environnements faut-il mesurer ? | La production seule. Pour mesurer aussi la recette, demandez à votre interlocuteur Eulerian comment la séparer, pour ne pas fausser les chiffres. |
| La même construction est-elle déployée dans plusieurs environnements ? | Si oui, la configuration doit être lue à l’exécution (voir partie 3). |
| Quelle **entité** est responsable du site ? | Son nom officiel, écrit de la même façon sur tous ses sites. Le DSFR la considère comme obligatoire. |
| Mesure **exemptée** de consentement, ou soumise au **consentement** ? | C’est au responsable de traitement de décider, avec son DPO. Sans réponse, attendez le consentement (voir partie 5). |
| Faut-il suivre les clics ? | Non pour commencer. Ensuite `isActionEnabled: 'reduce'`, qui se limite aux éléments choisis. |
| Y a-t-il une recherche ou une démarche en plusieurs étapes à mesurer ? | Seulement si quelqu’un exploitera ces chiffres (voir partie 6). |

## 3. Le domaine et sa variable d’environnement

### Quelle valeur ?

Le domaine est fourni par Eulerian, dans son interface (installation du tag) ou par votre interlocuteur. Deux formes sont possibles :

| Forme | Exemple | Quand la choisir |
| --- | --- | --- |
| Sous-domaine de votre site | `xxxx.monsite.gouv.fr` | Recommandé par Eulerian, si vous pouvez modifier le DNS. Suivez ses instructions pour l’enregistrement à créer. |
| Domaine d’Eulerian | `xxxx.eulerian.io`, `xxxx.eulerian.net` | Pour démarrer sans intervention DNS |

Passer par un sous-domaine de votre site ne dispense pas des règles de consentement.

**La valeur est un nom d’hôte seul.** Le DSFR construit l’adresse du script en ajoutant lui-même `//` et le chemin. Corrigez toute autre forme avant de l’enregistrer :

| Valeur reçue | À enregistrer |
| --- | --- |
| `https://xxxx.eulerian.io` | `xxxx.eulerian.io` |
| `xxxx.eulerian.io/` ou `xxxx.eulerian.io/ea.js` | `xxxx.eulerian.io` |
| L’extrait de code complet du tag | Le domaine passé en argument à la fin de l’extrait, avant `'EA_push'` |
| `www.eulerian.com`, `eulerian.io` ou l’adresse de l’interface | Aucune : ce n’est pas un domaine de collecte, redemandez-le |
| L’adresse du site mesuré | Aucune : redemandez le domaine de collecte |

### Quelle variable ?

| Projet | Variable |
| --- | --- |
| Vite | `VITE_DSFR_ANALYTICS_DOMAIN` et `VITE_DSFR_ANALYTICS_ENVIRONMENT` |
| Nuxt | `NUXT_PUBLIC_ANALYTICS_DOMAIN` et `NUXT_PUBLIC_ANALYTICS_ENVIRONMENT`, pour `runtimeConfig.public` |

- Sans le préfixe `VITE_`, la variable n’arrive pas dans le navigateur.
- Le domaine n’est pas un secret : il est visible dans le navigateur. N’y mettez jamais les identifiants du compte Eulerian.
- Laissez la variable vide en développement et documentez-la dans `.env.example`. Ne mettez pas le domaine de production dans `.env`, que Vite charge dans tous les modes.
- L’environnement vaut `development`, `stage` ou `production`. Ne le déduisez pas de `import.meta.env.PROD`, qui est vrai aussi pour une recette construite avec `vite build`.
- Vite écrit ces valeurs dans les fichiers **au moment de la construction**. Changer la variable d’un conteneur déjà construit n’a aucun effet. Si une même image sert à plusieurs environnements, utilisez le mécanisme de configuration à l’exécution du projet (par exemple un `config.json` lu avant de créer l’application).

```bash
# .env.example
# Domaine de collecte Eulerian : nom d’hôte seul, sans https:// ni chemin. Vide = aucune mesure.
VITE_DSFR_ANALYTICS_DOMAIN=
# development, stage ou production
VITE_DSFR_ANALYTICS_ENVIRONMENT=development
```

Si une politique CSP existe, autorisez le domaine dans `script-src`, puis complétez les autres directives d’après les blocages signalés dans la console.

## 4. Installer

Avec Vite, après `app.use(router)` :

```ts
// src/mesure-audience.ts
import type { DsfrAnalyticsEnvironment } from '@gouvminint/vue-dsfr/analytics'
import type { App } from 'vue'
import type { Router } from 'vue-router'

import { createDsfrAnalytics } from '@gouvminint/vue-dsfr/analytics'

export function installerMesureAudience (app: App, router: Router) {
  const domain = import.meta.env.VITE_DSFR_ANALYTICS_DOMAIN
  if (!domain) {
    return
  }
  app.use(createDsfrAnalytics({
    router,
    domain,
    site: {
      environment: import.meta.env.VITE_DSFR_ANALYTICS_ENVIRONMENT as DsfrAnalyticsEnvironment,
      entity: 'Nom officiel de l’entité',
    },
  }))
}
```

Avec Nuxt, dans un plugin **universel** (pas `.client`, car `useDsfrAnalytics` est aussi appelé au rendu serveur). Déclarez `analyticsDomain` et `analyticsEnvironment` dans `runtimeConfig.public` :

```ts
// plugins/mesure-audience.ts
import { createDsfrAnalytics } from '@gouvminint/vue-dsfr/analytics'

export default defineNuxtPlugin((nuxtApp) => {
  const { analyticsDomain, analyticsEnvironment } = useRuntimeConfig().public
  if (analyticsDomain) {
    nuxtApp.vueApp.use(createDsfrAnalytics({
      router: useRouter(),
      domain: analyticsDomain,
      site: { environment: analyticsEnvironment, entity: 'Nom officiel de l’entité' },
    }))
  }
})
```

`useDsfrAnalytics()` lève une erreur quand le plugin n’est pas installé, donc aussi en développement sans domaine. Dans les composants, passez par un composable qui l’accepte :

```ts
// src/composables/useMesureAudience.ts
import { dsfrAnalyticsKey } from '@gouvminint/vue-dsfr/analytics'
import { inject } from 'vue'

/** `undefined` quand la mesure n’est pas installée : appelez `mesure?.setSearch(…)`. */
export const useMesureAudience = () => inject(dsfrAnalyticsKey, undefined)
```

### Décrire les pages

- Donnez un `meta.title` à chaque route. Sinon, le plugin lit `document.title`, qui peut être encore celui de la page précédente.
- Ajoutez `meta.analytics` (`template`, `group`, `theme`…) avec un petit vocabulaire stable. Sans lui, la page est classée dans `autres`.
- Pour une valeur qui dépend de la route, utilisez l’option `getPage`. N’y mettez ni nom, ni numéro de dossier, ni autre donnée personnelle. Si un chemin en contient (`/dossiers/12345`), remplacez aussi `path`, par exemple par `/dossiers/:id`.
- Gardez `pagePath: 'path'`. `fullPath` envoie la requête et l’ancre, qui peuvent contenir des données personnelles.

## 5. Consentement

Le plugin ne gère pas de bandeau et charge Eulerian **dès son installation**. Installer VueDsfr ou Eulerian ne rend pas la mesure exemptée.

**Mesure exemptée.** La CNIL la réserve à une mesure strictement limitée au site, pour le compte exclusif de l’éditeur, avec des statistiques anonymes. Elle ne certifie aucune solution. À faire valider par le DPO :

- côté Eulerian, paramétrer la « collecte minimale » décrite dans son [guide de paramétrage](https://www.cnil.fr/sites/cnil/files/atoms/files/eulerian_-_guide_de_parametrage.pdf), une durée de conservation de 25 mois au plus et un cookie de 13 mois au plus ;
- côté application, informer les visiteurs et leur permettre de s’opposer, avec `disable()` ;
- ne pas transmettre d’identifiant (`connectUser`) ni de termes de recherche : ce guide demande de les désactiver.

Voir aussi la [page de la CNIL](https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience).

**Mesure soumise au consentement.** Rien ne doit être chargé avant l’accord. Le DSFR ne charge pas Eulerian si la clé `_EA_` est dans `localStorage`. Posez-la avant l’installation tant que le visiteur n’a pas accepté :

```ts
// Avant app.use(createDsfrAnalytics(…)), dans le navigateur seulement.
// `mesureAcceptee` vient du bandeau de consentement de l’application.
if (!mesureAcceptee) {
  localStorage.setItem('_EA_', '1')
}
```

Quand le visiteur change d’avis, appelez `enable()` ou `disable()`. Un refus prend effet tout de suite. Un accord demande un rechargement si Eulerian n’a pas été chargé, ce que `ready` indique :

```ts
async function choisirMesure (accepte: boolean) {
  if (!mesure) {
    return
  }
  if (!accepte) {
    await mesure.disable()
    return
  }
  await mesure.enable()
  if (!await mesure.ready) {
    window.location.reload()
  }
}
```

Sans rechargement, les envois reprennent à la page vue suivante. N’appelez `choisirMesure` que sur une action du visiteur, jamais au chargement : si un bloqueur empêche Eulerian de se charger, la page se rechargerait en boucle.

## 6. Recherche, tunnel et clics

`setSearch`, `setFunnel` et `setUser` préparent les données **sans les envoyer**. Elles partent avec la collecte suivante : `collect()` ou, à défaut, la prochaine page vue. La recherche et le tunnel ne sont envoyés qu’une fois ; les informations sur l’utilisateur restent jointes à toutes les collectes.

- **La navigation suit** (page de résultats, étape avec sa propre route) : renseignez les données juste avant `router.push()`, sans `collect()`.
- **Le chemin ne change pas** (résultats sur la même page) : appelez `collect()`. Si la page a déjà été comptée, cela ajoute une page vue pour le même chemin : prévenez l’utilisateur.
- **Une fois par événement** : une recherche validée ou une étape franchie, jamais à chaque frappe.
- **N’attendez pas `collect()`** avant de répondre au visiteur : dans un onglet masqué, l’envoi attend que l’onglet soit affiché.

```ts
const mesure = useMesureAudience()

function mesurerRecherche (terms: string, results: number) {
  mesure?.setSearch({ terms, results })
  mesure?.collect()
}
```

Les termes d’une recherche peuvent contenir des données personnelles (nom, numéro) : au besoin, n’envoyez que le nombre de résultats.

Pour les clics, avec `isActionEnabled: 'reduce'`, posez `data-fr-analytics-action` sur les éléments à suivre. Donnez-leur un `id` unique, parlant et stable : il figure dans les rapports. N’utilisez ni `useId()`, ni `useRandomId()`, ni l’index d’une liste.

Les ouvertures d’accordéons, de modales, d’onglets et de menus ne sont pas mesurées par le plugin.

`connectUser` n’est à utiliser que sur demande explicite, avec l’accord du DPO, un identifiant qui n’est pas celui de la session et une adresse électronique hachée en SHA-256, jamais en clair.

## 7. Contrôler

1. Sans domaine, l’application démarre et aucune requête ne part vers Eulerian.
2. Avec le domaine, définissez `window.dsfr = { verbose: true }` avant l’installation, ou ajoutez `?verbose=true` à l’adresse en production. Filtrez la console sur `analytics` : un `analytics collector` par page.
3. Dans l’onglet Réseau, le script vient de `https://<domaine>/…`. Une adresse contenant `https//` ou `//` en double signale une variable mal remplie.
4. Avec consentement, aucune requête ne part avant l’accord ni après un refus. Fiez-vous à l’onglet Réseau : après un refus, la console affiche encore des messages `analytics`, alors que rien n’est transmis.
5. Les pages vues apparaissent dans l’interface Eulerian. Seul l’utilisateur peut le vérifier.

| Symptôme | Cause probable |
| --- | --- |
| Aucune requête, variable renseignée | Préfixe `VITE_` absent, serveur non relancé, ou variable changée après la construction |
| Script introuvable | Domaine erroné, DNS incomplet, ou domaine récent (Eulerian annonce jusqu’à 48 heures) |
| Script bloqué | Bloqueur de publicité, protection du navigateur ou CSP |
| Script d’environ 2 Ko, fait de fonctions vides | Compte Eulerian pas encore actif pour la collecte |
| Rien n’est chargé dans un seul navigateur | Refus mémorisé : `localStorage.getItem('_EA_')` vaut `'1'` |
| `plugin de mesure d’audience n’est pas installé` | `useDsfrAnalytics()` appelé sans domaine : utilisez le composable de la partie 4 |
| Pages comptées en double | Extrait Eulerian ou JavaScript du DSFR aussi présent dans la page |

Terminez en listant les variables à renseigner dans chaque environnement, ce qui reste à valider avec le DPO et ce que vous n’avez pas pu vérifier.
