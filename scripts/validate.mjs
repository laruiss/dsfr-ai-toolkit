// Vérifie les fichiers livrés : métadonnées, déclarations du package.json, liens,
// et existence réelle des classes, variables et composants cités dans les textes écrits à la main.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { parse } from 'yaml'

const root = resolve(import.meta.dirname, '..')
const read = path => readFileSync(join(root, path), 'utf8')
const errors = []
const check = (ok, message) => ok || errors.push(message)

const { contributes } = JSON.parse(read('package.json'))
const files = {
  chatInstructions: readdirSync(join(root, 'instructions')).map(name => `instructions/${name}`),
  chatAgents: readdirSync(join(root, 'agents')).map(name => `agents/${name}`),
  chatSkills: readdirSync(join(root, 'skills')).map(name => `skills/${name}/SKILL.md`),
}

const css = read('node_modules/@gouvfr/dsfr/dist/dsfr.css') + read('node_modules/@gouvfr/dsfr/dist/utility/utility.css')
const classes = new Set([...css.matchAll(/\.(fr-[\w-]+)/g)].map(match => match[1]))
const variables = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(match => match[1]))
const types = 'node_modules/@gouvminint/vue-dsfr/types'
const components = new Set(readdirSync(join(root, types), { recursive: true })
  .map(path => basename(path))
  .filter(name => name.endsWith('.vue.d.ts'))
  .map(name => name.replace('.vue.d.ts', '')))
// Exports publics qui ne sont pas des composants. Ceux de `/analytics` existent depuis VueDsfr 9.5.0.
const otherNames = new Set(['vueDsfrComponentResolver', 'dsfrAnalyticsKey', 'DsfrAnalyticsEnvironment'])
check(classes.size > 500 && variables.size > 100 && components.size > 80, 'Sources DSFR ou VueDsfr illisibles')

for (const [point, paths] of Object.entries(files)) {
  const declared = contributes[point].map(({ path }) => path.replace('./', ''))
  for (const path of new Set([...paths, ...declared])) {
    check(declared.includes(path), `${path} : non déclaré dans contributes.${point}`)
    if (!existsSync(join(root, path))) {
      errors.push(`${path} : fichier absent`)
      continue
    }
    const text = read(path)
    const { name, description } = parse(text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '') ?? {}
    check(name && description, `${path} : name et description obligatoires`)
    check((description ?? '').length <= 1024, `${path} : description de plus de 1024 caractères`)
    if (point === 'chatSkills') {
      check(name === basename(dirname(path)), `${path} : name doit être identique au dossier`)
      check(/^[a-z0-9-]{1,64}$/.test(name), `${path} : name invalide`)
    }
    for (const [, className] of text.matchAll(/(?<![\w-])(fr-[a-z0-9]+(?:-{1,2}[a-z0-9]+|__[a-z0-9]+)*)(?![\w*-]|\.)/g)) {
      check(classes.has(className), `${path} : classe inconnue ${className}`)
    }
    for (const [, variable] of text.matchAll(/(--(?:text|background|border|artwork)-[a-z0-9-]+)/g)) {
      check(variables.has(variable), `${path} : variable inconnue ${variable}`)
    }
    for (const [, component] of text.matchAll(/\b(E?[Dd]sfr[A-Z]\w+)\b(?!Props)/g)) {
      check(components.has(component.replace(/Props$/, '')) || otherNames.has(component), `${path} : composant inconnu ${component}`)
    }
  }
}

for (const entry of readdirSync(join(root, 'skills'), { recursive: true }).filter(path => path.endsWith('.md'))) {
  const path = join(root, 'skills', entry)
  const text = readFileSync(path, 'utf8').replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
  for (const [, target] of text.matchAll(/\]\((\.{1,2}\/[^)#\s]+)/g)) {
    check(existsSync(resolve(dirname(path), target)), `${relative(root, path)} : lien cassé ${target}`)
  }
}

if (errors.length) {
  console.error(errors.map(error => `✗ ${error}`).join('\n'))
  process.exit(1)
}
console.log(`✓ ${files.chatInstructions.length} instructions, ${files.chatAgents.length} agents, ${files.chatSkills.length} skills`)
