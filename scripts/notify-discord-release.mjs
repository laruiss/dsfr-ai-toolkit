// Publie sur Discord le journal des modifications d’une release GitHub.
//
// Le webhook natif de GitHub vers Discord n’affiche qu’un lien vers la release, et son format
// n’est pas configurable : le message est donc construit ici.
//
// Usage :
//   gh release view v0.2.0 --json name,tagName,url,body | node scripts/notify-discord-release.mjs [--dry-run]
//
// L’URL du webhook est lue dans la variable d’environnement DISCORD_RELEASE_WEBHOOK_URL.
import { text } from 'node:stream/consumers'

/** Taille maximale de la description d’un embed Discord */
export const MAX_DESCRIPTION_LENGTH = 4096

const BLUE_FRANCE = 0x000091

/** Retire des notes de release-please le titre de version et les liens vers les commits */
export function formatNotes(notes) {
  return notes
    .replace(/\r\n/g, '\n')
    // Le titre de version est déjà celui de l’embed
    .replace(/^\s*##? .*\n?/, '')
    .replace(/ \(\[[0-9a-f]{7,40}\]\([^)\s]*\/commit\/[0-9a-f]+\)\)/g, '')
    // Discord ajoute déjà une marge après les titres
    .replace(/^(#{1,6} .*)\n{2,}/gm, '$1\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** Coupe un journal trop long entre deux lignes, pour ne pas casser un lien, et renvoie vers la release */
export function truncateChangelog(changelog, url) {
  if (changelog.length <= MAX_DESCRIPTION_LENGTH) return changelog

  const suffix = `\n\n[… Lire la suite](${url})`
  const available = changelog.slice(0, MAX_DESCRIPTION_LENGTH - suffix.length + 1)
  return available.slice(0, Math.max(available.lastIndexOf('\n'), 0)).trimEnd() + suffix
}

export function createDiscordPayload({ name, tagName, url, body }) {
  return {
    allowed_mentions: { parse: [] },
    embeds: [{
      title: `🔖 DSFR & VueDsfr – Boîte à outils IA ${name || tagName}`,
      url,
      description: truncateChangelog(formatNotes(body ?? ''), url),
      color: BLUE_FRANCE,
    }],
  }
}

/** Retire le suffixe `/github` : ce point d’entrée n’accepte que les événements envoyés par GitHub */
export function normalizeWebhookUrl(url) {
  return url.trim().replace(/\/github\/?$/, '')
}

if (import.meta.main) {
  const payload = createDiscordPayload(JSON.parse(await text(process.stdin)))

  if (process.argv.includes('--dry-run')) {
    console.log(JSON.stringify(payload, null, 2))
  } else {
    const webhookUrl = process.env.DISCORD_RELEASE_WEBHOOK_URL
    if (!webhookUrl) throw new Error('La variable DISCORD_RELEASE_WEBHOOK_URL est absente')

    const response = await fetch(normalizeWebhookUrl(webhookUrl), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) throw new Error(`Discord a répondu ${response.status} : ${await response.text()}`)
  }
}
