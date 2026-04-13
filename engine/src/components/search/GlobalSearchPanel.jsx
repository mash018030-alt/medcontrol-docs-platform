import SearchInput from './SearchInput'
import SearchResults from './SearchResults'

/**
 * Общая разметка поиска (поле, статус индекса, результаты) — та же логика, что на /search.
 *
 * @param {'page' | 'overlay'} [variant] `overlay` — модалка из шапки: та же inline-выдача, без нижних
 *   служебных строк; область результатов со своим скроллом (стабильная геометрия модалки).
 */
export default function GlobalSearchPanel({
  inputId,
  inputRef,
  inputValue,
  onInputChange,
  onEnter,
  suggestions,
  onSuggestionPick,
  showSuggestionSection = true,
  hintId,
  hintText,
  placeholder = 'Поиск',
  status,
  error,
  searchQ,
  results,
  showSectionLabelInResults = true,
  variant = 'page',
  children,
}) {
  const isOverlay = variant === 'overlay'

  /**
   * Страница /search: запрос в URL совпадает с полем — без автодополнения и строки «подготовка».
   * В оверлее не используем (searchQ с debounce не означает «страница выдачи»).
   */
  const committedToResults =
    !isOverlay &&
    Boolean(searchQ?.trim()) &&
    inputValue.trim() === searchQ.trim()

  const showVisibleLoadingRow =
    !isOverlay && status === 'loading' && !committedToResults

  const showInlineResults = status === 'ready' && Boolean(searchQ?.trim())

  const resultsEl = showInlineResults ? (
    <SearchResults
      results={results}
      query={searchQ}
      showSectionLabel={showSectionLabelInResults}
      showResultCount={!isOverlay}
    />
  ) : null

  const overlayInputAriaLabel =
    'Поиск по документации. Подсказки при вводе, ниже — результаты по тексту статей. Enter открывает страницу полной выдачи.'

  const searchInputEl = (
    <SearchInput
      id={inputId}
      inputRef={inputRef}
      value={inputValue}
      onChange={onInputChange}
      onEnter={onEnter}
      suggestions={suggestions}
      showSuggestionSection={showSuggestionSection}
      onSuggestionPick={onSuggestionPick}
      placeholder={placeholder}
      aria-describedby={
        isOverlay || committedToResults ? undefined : hintId
      }
      inputAriaLabel={isOverlay ? overlayInputAriaLabel : undefined}
      indexLoading={isOverlay && status === 'loading'}
      wrapClassName={isOverlay ? 'docs-dashboard-search--overlay-dialog' : ''}
      suppressSuggestions={committedToResults}
    />
  )

  if (isOverlay) {
    return (
      <div className="docs-global-search-panel--overlay">
        <div className="docs-global-search-panel--overlay__chrome">
          {searchInputEl}
        </div>
        {status === 'error' ? (
          <span className="docs-sr-only" role="alert" aria-live="assertive">
            Не удалось загрузить документы для поиска.
            {error?.message ? ` ${error.message}` : ''}
          </span>
        ) : null}
        <div className="docs-global-search-panel--overlay__results">
          {children}
          {resultsEl}
        </div>
      </div>
    )
  }

  return (
    <>
      {searchInputEl}
      {!committedToResults ? (
        <p id={hintId} className="docs-sr-only">
          {hintText}
        </p>
      ) : null}
      {showVisibleLoadingRow ? (
        <p className="docs-search-status">Подготовка поиска по текстам…</p>
      ) : null}
      {status === 'error' ? (
        <p className="docs-search-status docs-search-status--error" role="alert">
          Не удалось загрузить документы для поиска.
          {error?.message ? ` ${error.message}` : ''}
        </p>
      ) : null}
      {children}
      {resultsEl}
    </>
  )
}
