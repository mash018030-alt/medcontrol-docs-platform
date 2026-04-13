import { articleUnderSectionRoot, flatArticles, navTree, navSubtreeContains } from '../data/nav'
import { searchMetadataByPath } from '../data/searchMetadata'

/** @param {string} w */
export function normalizeToken(w) {
  return (w || '').toLowerCase().replace(/ё/g, 'е')
}

/** @param {string} text */
export function normalizeText(text) {
  return (text || '').toLowerCase().replace(/ё/g, 'е')
}

/** Простейшая нормализация русских словоформ к основе (без тяжелой NLP-зависимости). */
export function normalizeRussianStem(token) {
  const t = normalizeToken(token)
  if (!t) return ''
  if (t.length <= 3) return t
  const endings = [
    'иями',
    'ями',
    'ами',
    'иями',
    'иями',
    'ого',
    'ему',
    'ому',
    'ыми',
    'ими',
    'иях',
    'ах',
    'ях',
    'ов',
    'ев',
    'ия',
    'ья',
    'иям',
    'ием',
    'ью',
    'ой',
    'ей',
    'ий',
    'ый',
    'ое',
    'ее',
    'ая',
    'яя',
    'ам',
    'ям',
    'ом',
    'ем',
    'ам',
    'ям',
    'у',
    'ю',
    'а',
    'я',
    'ы',
    'и',
    'е',
    'о',
  ]
  for (const e of endings) {
    if (t.length - e.length >= 3 && t.endsWith(e)) return t.slice(0, -e.length)
  }
  return t
}

/** @param {string} text */
export function tokenize(text) {
  const t = normalizeText(text)
  const m = t.match(/[\p{L}\p{N}]+/gu)
  return m ? m.map(normalizeToken) : []
}

/** Токены текста, нормализованные до основы слова для поиска. */
export function tokenizeForSearch(text) {
  return tokenize(text).map((t) => normalizeRussianStem(t))
}

/** Служебные слова: не участвуют в условии «все слова запроса». */
const QUERY_STOPWORDS = new Set([
  'и',
  'в',
  'на',
  'с',
  'к',
  'ко',
  'по',
  'о',
  'об',
  'для',
  'из',
  'как',
  'или',
  'а',
  'но',
  'да',
  'нет',
  'то',
  'не',
  'от',
  'за',
  'у',
  'же',
  'ли',
  'бы',
  'это',
])

/**
 * Токены для поиска (без очень коротких и без стоп-слов).
 * @param {string} query
 */
export function searchTokensFromQuery(query) {
  const raw = tokenize(query)
  const normalized = raw.map((t) => normalizeRussianStem(t))
  const filtered = normalized.filter((t) => t.length >= 2 && !QUERY_STOPWORDS.has(t))
  return filtered.length > 0 ? filtered : normalized.filter((t) => t.length >= 1)
}

/** @param {string} a @param {string} b */
export function levenshtein(a, b) {
  if (a === b) return 0
  if (!a.length) return b.length
  if (!b.length) return a.length
  /** Одна строка DP: корректно обновляем «столбец» удалений (row[0] = i). */
  const row = new Array(b.length + 1)
  for (let j = 0; j <= b.length; j++) row[j] = j
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j]
      row[j] =
        a[i - 1] === b[j - 1]
          ? prev
          : 1 + Math.min(prev, row[j], row[j - 1])
      prev = tmp
    }
  }
  return row[b.length]
}

/**
 * Нечёткое сравнение токенов (склонения, опечатки, частичное вхождение).
 * @param {string} qt нормализованный токен запроса
 * @param {string} wt нормализованный токен текста
 */
export function fuzzyTokenMatch(qt, wt) {
  if (!qt || !wt) return false
  if (qt === wt) return true
  if (qt.length >= 3 && wt.startsWith(qt)) return true
  if (wt.length >= 3 && qt.startsWith(wt)) return true
  if (qt.length >= 4 && wt.length >= 4 && qt.slice(0, 4) === wt.slice(0, 4)) return true
  const dist = levenshtein(qt, wt)
  const maxL = Math.max(qt.length, wt.length)
  if (maxL <= 6 && dist <= 1) return true
  /* склонения (роль/роли/ролей): dist≤2 только при той же первой букве — иначе ложные пары вроде «роли»/«были» */
  if (maxL >= 4 && maxL <= 12 && dist <= 2 && qt[0] === wt[0]) return true
  if (qt.length >= 4 && wt.includes(qt)) return true
  if (wt.length >= 4 && qt.includes(wt)) return true
  const k = Math.min(4, qt.length, wt.length)
  if (k >= 3 && qt.slice(0, k) === wt.slice(0, k) && Math.abs(qt.length - wt.length) <= 3) {
    return dist <= 2
  }
  return false
}

/**
 * Совпадение для релевантности и подсветки: те же формы слова (роль/роли/ролей),
 * без далёких пар вроде «роли»/«были», которые допускал старый fuzzy.
 * @param {string} qt нормализованный токен запроса
 * @param {string} wt нормализованный токен текста
 */
export function strongTokenMatch(qt, wt) {
  if (!qt || !wt) return false
  if (qt === wt) return true
  if (qt.length >= 3 && wt.startsWith(qt)) return true
  if (wt.length >= 3 && qt.startsWith(wt)) return true
  const c3 = Math.min(3, qt.length, wt.length)
  if (c3 >= 3 && qt.slice(0, c3) === wt.slice(0, c3)) {
    const dist = levenshtein(qt, wt)
    const maxL = Math.max(qt.length, wt.length)
    if (maxL <= 6 && dist <= 1) return true
    if (maxL >= 4 && maxL <= 12 && dist <= 2 && qt[0] === wt[0]) return true
  }
  if (qt.length >= 4 && wt.includes(qt)) return true
  if (wt.length >= 4 && qt.length >= 4 && qt.includes(wt)) {
    if (Math.abs(qt.length - wt.length) <= 2) return true
  }
  return false
}

/**
 * Есть ли в наборе слов хотя бы одно нечёткое совпадение с токеном запроса.
 * @param {string} qt
 * @param {string[]} words уже нормализованные токены
 */
export function tokenMatchesSomeWord(qt, words) {
  return words.some((w) => strongTokenMatch(qt, w))
}

/**
 * Подходит ли слово для подсветки по любому токену запроса (чуть мягче fuzzy для UI).
 * @param {string} wordNorm
 * @param {string[]} queryTokens
 */
export function shouldHighlightWord(wordNorm, queryTokens) {
  if (!wordNorm || !queryTokens.length) return false
  const wordStem = normalizeRussianStem(wordNorm)
  /* Однобуквенные слова (в, к, о, с…) не подсвечиваем по fuzzy — только точное совпадение с токеном запроса. */
  if (wordStem.length === 1) {
    return queryTokens.some((qt) => qt === wordStem)
  }
  for (const qt of queryTokens) {
    if (strongTokenMatch(qt, wordStem)) return true
  }
  return false
}

/**
 * Плоский текст для поиска и сниппетов: без HTML, таблиц, markdown-артефактов.
 * @param {string} md
 */
export function toPlainTextForSearch(md) {
  if (!md) return ''
  let s = md
  s = s.replace(/```[\s\S]*?```/g, '\n')
  s = s.replace(/~~~[\s\S]*?~~~/g, '\n')
  s = s.replace(/<!--[\s\S]*?-->/g, ' ')
  s = s.replace(/`[^`]*`/g, ' ')
  /* Строки таблиц markdown */
  s = s.replace(/^\s*[|][^\n]*$/gm, ' ')
  s = s.replace(/^[\s|:\-–—+]+$/gm, ' ')
  /* Картинки в markdown — не переносим alt (часто это image60.png) в текст для пользователя */
  s = s.replace(/!\[[\s\S]*?\]\([^)]*\)/g, ' ')
  s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1 ')
  s = s.replace(/^#{1,6}\s+/gm, ' ')
  s = s.replace(/\*\*([^*]+)\*\*/g, '$1')
  s = s.replace(/\*([^*]+)\*/g, '$1')
  s = s.replace(/__([^_]+)__/g, '$1')
  s = s.replace(/_([^_]+)_/g, '$1')
  s = s.replace(/^\s*[-*+]\s+/gm, ' ')
  s = s.replace(/^\s*\d+\.\s+/gm, ' ')
  s = s.replace(/^\s*>\s?/gm, ' ')
  /* HTML-теги (в т.ч. вложенные) — несколько проходов */
  for (let k = 0; k < 6; k++) {
    s = s.replace(/<[^>]+>/g, ' ')
  }
  s = s.replace(/[|>#*_~`]/g, ' ')
  s = s.replace(/&nbsp;/gi, ' ')
  s = s.replace(/&#\d+;/g, ' ')
  s = s.replace(/&[a-z]+;/gi, ' ')
  /* Имена файлов и пути к изображениям, если остались в тексте */
  s = s.replace(/\b[a-zA-Z0-9][\w.-]*\.(?:png|jpe?g|gif|webp|svg)\b/g, ' ')
  s = s.replace(/(?:\/|\b)(?:content\/)?[\w./-]+\.(?:png|jpe?g|gif|webp|svg)\b/g, ' ')
  s = s.replace(/\s+/g, ' ')
  return s.trim()
}

/** @param {string} md */
export function stripMarkdown(md) {
  return toPlainTextForSearch(md)
}

/** @param {string} md */
export function extractLeadingHeading(md) {
  const line = (md || '').trim().split('\n')[0] || ''
  const m = line.match(/^#\s+(.+)$/)
  return m ? m[1].trim() : ''
}

/**
 * Простой YAML-frontmatter для полей поиска.
 * Поддерживает:
 * aliases: [a, b]
 * aliases:
 *   - a
 *   - b
 */
export function parseSearchFrontmatter(md) {
  const source = md || ''
  const fm = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/)
  if (!fm) return { body: source, meta: {} }
  const raw = fm[1]
  const body = source.slice(fm[0].length)
  /** @type {{ aliases?: string[], keywords?: string[], searchTerms?: string[] }} */
  const meta = {}
  const lines = raw.split('\n')
  let currentKey = null
  for (const line of lines) {
    const kv = line.match(/^\s*([A-Za-z][A-Za-z0-9_]*)\s*:\s*(.*)\s*$/)
    if (kv) {
      currentKey = kv[1]
      const val = kv[2].trim()
      if (!['aliases', 'keywords', 'searchTerms'].includes(currentKey)) continue
      if (val.startsWith('[') && val.endsWith(']')) {
        const arr = val
          .slice(1, -1)
          .split(',')
          .map((v) => v.trim().replace(/^['"]|['"]$/g, ''))
          .filter(Boolean)
        if (arr.length) meta[currentKey] = arr
      } else if (val) {
        meta[currentKey] = [val.replace(/^['"]|['"]$/g, '')]
      } else if (!meta[currentKey]) {
        meta[currentKey] = []
      }
      continue
    }
    const item = line.match(/^\s*-\s+(.+)\s*$/)
    if (item && currentKey && ['aliases', 'keywords', 'searchTerms'].includes(currentKey)) {
      meta[currentKey] ||= []
      meta[currentKey].push(item[1].trim().replace(/^['"]|['"]$/g, ''))
    }
  }
  return { body, meta }
}

/** @param {string} md */
export function extractHeadings(md) {
  const lines = (md || '').split('\n')
  const headings = []
  for (const line of lines) {
    const m = line.match(/^\s*#{2,6}\s+(.+?)\s*$/)
    if (m) headings.push(m[1].trim())
  }
  return headings
}

/**
 * Текст до первого подзаголовка (lead): для мягкого скоринга, не для жёсткого intent-pool.
 * @param {string} bodyMd тело без frontmatter
 */
export function extractLeadPlain(bodyMd) {
  const lines = (bodyMd || '').split('\n')
  let i = 0
  if (lines[i]?.match(/^\s*#\s+/)) i++
  const buf = []
  for (; i < lines.length; i++) {
    const t = lines[i].trim()
    if (/^#{2,6}\s/.test(t)) break
    if (t) buf.push(t)
    if (buf.join(' ').length > 500) break
  }
  return toPlainTextForSearch(buf.join(' ')).slice(0, 700)
}

/** Заголовок для скоринга: пункт меню + H1 из md без повтора, если текст совпадает. */
function dedupeTitleBlob(navPlain, mdPlain) {
  const nav = (navPlain || '').trim()
  const md = (mdPlain || '').trim()
  if (!nav && !md) return ''
  if (!md) return nav
  if (!nav) return md
  if (normalizeText(md) === normalizeText(nav)) return nav
  return `${nav}\n${md}`
}

/**
 * Текст для сниппета и скролла: не склеивать заголовок три раза (нав + H1 + то же в теле после снятия #).
 * Если тело уже начинается с H1, не повторяем его; при отличающемся заголовке в меню добавляем только его.
 */
function buildPlainFullForSnippet(navPlain, mdPlain, plainBody) {
  const body = (plainBody || '').replace(/\s+/g, ' ').trim()
  const nav = (navPlain || '').trim()
  const mdh = (mdPlain || '').trim()
  const headLen = (n) => Math.min(body.length, Math.max(n + 48, 96))
  const bodyStarts = (phrase) =>
    Boolean(phrase) &&
    normalizeText(body.slice(0, headLen(phrase.length))).startsWith(normalizeText(phrase))

  if (mdh && bodyStarts(mdh)) {
    if (!nav || normalizeText(nav) === normalizeText(mdh)) return body
    return `${nav} ${body}`.replace(/\s+/g, ' ').trim()
  }
  if (nav && !mdh && bodyStarts(nav)) return body
  if (nav && mdh && normalizeText(nav) === normalizeText(mdh) && bodyStarts(nav)) return body

  const parts = []
  if (nav) parts.push(nav)
  if (mdh && normalizeText(mdh) !== normalizeText(nav)) parts.push(mdh)
  const titlePrefix = parts.join(' ').trim()
  if (!titlePrefix) return body
  if (bodyStarts(titlePrefix)) return body
  return `${titlePrefix} ${body}`.replace(/\s+/g, ' ').trim()
}

/**
 * Минимальное число слов в теле, внутри которого встречаются все токены запроса (хотя бы по одному fuzzy-hit).
 * @param {string[]} bodyWords токены из tokenize(plain)
 * @param {string[]} queryTokens
 * @returns {null | number} null если в одном окне до 120 слов все токены не собрать
 */
function minWindowAllQueryTokens(bodyWords, queryTokens) {
  if (queryTokens.length <= 1) return 1
  const n = bodyWords.length
  let best = Infinity
  for (let i = 0; i < n; i++) {
    const hit = new Set()
    for (let j = i; j < n && j - i < 120; j++) {
      const w = bodyWords[j]
      for (let ti = 0; ti < queryTokens.length; ti++) {
        if (strongTokenMatch(queryTokens[ti], w)) hit.add(ti)
      }
      if (hit.size === queryTokens.length) {
        best = Math.min(best, j - i + 1)
        break
      }
    }
  }
  return best === Infinity ? null : best
}

/**
 * @param {string[]} bodyWords токены тела (как из tokenize / split)
 * @param {string[]} queryTokens
 */
function proximityBonus(bodyWords, queryTokens) {
  if (queryTokens.length < 2) return 0
  const hitIdx = []
  for (let i = 0; i < bodyWords.length; i++) {
    const w = normalizeToken(bodyWords[i])
    for (const qt of queryTokens) {
      if (strongTokenMatch(qt, w)) {
        hitIdx.push(i)
        break
      }
    }
  }
  let bonus = 0
  for (let a = 0; a < hitIdx.length; a++) {
    for (let b = a + 1; b < hitIdx.length; b++) {
      if (hitIdx[b] - hitIdx[a] <= 14) bonus += 4
    }
  }
  return Math.min(bonus, 18)
}

/**
 * Группа 1: вход / авторизация / логин (для task-based «как войти на ПАК»).
 * Без «подключ*» — это отдельная группа.
 */
const AUTH_LOGIN_INTENT_RE =
  /авториз|вход(?:\s+в)?|войти|вош(ел|ёл|ел)|заш(ел|ёл|ел)|зайти|заход(?:ить|ить)?|логин|учётн|учетн|в\s+систем|сеанс|аутентиф|зарегистрир/i

/** Группа 2: подключение / соединение (не эквивалент авторизации). */
const CONNECT_INTENT_RE = /подключ(?:иться|ение|ения|ению)?|соединен|соединён/i

/** Группа 3: запуск / открытие / переход (отдельно от входа в систему). */
const OPEN_NAV_INTENT_RE = /запуск|открыт(?:ие|ия|ь)?|переход(?:\s+в)?/i

/** ПАК / pak в тексте или в сегменте пути. */
const PAK_INTENT_RE = /(^|[^\p{L}\d])(пак|pak)([^\p{L}\d]|$)/iu

function hasPakMarker(norm) {
  if (!norm) return false
  return PAK_INTENT_RE.test(norm) || /\b(пак|pak)\b/i.test(norm)
}

function normOneLine(s) {
  return normalizeText(s || '').replace(/\s+/g, ' ').trim()
}

/**
 * Задача «вход/авторизация на ПАК»: узкий intent-mode (не полнотекст).
 * @param {string} queryNorm
 */
export function queryWantsTaskAuthOnPak(queryNorm) {
  return queryWantsPakIntent(queryNorm) && AUTH_LOGIN_INTENT_RE.test(queryNorm)
}

/**
 * @param {string} queryNorm результат normalizeText + схлопывание пробелов
 * @deprecated Используйте queryWantsAuthLoginIntent / queryWantsTaskAuthOnPak; оставлено для совместимости вызовов.
 */
export function queryWantsAuthIntent(queryNorm) {
  return (
    AUTH_LOGIN_INTENT_RE.test(queryNorm) ||
    CONNECT_INTENT_RE.test(queryNorm) ||
    OPEN_NAV_INTENT_RE.test(queryNorm)
  )
}

/** Явный запрос на вход/логин (без подключения как замены). */
export function queryWantsAuthLoginIntent(queryNorm) {
  return AUTH_LOGIN_INTENT_RE.test(queryNorm)
}

/**
 * @param {string} queryNorm
 */
export function queryWantsPakIntent(queryNorm) {
  return hasPakMarker(queryNorm)
}

/** Токен запроса (основа) относится к смыслу «вход / авторизация» (группа 1). */
function isAuthLoginQueryStem(qt) {
  if (!qt || qt.length < 3) return false
  const stems = [
    'авториз',
    'вход',
    'войт',
    'вош',
    'зайт',
    'заход',
    'логин',
    'учет',
    'учёт',
    'сеанс',
    'аутентиф',
  ]
  return stems.some((s) => qt.startsWith(s) || (qt.length >= 4 && s.startsWith(qt)))
}

/** Токен запроса — подключение (группа 2), не подменяет «вход». */
function isConnectQueryStem(qt) {
  if (!qt || qt.length < 4) return false
  return qt.startsWith('подключ') || qt.startsWith('соедин')
}

/** Токен запроса — запуск/открытие (группа 3). */
function isOpenNavQueryStem(qt) {
  if (!qt || qt.length < 4) return false
  return qt.startsWith('запуск') || qt.startsWith('открыт') || qt.startsWith('переход')
}

/** Токен запроса (основа) относится к смыслу «вход / авторизация» в широком полнотексте. */
function isAuthRelatedQueryStem(qt) {
  return isAuthLoginQueryStem(qt) || isConnectQueryStem(qt) || isOpenNavQueryStem(qt)
}

function isPakRelatedQueryStem(qt) {
  return qt === 'пак' || qt === 'pak'
}

/**
 * Жёсткий pre-filter: задача «вход/авторизация на ПАК».
 * Допуск только если связка intent+ПАК видна в сильных полях (не «случайно в body»).
 * @param {{ titleNorm: string, pathNorm: string, aliasLinesNorm: string[], headingLinesNorm: string[] }} p
 */
function qualifyTaskAuthOnPakDocument(p) {
  const { titleNorm, pathNorm, aliasLinesNorm, headingLinesNorm } = p
  const hasLogin = (n) => AUTH_LOGIN_INTENT_RE.test(n || '')
  const hasPak = (n) => hasPakMarker(n || '')

  const coLocated = (line) => Boolean(line && hasLogin(line) && hasPak(line))

  if (coLocated(titleNorm)) return { ok: true, tier: 'co', slot: 'title' }
  for (const a of aliasLinesNorm) {
    if (coLocated(a)) return { ok: true, tier: 'co', slot: 'alias' }
  }
  for (const h of headingLinesNorm) {
    if (coLocated(h)) return { ok: true, tier: 'co', slot: 'heading' }
  }

  if (hasLogin(titleNorm) && hasPak(pathNorm)) {
    return { ok: true, tier: 'split', slot: 'title+path' }
  }
  if (hasPak(titleNorm) && hasLogin(pathNorm)) {
    return { ok: true, tier: 'split', slot: 'title+path' }
  }

  return { ok: false, tier: null, slot: null }
}

/**
 * Узкая выдача для intent-режима: не добивать слабыми карточками.
 * @param {{ score: number }[]} results
 */
function filterTaskAuthPakResults(results) {
  if (results.length === 0) return []
  const top = results[0].score
  const out = [results[0]]
  for (let i = 1; i < results.length && out.length < 3; i++) {
    if (results[i].score >= top * 0.62) out.push(results[i])
    else break
  }
  return out
}

/**
 * Ранжирование внутри пула после qualify (body — слабый сигнал).
 * @param {{ titleText: string, aliasText: string, headingsText: string, leadText?: string, bodyText: string, pathText: string }} doc
 * @param {{ ok: true, tier: string, slot: string }} qual
 */
function scoreDocumentTaskAuthOnPak(doc, queryTokens, qual, phrase) {
  const titleNorm = normOneLine(doc.titleText)
  const aliasNorm = normOneLine(doc.aliasText)
  const headingNorm = normOneLine(doc.headingsText)
  const leadNorm = normOneLine(doc.leadText || '')
  const pathNorm = normOneLine(doc.pathText)

  let score = 55
  if (qual.tier === 'co') {
    if (qual.slot === 'title') score += 430
    else if (qual.slot === 'alias') score += 365
    else score += 315
  } else {
    score += 245
  }

  if (phrase.length >= 5 && titleNorm.includes(phrase)) score += 150
  else if (phrase.length >= 5 && aliasNorm.includes(phrase)) score += 115
  else if (phrase.length >= 5 && headingNorm.includes(phrase)) score += 98

  const titleWords = tokenizeForSearch(doc.titleText)
  const aliasWords = tokenizeForSearch(doc.aliasText)
  const headingWords = tokenizeForSearch(doc.headingsText)
  const leadWords = tokenizeForSearch(doc.leadText || '')
  const pathWords = tokenizeForSearch(doc.pathText)
  const bodyWords = tokenizeForSearch(doc.bodyText)

  for (const qt of queryTokens) {
    const titleHit = tokenMatchesSomeWord(qt, titleWords)
    const aliasHit = tokenMatchesSomeWord(qt, aliasWords)
    const headingHit = tokenMatchesSomeWord(qt, headingWords)
    const leadHit = tokenMatchesSomeWord(qt, leadWords)
    const pathHit = tokenMatchesSomeWord(qt, pathWords)
    const bodyHit = tokenMatchesSomeWord(qt, bodyWords)
    if (titleHit) score += 60
    else if (aliasHit) score += 52
    else if (headingHit) score += 42
    else if (leadHit) score += 20
    else if (pathHit) score += 34
    else if (bodyHit) score += 5
  }

  if (AUTH_LOGIN_INTENT_RE.test(leadNorm) && hasPakMarker(leadNorm)) {
    score += 42
  }

  return score
}

/**
 * Отсев слабых совпадений относительно лидера, чтобы выдача не раздувалась одним общим словом.
 * @param {{ score: number }[]} results отсортированы по score убыв.
 */
function filterResultsByRelativeScore(results) {
  if (results.length <= 4) return results
  const top = results[0].score
  if (top <= 0) return results
  let minScore = top * 0.48
  let kept = results.filter((r) => r.score >= minScore)
  if (kept.length < 2) {
    minScore = top * 0.34
    kept = results.filter((r) => r.score >= minScore)
  }
  if (kept.length === 0) kept = results.slice(0, 4)
  return kept.slice(0, 15)
}

/**
 * Общий полнотекстовый скоринг: title > aliases > headings > lead > path > body.
 * Body не подменяет отсутствие попаданий в сильные поля (без «синтетического» body-hit).
 * @param {{ titleText: string, aliasText: string, headingsText: string, leadText?: string, bodyText: string, pathText: string }} doc
 */
function scoreDocument(doc, queryTokens) {
  const titleWords = tokenizeForSearch(doc.titleText)
  const aliasWords = tokenizeForSearch(doc.aliasText)
  const headingWords = tokenizeForSearch(doc.headingsText)
  const leadWords = doc.leadText ? tokenizeForSearch(doc.leadText) : []
  const bodyWords = tokenizeForSearch(doc.bodyText)
  const pathWords = tokenizeForSearch(doc.pathText)

  const titleNorm = normalizeText(doc.titleText).replace(/\s+/g, ' ')
  const aliasNorm = normalizeText(doc.aliasText).replace(/\s+/g, ' ')
  const headingNorm = normalizeText(doc.headingsText).replace(/\s+/g, ' ')
  const leadNorm = doc.leadText ? normalizeText(doc.leadText).replace(/\s+/g, ' ') : ''
  const bodyNorm = normalizeText(doc.bodyText).replace(/\s+/g, ' ')
  const pathNorm = normalizeText(doc.pathText).replace(/\s+/g, ' ')
  const phrase = normalizeText(queryTokens.join(' ')).replace(/\s+/g, ' ').trim()

  /** @type {Record<string, {title:boolean,alias:boolean,heading:boolean,lead:boolean,body:boolean,path:boolean}>} */
  const hitMap = {}
  let covered = 0
  for (const qt of queryTokens) {
    const titleHit = tokenMatchesSomeWord(qt, titleWords)
    const aliasHit = tokenMatchesSomeWord(qt, aliasWords)
    const headingHit = tokenMatchesSomeWord(qt, headingWords)
    const leadHit = leadWords.length ? tokenMatchesSomeWord(qt, leadWords) : false
    const bodyHit = tokenMatchesSomeWord(qt, bodyWords)
    const pathHit = tokenMatchesSomeWord(qt, pathWords)
    hitMap[qt] = { title: titleHit, alias: aliasHit, heading: headingHit, lead: leadHit, body: bodyHit, path: pathHit }
    if (titleHit || aliasHit || headingHit || leadHit || bodyHit || pathHit) covered++
  }
  if (covered === 0) return 0

  const coverage = covered / queryTokens.length
  if (queryTokens.length >= 2 && covered < queryTokens.length) return 0

  const exactTitlePhraseHit = phrase.length >= 4 && titleNorm.includes(phrase)
  const nearTitlePhraseHit =
    phrase.length >= 4 &&
    !exactTitlePhraseHit &&
    (headingNorm.includes(phrase) || aliasNorm.includes(phrase) || (leadNorm && leadNorm.includes(phrase)))
  const phraseInTitleZone =
    phrase.length >= 6 &&
    (titleNorm.includes(phrase) ||
      headingNorm.includes(phrase) ||
      (leadNorm && leadNorm.includes(phrase)) ||
      `${titleNorm} ${headingNorm}`.includes(phrase))
  const allInTitle = queryTokens.every((qt) => hitMap[qt]?.title)
  const allInAlias = queryTokens.every((qt) => hitMap[qt]?.alias)
  const allInHeading = queryTokens.every((qt) => hitMap[qt]?.heading)
  const win = minWindowAllQueryTokens(bodyWords, queryTokens)

  let score = 8
  if (exactTitlePhraseHit) score += 268
  else if (phraseInTitleZone) score += 138
  else if (nearTitlePhraseHit) score += 72

  for (const qt of queryTokens) {
    const hit = hitMap[qt]
    if (hit.title) score += 68
    else if (hit.alias) score += 54
    else if (hit.heading) score += 44
    else if (hit.lead) score += 24
    else if (hit.path) score += 28
    else if (hit.body) score += 8
  }

  if (allInTitle) score += 92
  else if (allInAlias) score += 58
  else if (allInHeading) score += 44

  if (queryTokens.length >= 2 && win !== null) {
    score += Math.min(36, Math.max(0, 40 - win))
  }
  score += Math.min(12, Math.round(proximityBonus(bodyWords, queryTokens) * 0.4))
  score += Math.round(coverage * 68)

  if (
    queryTokens.length >= 3 &&
    phrase.length >= 10 &&
    bodyNorm.includes(phrase) &&
    (titleNorm.includes(phrase) || headingNorm.includes(phrase) || aliasNorm.includes(phrase))
  ) {
    score += 16
  }

  return score
}

/**
 * Индекс первого слова в plain, для которого есть strong-совпадение с любым токеном запроса.
 * @param {string} plain
 * @param {string[]} queryTokens
 * @returns {number} -1 если не найдено
 */
export function findFirstStrongMatchWordIndex(plain, queryTokens) {
  const re = /[\p{L}\p{N}]+/gu
  let idx = 0
  let m
  while ((m = re.exec(plain)) !== null) {
    const norm = normalizeToken(m[0])
    for (const qt of queryTokens) {
      if (strongTokenMatch(qt, normalizeRussianStem(norm))) return idx
    }
    idx++
  }
  return -1
}

/**
 * В сниппете есть хотя бы одно слово, которое подсветилось бы так же, как в карточке результата.
 * @param {string} snippet
 * @param {string[]} queryTokens
 */
export function snippetHasHighlightableMatch(snippet, queryTokens) {
  if (!snippet?.trim() || !queryTokens?.length) return false
  const parts = snippet.split(/([\p{L}\p{N}]+)/u)
  for (let i = 1; i < parts.length; i += 2) {
    const w = normalizeToken(parts[i])
    if (w && shouldHighlightWord(w, queryTokens)) return true
  }
  return false
}

/**
 * Фрагмент для сниппета и для Text Fragment / fallback-скролла (тот же участок plain).
 * @param {string} plain
 * @param {string[]} queryTokens
 * @param {number} [radius]
 * @param {number} [forceCenterWordIndex] индекс слова в tokensInText — центрировать окно на первом совпадении
 */
export function buildSnippetResult(plain, queryTokens, radius = 118, forceCenterWordIndex) {
  const empty = {
    snippet: '',
    scrollPhrase: '',
    windowMatchScore: 0,
  }
  if (!plain) return empty

  const tokensInText = []
  const re = /[\p{L}\p{N}]+/gu
  let m
  while ((m = re.exec(plain)) !== null) {
    tokensInText.push({
      raw: m[0],
      start: m.index,
      end: m.index + m[0].length,
      norm: normalizeRussianStem(normalizeToken(m[0])),
    })
  }

  if (tokensInText.length === 0) {
    const t = plain.slice(0, radius * 2)
    return {
      snippet: t + (plain.length > t.length ? '…' : ''),
      scrollPhrase: plain.slice(0, Math.min(80, plain.length)).trim(),
      windowMatchScore: 0,
    }
  }

  let centerTok = 0
  let bestScore = -1

  if (
    typeof forceCenterWordIndex === 'number' &&
    forceCenterWordIndex >= 0 &&
    forceCenterWordIndex < tokensInText.length
  ) {
    centerTok = forceCenterWordIndex
    bestScore = 1
  } else {
    let bestI = 0
    bestScore = -1
    for (let i = 0; i < tokensInText.length; i++) {
      let s = 0
      const windowEnd = Math.min(i + 34, tokensInText.length)
      for (let j = i; j < windowEnd; j++) {
        const tnorm = tokensInText[j].norm
        for (const qt of queryTokens) {
          if (strongTokenMatch(qt, tnorm)) s += 3
        }
      }
      if (s > bestScore) {
        bestScore = s
        bestI = i
      }
    }
    centerTok = bestI
    if (bestScore <= 0) {
      outer: for (const qt of queryTokens) {
        for (let k = 0; k < tokensInText.length; k++) {
          if (strongTokenMatch(qt, tokensInText[k].norm)) {
            centerTok = k
            bestScore = 1
            break outer
          }
        }
      }
    }
  }

  const loTok = Math.max(0, centerTok - 1)
  const hiTok = Math.min(tokensInText.length - 1, centerTok + 5)
  const phraseStart = tokensInText[loTok].start
  const phraseEnd = tokensInText[hiTok].end
  let scrollPhrase = plain.slice(phraseStart, phraseEnd).replace(/\s+/g, ' ').trim()
  if (scrollPhrase.length > 115) {
    scrollPhrase = `${scrollPhrase.slice(0, 112).trim()}…`
  }

  let windowMatchScore = 0
  const densLo = Math.max(0, centerTok - 5)
  const densHi = Math.min(tokensInText.length - 1, centerTok + 7)
  for (let j = densLo; j <= densHi; j++) {
    for (const qt of queryTokens) {
      if (strongTokenMatch(qt, tokensInText[j].norm)) windowMatchScore += 1
    }
  }

  const center = Math.floor(
    (tokensInText[centerTok].start + tokensInText[centerTok].end) / 2,
  )
  const from = Math.max(0, center - radius)
  const to = Math.min(plain.length, center + radius)
  let snippet = plain.slice(from, to).trim()
  if (from > 0) snippet = `… ${snippet}`
  if (to < plain.length) snippet = `${snippet} …`

  return { snippet, scrollPhrase, windowMatchScore }
}

/** @param {string} articlePath */
export function getSectionTitleForPath(articlePath) {
  for (const top of navTree) {
    if (top.path === articlePath) return top.title
    if (top.children?.length && navSubtreeContains(top, articlePath)) {
      return top.title
    }
  }
  return 'Документация'
}

/**
 * @param {Map<string, { md: string, article: { title: string, path: string } }>} docsMap
 * @param {string} query
 * @param {string | null} [sectionRootPath] если задан — только статьи этого раздела (корень user-guide)
 */
export function searchDocuments(docsMap, query, sectionRootPath = null) {
  const queryTokens = searchTokensFromQuery(query)
  if (queryTokens.length === 0) return []

  const queryNormFull = normalizeText(query).replace(/\s+/g, ' ')
  const taskAuthPak = queryWantsTaskAuthOnPak(queryNormFull)
  const phrase = normalizeText(queryTokens.join(' ')).replace(/\s+/g, ' ').trim()

  const results = []

  for (const [, { md, article }] of docsMap) {
    if (sectionRootPath && !articleUnderSectionRoot(article.path, sectionRootPath)) continue
    // Разводящая страница раздела (user-guide) даёт ложные совпадения по ссылкам в списке и дублирует название раздела.
    if (sectionRootPath && article.path === sectionRootPath) continue
    const { body: bodyWithoutFrontmatter, meta } = parseSearchFrontmatter(md)
    const externalMeta = searchMetadataByPath[article.path] || {}
    const mergedMeta = {
      aliases: [...(meta.aliases || []), ...(externalMeta.aliases || [])],
      keywords: [...(meta.keywords || []), ...(externalMeta.keywords || [])],
      searchTerms: [...(meta.searchTerms || []), ...(externalMeta.searchTerms || [])],
    }
    const titleFromMdRaw = extractLeadingHeading(bodyWithoutFrontmatter)
    const titleFromMd = titleFromMdRaw ? toPlainTextForSearch(titleFromMdRaw) : ''
    const titleNavPlain = toPlainTextForSearch(article.title)
    const titleBlob = dedupeTitleBlob(titleNavPlain, titleFromMd)
    const headingLinesRaw = extractHeadings(bodyWithoutFrontmatter)
    const headingsPlain = toPlainTextForSearch(headingLinesRaw.join(' '))
    const aliasesPlain = toPlainTextForSearch(
      [...mergedMeta.aliases, ...mergedMeta.keywords, ...mergedMeta.searchTerms].join(' '),
    )
    const plainBody = toPlainTextForSearch(bodyWithoutFrontmatter)
    const leadPlain = extractLeadPlain(bodyWithoutFrontmatter)
    const plainFull = buildPlainFullForSnippet(titleNavPlain, titleFromMd, plainBody)
    const pathPlain = toPlainTextForSearch(article.path.replace(/\//g, ' '))
    const titleNormForQual = normOneLine(toPlainTextForSearch(titleBlob))
    const pathNormForQual = normOneLine(pathPlain)
    const aliasLinesNorm = [...mergedMeta.aliases, ...mergedMeta.keywords, ...mergedMeta.searchTerms].map((x) =>
      normOneLine(toPlainTextForSearch(x)),
    )
    const headingLinesNorm = headingLinesRaw.map((h) => normOneLine(toPlainTextForSearch(h)))

    let score
    if (taskAuthPak) {
      const qual = qualifyTaskAuthOnPakDocument({
        titleNorm: titleNormForQual,
        pathNorm: pathNormForQual,
        aliasLinesNorm,
        headingLinesNorm,
      })
      if (!qual.ok) continue
      score = scoreDocumentTaskAuthOnPak(
        {
          titleText: titleBlob,
          aliasText: aliasesPlain,
          headingsText: headingsPlain,
          leadText: leadPlain,
          bodyText: plainBody,
          pathText: pathPlain,
        },
        queryTokens,
        qual,
        phrase,
      )
    } else {
      score = scoreDocument(
        {
          titleText: titleBlob,
          aliasText: aliasesPlain,
          headingsText: headingsPlain,
          leadText: leadPlain,
          bodyText: plainBody,
          pathText: pathPlain,
        },
        queryTokens,
      )
    }
    if (score <= 0) continue
    let { snippet, scrollPhrase, windowMatchScore } = buildSnippetResult(
      plainFull,
      queryTokens,
    )
    if (!snippetHasHighlightableMatch(snippet, queryTokens)) {
      const fc = findFirstStrongMatchWordIndex(plainFull, queryTokens)
      if (fc >= 0) {
        const retry = buildSnippetResult(plainFull, queryTokens, 118, fc)
        snippet = retry.snippet
        scrollPhrase = retry.scrollPhrase
        windowMatchScore = retry.windowMatchScore
      }
    }
    if (!snippetHasHighlightableMatch(snippet, queryTokens)) continue
    if (taskAuthPak) score += Math.min(windowMatchScore, 14) * 0.85
    else score += Math.min(windowMatchScore, 24) * 1.1
    results.push({
      path: article.path,
      title: article.title,
      sectionTitle: getSectionTitleForPath(article.path),
      score,
      snippet,
      scrollPhrase: scrollPhrase || '',
    })
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return a.title.localeCompare(b.title, 'ru')
  })
  if (taskAuthPak) return filterTaskAuthPakResults(results)
  return filterResultsByRelativeScore(results)
}

function isNewsPath(path) {
  const top = (path || '').split('/')[0] || ''
  return top.toLowerCase() === 'news' || top === '1_news'
}

function isSectionRootPath(path) {
  if (!path) return false
  if (/\/user_guide$/.test(path)) return true
  if (/\/articles\/00_main$/.test(path)) return true
  return false
}

/**
 * Индекс для поиска: только статьи из nav (flatArticles). Загрузка через fetch с `/content/…`
 * — Vite 7+ не позволяет import.meta.glob по `public/`, иначе модуль не собирается (пустой экран).
 *
 * @returns {Promise<Map<string, { md: string, article: { title: string, path: string } }>>}
 */
export async function loadAllDocs() {
  const articleMap = new Map(flatArticles.map((a) => [a.path, a]))
  const base = (import.meta.env.BASE_URL || '').replace(/\/$/, '')

  const entries = await Promise.all(
    Array.from(articleMap.values())
      .filter((article) => !isNewsPath(article.path))
      .map(async (article) => {
        const path = `${base}/content/${article.path}.md`.replace(/^\/+/, '/')
        const url = new URL(path, window.location.origin).href
        try {
          const r = await fetch(url, { cache: 'no-cache' })
          if (!r.ok) return [article.path, { md: '', article }]
          const md = await r.text()
          return [article.path, { md, article }]
        } catch {
          return [article.path, { md: '', article }]
        }
      }),
  )

  return new Map(entries)
}

/**
 * Быстрые подсказки только по заголовкам: каждое слово запроса должно находиться в заголовке.
 * Возвращает раздел + заголовок, чтобы различать одноимённые статьи.
 * @param {string} query
 * @param {number} limit
 * @param {string | null} [sectionRootPath] только статьи раздела
 * @returns {{ path: string, title: string, sectionTitle: string }[]}
 */
export function suggestArticlesByTitle(query, limit = 6, sectionRootPath = null) {
  const qTokens = searchTokensFromQuery(query)
  if (qTokens.length === 0) return []
  const phrase = normalizeText(qTokens.join(' ')).replace(/\s+/g, ' ').trim()
  /** @type {{ article: { title: string, path: string }, score: number, sectionTitle: string }[]} */
  const scored = []
  for (const article of flatArticles) {
    if (sectionRootPath && !articleUnderSectionRoot(article.path, sectionRootPath)) continue
    if (sectionRootPath && article.path === sectionRootPath) continue
    const titleNorm = normalizeText(article.title)
    if (!titleNorm) continue
    const titleWords = tokenize(article.title)
    let allMatch = true
    for (const qt of qTokens) {
      const inTitle =
        titleNorm.includes(qt) || titleWords.some((w) => strongTokenMatch(qt, w))
      if (!inTitle) {
        allMatch = false
        break
      }
    }
    if (!allMatch) continue
    let score = qTokens.length * 15
    if (phrase.length >= 4 && titleNorm.includes(phrase)) score += 40
    const sectionTitle = getSectionTitleForPath(article.path)
    scored.push({ article, score, sectionTitle })
  }
  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((x) => ({
    path: x.article.path,
    title: x.article.title,
    sectionTitle: x.sectionTitle,
  }))
}

/**
 * Подсказки с учетом title + aliases/keywords/searchTerms + path.
 * @param {Map<string, { md: string, article: { title: string, path: string } }>} docsMap
 * @param {string} query
 * @param {number} limit
 * @param {string | null} sectionRootPath
 */
export function suggestArticles(docsMap, query, limit = 6, sectionRootPath = null) {
  const qTokens = searchTokensFromQuery(query)
  if (!docsMap || qTokens.length === 0) return []
  const queryNormFull = normalizeText(query).replace(/\s+/g, ' ')
  const taskAuthPak = queryWantsTaskAuthOnPak(queryNormFull)

  /** @type {{ path: string, title: string, sectionTitle: string, score: number }[]} */
  const scored = []
  for (const [path, { md, article }] of docsMap) {
    if (sectionRootPath && !articleUnderSectionRoot(path, sectionRootPath)) continue
    if (sectionRootPath && path === sectionRootPath) continue
    if (isSectionRootPath(path)) continue
    const { meta, body } = parseSearchFrontmatter(md)
    const externalMeta = searchMetadataByPath[path] || {}
    const mergedMeta = {
      aliases: [...(meta.aliases || []), ...(externalMeta.aliases || [])],
      keywords: [...(meta.keywords || []), ...(externalMeta.keywords || [])],
      searchTerms: [...(meta.searchTerms || []), ...(externalMeta.searchTerms || [])],
    }
    const titleFromMdRaw = extractLeadingHeading(body)
    const titleFromMd = titleFromMdRaw ? toPlainTextForSearch(titleFromMdRaw) : ''
    const titleNavPlain = toPlainTextForSearch(article.title)
    const titleBlob = dedupeTitleBlob(titleNavPlain, titleFromMd)
    const aliasText = [
      ...mergedMeta.aliases,
      ...mergedMeta.keywords,
      ...mergedMeta.searchTerms,
    ].join(' ')
    const titleWords = tokenizeForSearch(titleBlob)
    const aliasWords = tokenizeForSearch(aliasText)
    const pathWords = tokenizeForSearch(path.replace(/\//g, ' '))
    const phrase = normalizeText(qTokens.join(' ')).replace(/\s+/g, ' ').trim()
    const titleNorm = normalizeText(titleBlob)
    const aliasNorm = normalizeText(aliasText)
    const titleAliasPathNorm = normalizeText(`${titleBlob} ${aliasText} ${path.replace(/\//g, ' ')}`)
    const docAuthBroadSugg =
      AUTH_LOGIN_INTENT_RE.test(titleAliasPathNorm) ||
      CONNECT_INTENT_RE.test(titleAliasPathNorm) ||
      OPEN_NAV_INTENT_RE.test(titleAliasPathNorm)
    const docPakSugg = hasPakMarker(titleAliasPathNorm)

    if (taskAuthPak) {
      const titleNormForQual = normOneLine(toPlainTextForSearch(titleBlob))
      const pathNormForQual = normOneLine(toPlainTextForSearch(path.replace(/\//g, ' ')))
      const aliasLinesNorm = [...mergedMeta.aliases, ...mergedMeta.keywords, ...mergedMeta.searchTerms].map((x) =>
        normOneLine(toPlainTextForSearch(x)),
      )
      const headingLinesNorm = extractHeadings(body).map((h) => normOneLine(toPlainTextForSearch(h)))
      const qual = qualifyTaskAuthOnPakDocument({
        titleNorm: titleNormForQual,
        pathNorm: pathNormForQual,
        aliasLinesNorm,
        headingLinesNorm,
      })
      if (!qual.ok) continue
    }

    let covered = 0
    let score = 0
    for (const qt of qTokens) {
      let pts = 0
      if (tokenMatchesSomeWord(qt, titleWords)) pts = 42
      else if (tokenMatchesSomeWord(qt, aliasWords)) pts = 34
      else if (tokenMatchesSomeWord(qt, pathWords)) pts = 24
      else if (!taskAuthPak && isAuthRelatedQueryStem(qt) && docAuthBroadSugg) pts = 18
      else if (!taskAuthPak && isPakRelatedQueryStem(qt) && docPakSugg) pts = 18
      if (pts > 0) {
        score += pts
        covered++
      }
    }
    if (covered === 0) continue
    if (qTokens.length >= 2 && covered < qTokens.length) continue
    if (phrase.length >= 4 && titleNorm.includes(phrase)) score += 90
    else if (phrase.length >= 4 && aliasNorm.includes(phrase)) score += 54
    if (covered === qTokens.length && qTokens.length > 1) score += 25
    if (body?.trim()) score += 4

    scored.push({
      path: article.path,
      title: article.title,
      sectionTitle: getSectionTitleForPath(article.path),
      score,
    })
  }
  scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'ru'))
  const cap = taskAuthPak ? Math.min(limit, 3) : limit
  return scored.slice(0, cap).map(({ score, ...rest }) => rest)
}
