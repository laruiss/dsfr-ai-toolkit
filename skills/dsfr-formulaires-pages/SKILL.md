---
name: dsfr-formulaires-pages
description: Modèles DSFR de formulaires et de pages - nom et prénom, civilité, date, adresse électronique, téléphone, entreprise, connexion, création de compte, pages d’erreur 404, 500 et 503. À utiliser pour concevoir un formulaire, une page de connexion ou d’inscription, ou une page d’erreur d’un service de l’État.
---

# Formulaires et pages types

Commencez par les [règles générales des formulaires](./references/forms.md), puis lisez le modèle qui correspond au besoin.

| Besoin | Modèle |
| --- | --- |
| Nom et prénom | [name](./references/name.md) |
| Civilité | [civility](./references/civility.md) |
| Date | [date](./references/date.md) |
| Adresse électronique | [email](./references/email.md) |
| Téléphone | [tel](./references/tel.md) |
| Entreprise, SIRET | [company](./references/company.md) |
| Connexion | [login](./references/login.md) |
| Création de compte | [register](./references/register.md) |
| Pages 404, 500, 503 | [response](./references/response.md) |

Les modèles sont en HTML. Avec VueDsfr, gardez leur structure, leurs libellés et leurs attributs `autocomplete`, mais écrivez-les avec les composants de la skill `vue-dsfr-composants`.

## À retenir

- Demandez le moins d’informations possible.
- Les champs sont obligatoires par défaut. Une phrase en tête de formulaire le dit, et les champs facultatifs portent « (optionnel) » dans leur libellé.
- Le format attendu est écrit dans l’aide du champ, visible en permanence. Le `placeholder` ne remplace ni le libellé ni l’aide.
- Un message d’erreur dit comment corriger : « Saisissez une date au format JJ/MM/AAAA », pas « Champ invalide ».
- Les champs liés (boutons radio, cases à cocher, date en trois champs) sont dans un `fieldset` avec sa `legend`.
- Après un envoi en erreur, la saisie est conservée et le focus va au résumé des erreurs ou au premier champ en erreur.

## Exemple avec VueDsfr

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DsfrButton, DsfrInputGroup } from '@gouvminint/vue-dsfr'

const email = ref('')
const emailError = ref<string>()

function submit () {
  emailError.value = email.value.includes('@')
    ? undefined
    : 'Saisissez une adresse au format nom@domaine.fr'
}
</script>

<template>
  <form novalidate @submit.prevent="submit">
    <p>Sauf mention contraire « (optionnel) » dans le libellé, tous les champs sont obligatoires.</p>
    <DsfrInputGroup
      v-model="email"
      label="Adresse électronique"
      label-visible
      hint="Format attendu : nom@domaine.fr"
      type="email"
      name="email"
      autocomplete="email"
      :error-message="emailError"
    />
    <DsfrButton type="submit" label="Continuer" />
  </form>
</template>
```
