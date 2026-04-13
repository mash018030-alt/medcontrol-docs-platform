import { useState, useEffect } from 'react'
import SearchResultItem from './SearchResultItem'

/**
 * showResultCount: на странице /search — строка «Найдено: N»; в overlay шапки — false: в DOM нет ни `<p>`, ни
 * sr-only (иначе возможен «фантомный» ряд из-за clip/позиционирования); число передаётся в aria-label списка.
 *
 * @param {{
 *   results: { path: string, title: string, sectionTitle: string, snippet: string, score: number }[],
 *   query: string,
 *   showSectionLabel?: boolean,
 *   showResultCount?: boolean,
 * }} props
 */
export default function SearchResults({
  results,
  query,
  showSectionLabel = true,
  showResultCount = true,
}) {
  const [openId, setOpenId] = useState(null)
  const q = query.trim()

  useEffect(() => {
    setOpenId(null)
  }, [query])

  if (!q) return null

  if (results.length === 0) {
    return (
      <div className="docs-search-empty">
        <p className="docs-search-empty-title">Ничего не найдено</p>
        <p className="docs-search-empty-text">
          Попробуйте изменить формулировку или использовать другие слова.
        </p>
      </div>
    )
  }

  const listAriaLabel =
    !showResultCount && results.length > 0
      ? `Результаты поиска, найдено: ${results.length}`
      : undefined

  return (
    <div
      className={`docs-search-results${!showResultCount ? ' docs-search-results--no-count-row' : ''}`}
    >
      {showResultCount ? (
        <p className="docs-search-count" aria-live="polite">
          Найдено: {results.length}
        </p>
      ) : null}
      <ul className="docs-search-results-list" aria-label={listAriaLabel}>
        {results.map((r) => (
          <li key={r.path}>
            <SearchResultItem
              result={r}
              query={q}
              showSectionLabel={showSectionLabel}
              expanded={openId === r.path}
              onToggle={() => setOpenId((prev) => (prev === r.path ? null : r.path))}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
