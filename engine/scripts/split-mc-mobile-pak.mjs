/**
 * Разбиение монолита «Работа с ПАК» на подстатьи в `articles/rabota_s_pak/`.
 * Источник: `01_rabota_s_pak.md` (если есть) или `rabota_s_pak/_import_source.md`.
 * Запуск из корня репозитория: node engine/scripts/split-mc-mobile-pak.mjs
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '../..')
const outDir = path.join(root, 'content/0_docs/1_Moblie/articles/rabota_s_pak')
const legacySrc = path.join(root, 'content/0_docs/1_Moblie/articles/01_rabota_s_pak.md')
const importSrc = path.join(outDir, '_import_source.md')
const src = fs.existsSync(legacySrc) ? legacySrc : importSrc

const imgOld = '/content/0_docs/1_Moblie/images/01_rabota_s_pak/'
const imgNew = '/content/0_docs/1_Moblie/images/rabota_s_pak/'

const markers = [
  '# УСЛОВИЯ ЭКСПЛУАТАЦИИ ПАК',
  '# РЕЖИМЫ ИСПОЛЬЗОВАНИЯ ПАК',
  '# НАСТРОЙКА ПАК',
  '# ВХОД НА ПАК',
  '# РАЗДЕЛЫ ПАК',
  '# ОСМОТРЫ НА ПАК',
  '# ПРАВИЛА ПРОХОЖДЕНИЯ ОСМОТРА',
  '# ПРОЦЕСС ПРОХОЖДЕНИЯ ОСМОТРА',
  '# РЕЗУЛЬТАТ ОСМОТРА',
  '# СЕРИИ ОСМОТРОВ',
  '# ОНЛАЙН ОСМОТРЫ',
  '# ЧАСТЫЕ ВОПРОСЫ',
]

const chapters = [
  { file: '01_pak_i_ego_vidy.md', h1: 'ПАК и его виды' },
  { file: '02_usloviya_ekspluatacii_pak.md', h1: 'Условия эксплуатации ПАК' },
  { file: '03_rezhimy_ispolzovaniya_pak.md', h1: 'Режимы использования ПАК' },
  { file: '04_nastroyka_pak.md', h1: 'Настройка ПАК' },
  { file: '05_vhod_na_pak.md', h1: 'Вход на ПАК' },
  { file: '06_razdely_pak.md', h1: 'Разделы ПАК' },
  { file: '07_osmotry_na_pak.md', h1: 'Осмотры на ПАК' },
  { file: '08_pravila_prohozhdeniya_osmotra.md', h1: 'Правила прохождения осмотра' },
  { file: '09_process_prohozhdeniya_osmotra.md', h1: 'Процесс прохождения осмотра' },
  { file: '10_rezultat_osmotra.md', h1: 'Результат осмотра' },
  { file: '11_serii_osmotrov.md', h1: 'Серии осмотров' },
  { file: '12_onlayn_osmotry.md', h1: 'Онлайн-осмотры' },
  { file: '13_chastye_voprosy.md', h1: 'Частые вопросы' },
]

if (!fs.existsSync(src)) {
  console.error('Нет файла-источника:', legacySrc, 'или', importSrc)
  process.exit(1)
}

let body = fs.readFileSync(src, 'utf8').replaceAll(imgOld, imgNew)

const positions = [0]
for (const m of markers) {
  const p = body.indexOf(m)
  if (p < 0) {
    console.error('Маркер не найден:', m)
    process.exit(1)
  }
  positions.push(p)
}
positions.push(body.length)

function lightFormat(s) {
  return s
    .replaceAll('* * *', '\n\n---\n\n')
    .replace(/\r\n/g, '\n')
    .replace(/\.##/g, '.\n\n##')
    .replace(/\.###/g, '.\n\n###')
    .replace(/##([^#\s\n])/g, '## $1')
    .replace(/###([^#\s\n])/g, '### $1')
    .replace(/^\*   /gm, '-   ')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim()
}

const footnoteBlock = `

---

## Примечания

<a id="ftnt_ref1"></a>**[1]** При отсутствии принтера информацию о результатах осмотра можно получать в уведомлениях Telegram или смотреть на ПАК при повторной авторизации.

<a id="ftnt_ref2"></a>**[2]** При отсутствии принтера информацию о результатах осмотра можно получать в уведомлениях Telegram или смотреть на ПАК при повторной авторизации.

<a id="ftnt_ref3"></a>**[3]** Электронный путевой лист.

<a id="ftnt_ref4"></a>**[4]** Транспортное средство.
`

/** Как в исходном .md: ссылка-сноска «[1]» (`[\\[1\\]](#ftnt_ref1)` — закрывающая `]` входит в `](#…)`). */
const footnoteLink1 = '[' + '\\' + '[' + '1' + '\\' + ']' + '](#ftnt_ref1)'

fs.mkdirSync(outDir, { recursive: true })

for (let i = 0; i < 13; i++) {
  let chunk = body.slice(positions[i], positions[i + 1]).trim()
  if (i === 0) {
    chunk = chunk.replace(/^#\s+Работа с ПАК[^\n]*\n+/u, '')
  } else {
    const marker = markers[i - 1]
    if (chunk.startsWith(marker)) chunk = chunk.slice(marker.length).trimStart()
  }
  let out = `# ${chapters[i].h1}\n\n${lightFormat(chunk)}`
  if (chapters[i].file === '13_chastye_voprosy.md') {
    const p = out.lastIndexOf(footnoteLink1)
    if (p !== -1) {
      out = out
        .slice(0, p)
        .replace(/\n*---\s*$/u, '')
        .trimEnd()
    }
    out += footnoteBlock
  }
  fs.writeFileSync(path.join(outDir, chapters[i].file), `${out}\n`, 'utf8')
}

console.log('OK →', outDir, '(источник:', path.relative(root, src), ')')
