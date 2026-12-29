import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createDiscordPayload, formatNotes, MAX_DESCRIPTION_LENGTH, normalizeWebhookUrl, truncateChangelog } from './notify-discord-release.mjs'

const url = 'https://github.com/laruiss/dsfr-ai-toolkit/releases/tag/v0.2.0'
const body = `## [0.2.0](https://github.com/laruiss/dsfr-ai-toolkit/compare/v0.1.0...v0.2.0) (2026-12-25)


### Nouveautés

* 🎨 ajoute l’icône de l’extension ([aeb8cc6](https://github.com/laruiss/dsfr-ai-toolkit/commit/aeb8cc6e9dad921f3029fde0f7de0e5a46e06e83))


### Corrections

* corrige un lien ([#7](https://github.com/laruiss/dsfr-ai-toolkit/issues/7)) ([0c8dea6](https://github.com/laruiss/dsfr-ai-toolkit/commit/0c8dea6b5cd0310c1658b9bfeeb0000000000000))`

test('retire le titre de version et les liens vers les commits, mais garde les issues', () => {
  assert.equal(formatNotes(body), `### Nouveautés
* 🎨 ajoute l’icône de l’extension

### Corrections
* corrige un lien ([#7](https://github.com/laruiss/dsfr-ai-toolkit/issues/7))`)
})

test('retire aussi le titre sans lien de la première version', () => {
  assert.equal(formatNotes('## 0.1.0 (2026-12-25)\n\n\n### Nouveautés\n\n* ajoute'), '### Nouveautés\n* ajoute')
})

test('construit un embed qui pointe vers la release, même sans nom ni notes', () => {
  const { embeds: [embed] } = createDiscordPayload({ tagName: 'v0.2.0', url })
  assert.match(embed.title, /v0\.2\.0$/)
  assert.equal(embed.url, url)
  assert.equal(embed.description, '')
})

test('laisse intact un journal à la taille limite', () => {
  const changelog = 'a'.repeat(MAX_DESCRIPTION_LENGTH)
  assert.equal(truncateChangelog(changelog, url), changelog)
})

test('coupe un journal trop long entre deux lignes et renvoie vers la release', () => {
  const line = '* une ligne du journal'
  const result = truncateChangelog(Array(500).fill(line).join('\n'), url)
  const [kept, suffix] = result.split('\n\n')
  assert.ok(result.length <= MAX_DESCRIPTION_LENGTH)
  assert.ok(kept.split('\n').every(keptLine => keptLine === line))
  assert.ok(suffix.includes(url))
})

test('retire le suffixe /github de l’URL du webhook', () => {
  const webhook = 'https://discord.com/api/webhooks/1/jeton'
  for (const value of [webhook, `${webhook}/github`, `${webhook}/github/`, `${webhook}\n`]) {
    assert.equal(normalizeWebhookUrl(value), webhook)
  }
})
