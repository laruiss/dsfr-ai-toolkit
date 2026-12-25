// Génère skills/*/references à partir des sources officielles.
// Les versions sont celles des devDependencies @gouvfr/dsfr et @gouvminint/vue-dsfr.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { parse } from 'yaml'

const root = resolve(import.meta.dirname, '..')
const dsfrRoot = join(root, 'node_modules/@gouvfr/dsfr')
const version = name => JSON.parse(readFileSync(join(root, 'node_modules', name, 'package.json'), 'utf8')).version
const dsfrVersion = version('@gouvfr/dsfr')
const vueDsfrVersion = version('@gouvminint/vue-dsfr')

const read = path => readFileSync(path, 'utf8')
const tidy = text => `${text.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim()}\n`

function resetReferences (skill) {
  const dir = join(root, 'skills', skill, 'references')
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  return dir
}

function writeIndex (dir, title, entries) {
  const rows = entries
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ name, description }) => `| [${name}](./${name}.md) | ${description.replace(/\s+/g, ' ').replaceAll('|', '\\|')} |`)
  writeFileSync(join(dir, '_index.md'), `# ${title}\n\n| Fichier | Contenu |\n| --- | --- |\n${rows.join('\n')}\n`)
}

// --- DSFR -----------------------------------------------------------------

function splitFrontmatter (text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/)
  return match ? { data: parse(match[1]), body: text.slice(match[0].length) } : { data: {}, body: text }
}

/** Retire la navigation, les images et les directives propres au site du DSFR. */
function cleanDsfr (body) {
  return tidy(body
    .replace(/^:::dsfr-doc-tab-navigation\n[\s\S]*?^:::\n/gm, '')
    .replace(/^:{3,}dsfr-doc-guideline\[(.*?)\].*$/gm, '**$1**')
    .replace(/^:{3,}fr-table\[(.*?)\].*$/gm, '**$1**\n')
    .replace(/^:{2,}[a-z].*$/gm, '')
    .replace(/^:{3,}\s*$/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    // Les liens relatifs pointent vers l’arborescence du site : on garde le libellé.
    .replace(/\[([^\]]+)\]\((?:\.{1,2}\/|path:)[^)]*\)/g, '$1'))
}

function dsfrReference (docDir, sections) {
  const parts = sections
    .map(([file, title]) => [join(docDir, file), title])
    .filter(([file]) => existsSync(file))
    .map(([file, title]) => ({ title, ...splitFrontmatter(read(file)) }))
  if (!parts.length) {
    return
  }
  const { data } = parts[0]
  const source = `> Source : documentation officielle du DSFR, \`@gouvfr/dsfr\` ${dsfrVersion}, licence Etalab 2.0 (extrait nettoyé).`
  const body = parts.map(({ title, body }) => (title ? `# ${title}\n\n` : '') + cleanDsfr(body)).join('\n')
  return { description: data.excerpt ?? data.description ?? data.title ?? '', text: tidy(`${source}\n\n${body}`) }
}

function generateDsfr (skill, title, groups) {
  const out = resetReferences(skill)
  const entries = []
  for (const { base, sections, keep = () => true } of groups) {
    for (const name of readdirSync(base).filter(keep).sort()) {
      const direct = join(base, name)
      const nested = join(direct, '_part/doc')
      const reference = dsfrReference(existsSync(nested) ? nested : direct, sections)
      if (reference) {
        writeFileSync(join(out, `${name}.md`), reference.text)
        entries.push({ name, description: reference.description })
      }
    }
  }
  writeIndex(out, title, entries)
  return entries.length
}

/** Les liens vers des pages non reprises deviennent du texte. */
function fixLinks (dir) {
  for (const file of readdirSync(dir)) {
    const path = join(dir, file)
    writeFileSync(path, read(path).replace(/\[([^\]]+)\]\((\.{1,2}\/[^)#\s]+)(#[^)\s]*)?\)/g, (all, label, target, hash = '') => {
      if (existsSync(resolve(dir, target))) {
        return all
      }
      return existsSync(resolve(dir, `${target}.md`)) ? `[${label}](${target}.md${hash})` : label
    }))
  }
}

// --- VueDsfr --------------------------------------------------------------

const isPublic = name => /^(?:Dsfr|Edsfr|VIcon)/.test(name) && !/Demo/.test(name)

/** Les démos importent les fichiers internes du dépôt : on les ramène à l’API publique. */
function publicImports (code) {
  return code
    .replace(/import type \{([^}]+)\} from '[^']*\/(?:(?:Dsfr|Edsfr|VIcon)[^']*|common-types)'/g, 'import type {$1} from \'@gouvminint/vue-dsfr\'')
    .replace(/import (type )?(\w+) from '[^']*\/(\w+)\.vue'/g, (all, type = '', local, file) => isPublic(file)
      ? `import ${type}{ ${local === file ? file : `${file} as ${local}`} } from '@gouvminint/vue-dsfr'`
      : all)
    .replace(/from '[^']*\/(?:composables|index|use(?:Scheme|Tabs|Collapsable|AutocompleteSearch))(?:\.[jt]s)?'/g, 'from \'@gouvminint/vue-dsfr\'')
}

function cleanVueDsfr (text, dir, repo, componentsPath) {
  const include = (_, target, label) => {
    const path = target.startsWith('@/') ? join(repo, target.slice(2)) : resolve(dir, target)
    if (!existsSync(path)) {
      throw new Error(`Inclusion introuvable : ${target} (depuis ${dir})`)
    }
    return `\n${label ?? basename(path)} :\n\n\`\`\`${path.split('.').pop()}\n${publicImports(read(path)).trim()}\n\`\`\`\n`
  }
  return tidy(text
    .replace(/<llm-exclude>[\s\S]*?<\/llm-exclude>/g, '')
    .replace(/<Story[\s\S]*?<\/Story>/g, '')
    // Les `<script setup>` de page (hors blocs de code) importent les démos du site.
    .replace(/^(```|~~~)[\s\S]*?^\1|^<script setup[^>]*>[\s\S]*?^<\/script>/gm, all => (all.startsWith('<script') ? '' : all))
    .replace(/^[ \t]*<<<\s*(\S+?)(?:\{[^}]*\})?(?:[ \t]+\[(.*?)\])?[ \t]*$/gm, include)
    .replace(/^[ \t]*:::\s*(?:tip|info|warning|danger|details)[ \t]*(.*)$/gm, (_, label) => `**${label || 'À noter'}**`)
    .replace(/^[ \t]*:::.*$/gm, '')
    .replace(/\]\((?:\/|\.\.\/)composants\/(\w+)(?:\.md)?(#[^)]*)?\)/g, (_, name, hash = '') => `](${componentsPath}/${name}.md${hash})`)
    .replace(/\]\(\/(?!\/)([^)]*)\)/g, '](https://vue-ds.fr/$1)')
    .replace(/<VIcon\s[^>]*\/>\s*/g, all => (/file-type-storybook/.test(all) ? '' : all)))
}

const firstParagraph = text => text.split('\n').find(line => /^[A-ZÀ-Ý]/.test(line) && !/^(?:Source|import|La story|La documentation)/.test(line)) ?? ''

function generateVueDsfr (repo) {
  const source = `> Source : VueDsfr ${vueDsfrVersion}, licence MIT (extrait nettoyé).`
  const emit = (out, name, path, componentsPath) => {
    const text = cleanVueDsfr(splitFrontmatter(read(path)).body, dirname(path), repo, componentsPath)
    writeFileSync(join(out, `${name}.md`), `${source}\n\n${text}`)
    return { name, description: firstParagraph(text) }
  }

  const componentsOut = resetReferences('vue-dsfr-composants')
  const components = join(repo, 'src/components')
  const entries = readdirSync(components, { recursive: true })
    .filter(path => /^[^/]+\/[^/]+\.md$/.test(path) && isPublic(basename(path)))
    .map(path => emit(componentsOut, basename(path, '.md'), join(components, path), '.'))
  writeIndex(componentsOut, 'Composants VueDsfr', entries)

  const projectOut = resetReferences('vue-dsfr-projet')
  const pages = {
    'pour-commencer': 'docs/guide/pour-commencer.md',
    'icones': 'docs/guide/icones.md',
    'pictogrammes': 'docs/guide/pictogrammes.md',
    'migrations': 'docs/guide/migrations.md',
    'recette-toaster': 'docs/recettes/toaster.md',
    'recette-bouton-dans-header': 'docs/recettes/bouton-dans-header.md',
    'recette-autocompletion': 'docs/recettes/autocompletion.md',
    'useScheme': 'src/composables/useScheme.md',
    'useAutocompleteSearch': 'src/composables/useAutocompleteSearch.md',
  }
  writeIndex(projectOut, 'Guides, recettes et composables VueDsfr', Object.entries(pages).map(([name, path]) => emit(projectOut, name, join(repo, path), '../../vue-dsfr-composants/references')))
  fixLinks(componentsOut)
  fixLinks(projectOut)
  return entries.length
}

// --------------------------------------------------------------------------

const src = join(dsfrRoot, 'src/dsfr')
const componentSections = [['index.md', ''], ['code/index.md', 'Code'], ['accessibility/index.md', 'Accessibilité']]
console.log('DSFR', dsfrVersion)
console.log('  composants :', generateDsfr('dsfr-composants', 'Composants DSFR', [{
  base: join(src, 'component'),
  sections: componentSections,
  // Les sources documentent aussi des composants non publiés : seul `dist` fait foi.
  keep: name => existsSync(join(dsfrRoot, 'dist/component', name)),
}]))
console.log('  fondamentaux :', generateDsfr('dsfr-fondamentaux', 'Fondamentaux DSFR', [{ base: join(src, 'core/_part/doc'), sections: [['index.md', '']] }]))
console.log('  modèles :', generateDsfr('dsfr-formulaires-pages', 'Modèles de blocs et de pages DSFR', [
  { base: join(src, 'layout/pattern'), sections: componentSections },
  { base: join(src, 'layout/page'), sections: componentSections },
]))

const tmp = mkdtempSync(join(tmpdir(), 'vue-dsfr-'))
try {
  // La documentation Markdown n’est pas publiée sur npm : on la lit au tag correspondant.
  execFileSync('git', ['-c', 'advice.detachedHead=false', 'clone', '--quiet', '--depth', '1', '--branch', `v${vueDsfrVersion}`, 'https://github.com/dnum-mi/vue-dsfr.git', tmp], { stdio: 'inherit' })
  console.log('VueDsfr', vueDsfrVersion)
  console.log('  composants :', generateVueDsfr(tmp))
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
