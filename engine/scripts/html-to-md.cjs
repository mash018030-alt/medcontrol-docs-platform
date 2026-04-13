/**
 * Конвертация HTML (экспорт Google Docs) в Markdown для платформы документации.
 * Копирует картинки в public/content/images/<section>/ и подставляет пути.
 *
 * Запуск из engine:
 *   node scripts/html-to-md.cjs           — раздел «Медадминистратор» (4-rukovodstvo)
 *   node scripts/html-to-md.cjs admin      — раздел «Admin» (2. Администрирование)
 *   node scripts/html-to-md.cjs obshee    — раздел «Общее» (1. Общее. MC Cloud), без титула/содержания/аннотации/рекомендации
 *   node scripts/html-to-md.cjs medkabinet — раздел «Медкабинет» (источник: public/content/references/manuals/medkabinet-extract)
 *   node scripts/html-to-md.cjs moblie   — MC Mobile «Работа с ПАК» → `0_docs/1_Moblie/rabota_s_pak/` (источник: content/references/manuals/Moblie/extract)
 *
 * Исходники HTML лежат в content/references/ (корень репозитория).
 */

const fs = require('fs')
const path = require('path')
const { parse } = require('node-html-parser')
const TurndownService = require('turndown')

const CONTENT_ROOT = path.resolve(__dirname, '../../content')
const REF_ROOT = path.join(CONTENT_ROOT, 'references')
const arg = process.argv[2]
const isAdmin = arg === 'admin'
const isObshee = arg === 'obshee'
const isMedkabinet = arg === 'medkabinet'
const isMoblie = arg === 'moblie' || arg === 'mobile'

const config = isAdmin
  ? {
      INPUT_HTML: path.join(REF_ROOT, 'manuals/admin_extract/2..MCCloud..html'),
      INPUT_IMAGES: path.join(REF_ROOT, 'manuals/admin_extract/images'),
      OUTPUT_MD: path.join(CONTENT_ROOT, 'admin/user-guide.md'),
      OUTPUT_IMAGES: path.join(CONTENT_ROOT, 'images/admin'),
      IMAGE_URL_PREFIX: '/content/images/admin',
      TITLE: 'Администрирование. MC Cloud. Руководство пользователя',
      SKIP_UNTIL: null,
    }
  : isObshee
  ? {
      INPUT_HTML: path.join(REF_ROOT, 'manuals/1-obshee-extract/1..MCCloud..html'),
      INPUT_IMAGES: path.join(REF_ROOT, 'manuals/1-obshee-extract/images'),
      OUTPUT_MD: path.join(CONTENT_ROOT, 'obshee/user-guide.md'),
      OUTPUT_IMAGES: path.join(CONTENT_ROOT, 'images/obshee'),
      IMAGE_URL_PREFIX: '/content/images/obshee',
      TITLE: 'Общее. MC Cloud. Руководство пользователя',
      SKIP_UNTIL: 'АВТОРИЗАЦИЯ В АРМ',
    }
  : isMedkabinet
  ? {
      INPUT_HTML: path.join(REF_ROOT, 'manuals/medkabinet-extract/3..MCCloud..html'),
      INPUT_IMAGES: path.join(REF_ROOT, 'manuals/medkabinet-extract/images'),
      OUTPUT_MD: path.join(CONTENT_ROOT, 'medkabinet/user-guide.md'),
      OUTPUT_IMAGES: path.join(CONTENT_ROOT, 'images/medkabinet'),
      IMAGE_URL_PREFIX: '/content/images/medkabinet',
      TITLE: 'Медкабинет',
      SKIP_UNTIL: null,
    }
  : isMoblie
  ? {
      INPUT_HTML: path.join(REF_ROOT, 'manuals/Moblie/extract/1..MCMoblie..html'),
      INPUT_IMAGES: path.join(REF_ROOT, 'manuals/Moblie/extract/images'),
      OUTPUT_MD: path.join(CONTENT_ROOT, '0_docs/1_Moblie/rabota_s_pak/articles/_import_source.md'),
      OUTPUT_IMAGES: path.join(CONTENT_ROOT, '0_docs/1_Moblie/rabota_s_pak/images'),
      IMAGE_URL_PREFIX: '/content/0_docs/1_Moblie/rabota_s_pak/images',
      TITLE: 'Работа с ПАК. MC Mobile. Руководство пользователя',
      SKIP_UNTIL: null,
    }
  : {
      INPUT_HTML: path.join(REF_ROOT, 'manuals/4-rukovodstvo/4..MCCloud..html'),
      INPUT_IMAGES: path.join(REF_ROOT, 'manuals/4-rukovodstvo/images'),
      OUTPUT_MD: path.join(CONTENT_ROOT, 'rukovodstvo/user-guide.md'),
      OUTPUT_IMAGES: path.join(CONTENT_ROOT, 'images/rukovodstvo'),
      IMAGE_URL_PREFIX: '/content/images/rukovodstvo',
      TITLE: 'Руководство пользователя. Медицинский администратор MC Cloud',
      SKIP_UNTIL: null,
    }

const { INPUT_HTML, INPUT_IMAGES, OUTPUT_MD, OUTPUT_IMAGES, IMAGE_URL_PREFIX, TITLE, SKIP_UNTIL } = config

/**
 * Разрывает типичные «слипы» экспорта Google Docs → turndown (MC Mobile).
 * Вызывать после вырезания преамбулы и замены ссылок #h.…
 */
function formatMoblieGoogleDocsMarkdown(md) {
  let s = String(md)

  /* «1. Общее…» из исходника → рабочая внутренняя ссылка */
  s = s.replace(
    /«1\.\s*Общее\.\s*MC Cloud\.\s*Руководство пользователя»/g,
    '[раздел «Общее»](/0_docs/0_Cloud/1_obshee/articles/00_main)',
  )
  s = s.replace(/Подробнее – в руководстве\s*\[раздел «Общее»/g, 'Подробнее — в [раздел «Общее»')

  /* Несколько проходов: одно правило разблокирует следующее */
  for (let pass = 0; pass < 6; pass++) {
    s = s.replace(/\* \* \*/g, '\n\n---\n\n')
    while (s.includes('---\n\n---')) s = s.replace(/\n---\n\n---\n/g, '\n---\n')

    /* Двоеточие / точка с запятой сразу перед нумерованным шагом «12.  » */
    s = s.replace(/:([1-9]\d?\.\s{2,})/g, ':\n\n$1')
    s = s.replace(/;([1-9]\d?\.\s{2,})/g, ';\n\n$1')

    /* Текст перед маркером нумерованного списка с двумя пробелами после точки */
    s = s.replace(/([а-яА-ЯёЁa-zA-Z\)\]»])\s*([1-9]\d?\.\s{2,})/g, '$1\n\n$2')

    /* Точка перед ## / ### (часто без пробела: «…медработника.## Виды») */
    s = s.replace(/\.(##+\s)/g, '.\n\n$1')

    /* Подзаголовок ## прилип к букве/цифре/скобке (без точки перед ##) */
    s = s.replace(/([а-яА-ЯёЁa-zA-Z0-9\)\]!?])(##+\s)/g, '$1\n\n$2')

    /* Несколько ATX-заголовков в одной строке */
    for (let i = 0; i < 40; i++) {
      const next = s.replace(/(#{1,6}\s[^\n]+?)(\s*)(#{1,6}\s)/g, (_m, a, _b, c) => `${String(a).trimEnd()}\n\n${c}`)
      if (next === s) break
      s = next
    }

    /* Капс-H1 после текста («…заключений.# ПРОЦЕСС», «ПАК# ОСМОТРЫ») */
    s = s.replace(/([а-яА-ЯёЁa-zA-Z0-9\)\]».])(#\s[А-ЯЁA-Z0-9])/g, '$1\n\n$2')

    /* Картинка сразу после символа */
    s = s.replace(/([^\s\n!])(!\[)/g, '$1\n\n$2')

    /* Закрытие URL картинки и сразу подзаголовок */
    s = s.replace(/\)(\s*)(#{2,6}\s)/g, ')\n\n$2')

    /* Маркер списка «*   » после текста / знака */
    s = s.replace(/([;:!?.а-яА-ЯёЁa-zA-Z)])(\s*)(\* {3,})/g, '$1\n\n$3')

    /* Предложение: знак конца и сразу заглавная кириллица */
    s = s.replace(/([.!?…])([А-ЯЁ])/g, '$1\n\n$2')
  }

  /* Типичный клей в этом руководстве */
  s = s.replace(/ПАКПАК/g, 'ПАК\n\nПАК')

  /* «ПАКПрограммно», «ПАКОсмотры», «ПАКРезультат» — аббревиатура + слово с заглавной */
  s = s.replace(/ПАК([А-ЯЁ][а-яё]{2,})/g, 'ПАК\n\n$1')
  /* «ПАКВ правом» — заглавная «В» и пробел после аббревиатуры */
  s = s.replace(/ПАК(В правом)/g, 'ПАК\n\n$1')

  /* «СМКПосле», «СМКДля» — как у ПАК: аббревиатура + слово с заглавной */
  s = s.replace(/СМК([А-ЯЁ][а-яё]{2,})/g, 'СМК\n\n$1')

  /* «### НастольныйНастольный», «### ТалонТалон» — дубль слова без пробела */
  s = s.replace(/([А-ЯЁа-яёA-Za-z-]{3,})\1(?=[А-ЯЁа-яё\s(«])/g, '$1\n\n$1')

  /* «…](url)###Заголовок» без пробела после ) */
  s = s.replace(/\)(#{2,6})(?=[А-ЯЁа-яA-Za-z])/g, ')\n\n$1')

  /* Латиница в конце слова (Telegram) + кириллица (Для, Также) */
  s = s.replace(/([a-z])([А-ЯЁ][а-яё]{2,})/g, '$1\n\n$2')

  /*
   * Остаточный клей «…средеДля…», «…осмотровЕсли…» (кириллическая буква + слово с заглавной).
   * Один проход в конце; исключаем латиницу во второй группе, чтобы не резать «макДональдс» и URL.
   */
  s = s.replace(/([а-яё])([А-ЯЁ][а-яё]{2,})/g, '$1\n\n$2')

  s = s.replace(/\n{4,}/g, '\n\n\n')
  return s.trim()
}

function findFirstElementWithText(node, text, options = {}) {
  if (node.nodeType !== 1) return null
  if (node.textContent && node.textContent.trim().includes(text)) {
    const raw = node.textContent.trim()
    if (options.notFollowedByPageNum && /\d\s*$/.test(raw)) return null
    let p = node.parentNode
    while (p && p.tagName !== 'BODY') {
      if (p.tagName === 'A') return null
      p = p.parentNode
    }
    return node
  }
  for (const child of node.childNodes) {
    const found = findFirstElementWithText(child, text, options)
    if (found) return found
  }
  return null
}

function getBodyHtmlFromFirstContent(body, skipUntil, options = {}) {
  if (!skipUntil) return body.innerHTML
  const startEl = findFirstElementWithText(body, skipUntil, options)
  if (!startEl) {
    console.warn('Не найден текст для начала контента:', skipUntil, '— беру весь body')
    return body.innerHTML
  }
  let block = startEl
  while (block.parentNode && block.parentNode !== body) block = block.parentNode
  const children = body.childNodes
  let startIndex = -1
  for (let i = 0; i < children.length; i++) {
    if (children[i] === block) {
      startIndex = i
      break
    }
  }
  if (startIndex < 0) return body.innerHTML
  let html = ''
  const startOuter = startEl.outerHTML || startEl.toString()
  if (block === startEl) {
    for (let i = startIndex; i < children.length; i++) {
      const n = children[i]
      html += n.toString ? n.toString() : (n.outerHTML || '')
    }
  } else {
    const blockHtml = block.toString ? block.toString() : block.innerHTML
    const pos = blockHtml.indexOf(startOuter)
    if (pos >= 0) {
      html = blockHtml.substring(pos)
      for (let i = startIndex + 1; i < children.length; i++) {
        const n = children[i]
        html += n.toString ? n.toString() : (n.outerHTML || '')
      }
    } else {
      html = block.innerHTML
      for (let i = startIndex + 1; i < children.length; i++) {
        const n = children[i]
        html += n.toString ? n.toString() : (n.outerHTML || '')
      }
    }
  }
  console.log('Пропущены титул, содержание, аннотация, рекомендация. Контент с:', skipUntil)
  return html
}

function main() {
  console.log('Читаю HTML...', INPUT_HTML)
  const html = fs.readFileSync(INPUT_HTML, 'utf8')
  const root = parse(html)
  const body = root.querySelector('body')
  if (!body) {
    console.error('Тег <body> не найден')
    process.exit(1)
  }

  const bodyHtml = getBodyHtmlFromFirstContent(body, SKIP_UNTIL, { notFollowedByPageNum: true })
  const turndown = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' })
  turndown.addRule('images', {
    filter: 'img',
    replacement: (content, node) => {
      const src = node.getAttribute('src')
      if (!src) return ''
      const basename = path.basename(src)
      return `\n\n![${basename}](${IMAGE_URL_PREFIX}/${basename})\n\n`
    }
  })

  console.log('Конвертирую в Markdown...')
  let md = turndown.turndown(bodyHtml)

  md = md.replace(/\n{4,}/g, '\n\n\n').replace(/^\s+|\s+$/gm, '').trim()
  /* До обрезки MC Mobile: иначе indexOf не находит «ПАК И …» (Google Docs оставляет \u00a0). */
  md = md.replace(/\u00A0/g, ' ')

  /* Google Docs → turndown: титул и оглавление до первого смыслового H1; BODY нельзя резать через SKIP_UNTIL */
  if (isMoblie) {
    const cutHeading = '# ПАК И ЕГО ВИДЫ'
    const cutIdx = md.indexOf(cutHeading)
    if (cutIdx >= 0) {
      md = md.slice(cutIdx).replace(/^# ПАК И ЕГО ВИДЫ/, '## ПАК И ЕГО ВИДЫ')
      md = `# ${TITLE}\n\n` + md
      console.log('MC Mobile: обрезан преамбульный блок до раздела «ПАК И ЕГО ВИДЫ».')
    } else {
      console.warn('MC Mobile: не найден заголовок «ПАК И ЕГО ВИДЫ» — оставлен полный текст.')
    }
    md = md.replace(/^\* \* \*$/gm, '---')
    md = md.replace(/\* \* \*#/g, '\n\n---\n\n#')
    /* Ссылки на якоря Google Docs (#h.…) в платформе не существуют — оставляем видимый текст. */
    md = md.replace(/\[([^\]]+)\]\(#h\.[a-z0-9]+\)/gi, '$1')
    md = formatMoblieGoogleDocsMarkdown(md)
  }
  if (isObshee && SKIP_UNTIL) {
    let idx = md.indexOf('* * *# АВТОРИЗАЦИЯ')
    if (idx < 0) idx = md.indexOf('# АВТОРИЗАЦИЯ В АРМ')
    if (idx > 0) {
      md = md.substring(idx)
      md = md.replace(/^\* \* \*# /, '## ')
    .replace(/^(## АВТОРИЗАЦИЯ В АРМ)(Перед)/, '$1\n\n$2')
      md = md.replace(/^# АВТОРИЗАЦИЯ В АРМ/, '## АВТОРИЗАЦИЯ В АРМ')
      md = `# ${TITLE}\n\n` + md
      console.log('В Markdown обрезаны титул, содержание, аннотация, рекомендация.')
    }
  }
  if (!md.startsWith('# ')) {
    md = `# ${TITLE}\n\n` + md
  }

  fs.mkdirSync(path.dirname(OUTPUT_MD), { recursive: true })
  fs.mkdirSync(OUTPUT_IMAGES, { recursive: true })

  console.log('Копирую картинки...')
  const imageFiles = fs.readdirSync(INPUT_IMAGES)
  for (const file of imageFiles) {
    const src = path.join(INPUT_IMAGES, file)
    const dest = path.join(OUTPUT_IMAGES, file)
    if (fs.statSync(src).isFile()) {
      fs.copyFileSync(src, dest)
    }
  }

  // Неразрывные пробелы (если ещё остались) — для всех режимов
  md = md.replace(/\u00A0/g, ' ')

  fs.writeFileSync(OUTPUT_MD, md, 'utf8')
  console.log('Готово.')
  console.log('  Markdown:', OUTPUT_MD)
  console.log('  Картинки:', OUTPUT_IMAGES, `(${imageFiles.length} файлов)`)
}

main()
