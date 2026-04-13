/**
 * Регламент контента MedControl: горизонтальные линии в markdown статей документации.
 * Лежит рядом с `content/`, а не в движке — это правила оформления материалов, не код UI.
 *
 * Запуск из корня репозитория:
 *   node content/scripts/check-md-horizontal-rules.mjs
 * Из каталога engine (после npm ci):
 *   npm run check:md-rules
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const CONTENT_ROOT = path.resolve(__dirname, '..')

/** Только статьи документации (без новостей, repo_docs, references — там допустимы старые разделители). */
const DOC_MARKDOWN_ROOTS = [path.join(CONTENT_ROOT, '0_docs'), path.join(CONTENT_ROOT, '1_Moblie')]

const HR_LINE = /^\s*---\s*$/
const OLD_HR = /^\s*(\*\s*){2,3}\*?\s*$|^\s*-\s*\*\s*\*\s*$/
const HEADING = /^#{1,6}\s+\S/

function walkMdFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, name.name)
    if (name.isDirectory()) walkMdFiles(full, out)
    else if (name.isFile() && name.name.endsWith('.md')) out.push(full)
  }
  return out
}

function stripYamlFrontmatter(lines) {
  if (lines.length === 0) return lines
  if (lines[0].trim() !== '---') return lines
  let i = 1
  while (i < lines.length && lines[i].trim() !== '---') i++
  if (i >= lines.length) return lines
  return lines.slice(i + 1)
}

function checkFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8')
  const lines = raw.split(/\r?\n/)
  const rel = path.relative(CONTENT_ROOT, filePath).replace(/\\/g, '/')

  const errors = []
  let inFence = false

  const contentLines = stripYamlFrontmatter(lines)

  for (let i = 0; i < contentLines.length; i++) {
    const line = contentLines[i]
    const t = line.trim()

    if (t.startsWith('```')) {
      inFence = !inFence
      continue
    }
    if (inFence) continue

    if (OLD_HR.test(line)) {
      errors.push(`${rel}:${i + 1}: запрещённый разделитель (* * * / - * *); используйте --- по правилам или уберите.`)
      continue
    }

    if (!HR_LINE.test(line)) continue

    let j = i + 1
    while (j < contentLines.length && contentLines[j].trim() === '') j++
    if (j >= contentLines.length) {
      errors.push(`${rel}:${i + 1}: --- в конце файла: после линии должен быть заголовок, не конец документа.`)
      continue
    }
    const next = contentLines[j].trim()
    if (!HEADING.test(next)) {
      errors.push(
        `${rel}:${i + 1}: после --- (строка ${j + 1}) ожидается заголовок #…, сейчас: «${next.slice(0, 60)}${next.length > 60 ? '…' : ''}».`,
      )
    }
  }

  return errors
}

function main() {
  if (!fs.existsSync(CONTENT_ROOT)) {
    console.error(`Каталог контента не найден: ${CONTENT_ROOT}`)
    process.exit(1)
  }
  const files = []
  for (const root of DOC_MARKDOWN_ROOTS) {
    if (fs.existsSync(root)) walkMdFiles(root, files)
  }
  const all = []
  for (const f of files) all.push(...checkFile(f))

  if (all.length) {
    console.error(`Ошибки правил горизонтальных линий (${all.length}):\n`)
    for (const e of all) console.error(e)
    console.error(
      `\nСправка для авторов: content/repo_docs/MARKDOWN-HORIZONTAL-RULES.md · для агента: .cursor/rules/docs-horizontal-lines-content.mdc`,
    )
    process.exit(1)
  }
  console.log(`check-md-horizontal-rules: OK, проверено ${files.length} файлов (content/0_docs, content/1_Moblie)`)
}

main()
