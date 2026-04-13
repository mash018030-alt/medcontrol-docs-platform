/**
 * Удаляет вывод GFM-сносок: блок section.footnotes и ссылки-сноски (sup > a#user-content-fnref-*).
 * Содержимое сносок должно быть перенесено в глоссарий или [[термин|текст]].
 */

function isFootnotesSection(node) {
  if (!node || node.type !== 'element' || node.tagName !== 'section') return false
  const cls = node.properties?.className
  const classes = Array.isArray(cls) ? cls : cls ? String(cls).split(/\s+/) : []
  if (classes.includes('footnotes')) return true
  if (node.properties && Object.prototype.hasOwnProperty.call(node.properties, 'dataFootnotes')) return true
  return false
}

function isFootnoteRefSup(node) {
  if (!node || node.type !== 'element' || node.tagName !== 'sup') return false
  const a = node.children?.[0]
  if (!a || a.type !== 'element' || a.tagName !== 'a') return false
  const href = a.properties?.href
  return typeof href === 'string' && href.startsWith('#user-content-fn-')
}

function stripFootnotesFromNode(node) {
  if (!node || typeof node !== 'object') return
  if (node.type === 'root' || node.type === 'element') {
    if (!Array.isArray(node.children)) return
    const out = []
    for (const ch of node.children) {
      if (ch?.type === 'element' && isFootnotesSection(ch)) continue
      if (ch?.type === 'element' && isFootnoteRefSup(ch)) continue
      stripFootnotesFromNode(ch)
      out.push(ch)
    }
    node.children = out
  }
}

export function rehypeStripGfmFootnotes() {
  return (tree) => {
    stripFootnotesFromNode(tree)
  }
}
