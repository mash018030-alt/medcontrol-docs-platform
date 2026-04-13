/**
 * Из HTML экспорта Google Docs в репозитории находит классы с background-color #ff0000
 * в блоке <style> и печатает сгруппированный текст узлов с этими классами.
 *
 * Использование (из корня репо):
 *   node engine/scripts/extract-google-html-red-background.mjs
 *   node engine/scripts/extract-google-html-red-background.mjs path/to/file.html
 *
 * Зависимость: devDependency `node-html-parser` в engine/.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse, HTMLElement } from 'node-html-parser'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const defaultHtml = path.join(
  root,
  'content/references/manuals/Moblie/extract/1..MCMoblie..html',
)

const htmlPath = process.argv[2] ? path.resolve(process.argv[2]) : defaultHtml

function redBackgroundClassesFromStyle(cssText) {
  const classes = new Set()
  const re = /\.([a-z0-9]+)\s*\{[^}]*background-color\s*:\s*#ff0000\b[^}]*\}/gi
  for (const m of cssText.matchAll(re)) classes.add(m[1])
  return classes
}

function decodeBasicEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number.parseInt(n, 10)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(Number.parseInt(h, 16)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function collectText(el) {
  if (!el.childNodes) return ''
  let out = ''
  for (const ch of el.childNodes) {
    if (ch.nodeType === 3) out += ch.rawText ?? ''
    else if (ch instanceof HTMLElement) out += collectText(ch)
  }
  return decodeBasicEntities(out)
}

function hasRedClass(className, redClasses) {
  if (!className) return false
  const parts = className.split(/\s+/).filter(Boolean)
  return parts.some((c) => redClasses.has(c))
}

const raw = fs.readFileSync(htmlPath, 'utf8')
const styleMatch = raw.match(/<style[^>]*>([\s\S]*?)<\/style>/i)
const redClasses = styleMatch ? redBackgroundClassesFromStyle(styleMatch[1]) : new Set()

if (redClasses.size === 0) {
  console.error('В <style> не найдено правил background-color:#ff0000 для классов.')
  console.error('Файл:', path.relative(root, htmlPath))
  process.exit(2)
}

const doc = parse(raw, { blockTextElements: { script: true, style: true } })
const chunks = []

function walk(node) {
  if (!(node instanceof HTMLElement)) return
  if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return
  if (hasRedClass(node.getAttribute('class'), redClasses)) {
    const text = collectText(node).replace(/\s+/g, ' ').trim()
    if (text.length > 1) chunks.push({ tag: node.tagName.toLowerCase(), text })
  }
  for (const ch of node.childNodes) walk(ch)
}

walk(doc)

console.log('Файл:', path.relative(root, htmlPath))
console.log('Классы с красным фоном (#ff0000):', [...redClasses].join(', '))
console.log('Фрагментов с текстом:', chunks.length)
console.log('---')
for (const { tag, text } of chunks) {
  const preview = text.length > 500 ? `${text.slice(0, 500)}…` : text
  console.log(`[${tag}] ${preview}`)
  console.log('---')
}
