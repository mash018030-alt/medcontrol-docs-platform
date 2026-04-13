import { findAndReplace } from 'hast-util-find-and-replace'
import { convertElement } from 'hast-util-is-element'
import { h } from 'hastscript'

/**
 * Пояснения (сноски в тексте):
 * - [[видимый фрагмент|текст подсказки]]
 * - фрагмент{i: "текст подсказки"} — сразу после текста, кавычки ASCII "
 *
 * Рендер: видимый текст + иконка «i» (триггер), без подчёркивания текста.
 * Не срабатывает в code/pre/a и внутри уже размеченных .docs-inline-tip.
 */
const BRACKET_PATTERN = /\[\[([^\]|]+?)\|([^\]]+?)\]\]/g
/* Не жадный префикс до первого {i:…} в узле */
const INFO_SUFFIX_PATTERN = /([\s\S]*?)\{i:\s*"([^"]*)"\}/g

function hasDomClass(el, name) {
  if (el?.type !== 'element') return false
  const cls = el.properties?.className
  const list = Array.isArray(cls) ? cls : String(cls || '').split(/\s+/).filter(Boolean)
  return list.includes(name)
}

const ignore = convertElement([
  'code',
  'pre',
  'kbd',
  'samp',
  'script',
  'style',
  'textarea',
  'title',
  'a',
  (el) => hasDomClass(el, 'docs-inline-tip'),
])

function buildNoteHast(labelRaw, tipRaw, labelMode = 'both') {
  const raw = String(labelRaw)
  const label =
    labelMode === 'suffix' ? raw.replace(/\s+$/u, '').trimStart() : raw.trim()
  const tip = String(tipRaw).trim()
  if (!label || !tip) return false
  return h(
    'span',
    { className: ['docs-inline-tip', 'docs-inline-tip--note'], tabIndex: -1 },
    [
      h('span', { className: ['docs-inline-tip__note-line'] }, [
        h('span', { className: ['docs-inline-tip__note-text'] }, [label]),
        '\u00a0',
        h(
          'button',
          {
            type: 'button',
            className: ['docs-inline-tip__trigger'],
            tabIndex: 0,
            'aria-label': 'Пояснение',
          },
          [
            h('span', { className: ['docs-inline-tip__trigger-ring'], 'aria-hidden': true }, [
              h('span', { className: ['docs-inline-tip__trigger-i'], 'aria-hidden': true }, ['i']),
            ]),
          ],
        ),
      ]),
      h(
        'span',
        {
          className: ['docs-inline-tip__panel', 'docs-inline-tip__panel--doc', 'docs-inline-tip__panel--note'],
          role: 'tooltip',
        },
        [h('span', { className: ['docs-inline-tip__panel-desc'] }, [tip])],
      ),
    ],
  )
}

export function rehypeInlineTooltip() {
  return (tree) => {
    findAndReplace(
      tree,
      [
        [
          BRACKET_PATTERN,
          (_full, label, tip) => buildNoteHast(label, tip),
        ],
      ],
      { ignore },
    )
    findAndReplace(
      tree,
      [
        [
          INFO_SUFFIX_PATTERN,
          (_full, prefix, tip) => {
            const t = String(tip).trim()
            if (!t) return false
            return buildNoteHast(prefix, t, 'suffix')
          },
        ],
      ],
      { ignore },
    )
  }
}
