import { findAndReplace } from 'hast-util-find-and-replace'
import { convertElement } from 'hast-util-is-element'
import { h } from 'hastscript'
import glossary from '../../content/0_docs/0_Cloud/0_glossariy/docs-glossary.json'

function hasDomClass(el, name) {
  if (el?.type !== 'element') return false
  const cls = el.properties?.className
  const list = Array.isArray(cls) ? cls : String(cls || '').split(/\s+/).filter(Boolean)
  return list.includes(name)
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const glossaryIgnore = convertElement([
  'code',
  'pre',
  'kbd',
  'samp',
  'script',
  'style',
  'textarea',
  'title',
  'a',
  /* В заголовках не размечаем глоссарий: иначе в ТОС попадает textContent скрытой панели с определением */
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  (el) => hasDomClass(el, 'docs-inline-tip'),
])

function buildGlossaryPattern(terms) {
  const body = terms.map(escapeRegex).join('|')
  return new RegExp(`(?<![\\p{L}\\p{N}])(${body})(?![\\p{L}\\p{N}])`, 'gu')
}

/**
 * Подсвечивает термины из content/0_docs/0_Cloud/0_glossariy/docs-glossary.json интерактивными тултипами (.docs-inline-tip--glossary).
 * Запускать после rehypeInlineTooltip; не трогает code/pre/a, заголовки h1–h6 и уже размеченные подсказки.
 */
export function rehypeApplyGlossary() {
  const entries = Object.entries(glossary)
  if (entries.length === 0) {
    return () => {}
  }

  const terms = entries.map(([k]) => k).sort((a, b) => b.length - a.length)
  const map = new Map(entries)
  const pattern = buildGlossaryPattern(terms)

  return (tree) => {
    findAndReplace(
      tree,
      [
        [
          pattern,
          (full, term) => {
            const row = map.get(term)
            if (!row?.description) return false
            const title = String(term)
            const desc = String(row.description)
            return h(
              'span',
              { className: ['docs-inline-tip', 'docs-inline-tip--glossary'], tabIndex: 0 },
              [
                h('span', { className: ['docs-inline-tip__term'] }, [title]),
                h(
                  'span',
                  { className: ['docs-inline-tip__panel', 'docs-inline-tip__panel--doc'], role: 'tooltip' },
                  [
                    h('span', { className: ['docs-inline-tip__panel-title'] }, [title]),
                    h('span', { className: ['docs-inline-tip__panel-desc'] }, [desc]),
                  ],
                ),
              ],
            )
          },
        ],
      ],
      { ignore: glossaryIgnore },
    )
  }
}
