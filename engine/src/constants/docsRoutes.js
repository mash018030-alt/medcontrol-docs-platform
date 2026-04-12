/**
 * Дашборд продуктовой документации (корень дерева статей в этом репозитории).
 * Корень сайта `/` — отдельная главная «платформа документации».
 */
export const DOCS_DASHBOARD_PATH = '/documentation'

/** Все текущие статьи MC Cloud (карточки разделов + поиск). */
export const DOCUMENTATION_MC_CLOUD_HUB_PATH = '/documentation/cloud'

/** Документация MC Mobile (хаб + статьи под `0_docs/1_Moblie/`). */
export const DOCUMENTATION_MC_MOBILE_HUB_PATH = '/documentation/mobile'

/** Частые сценарии (пока заглушка). */
export const SCENARIOS_PATH = '/scenarios'

/** Заглушка второго продукта на платформе (переключатель в шапке на `/` и здесь). */
export const SAFE_MOBILE_PATH = '/safe-mobile'

/** Нет бокового дерева статей: хабы документации и служебные страницы. */
export function isDocsTreelessHubPath(pathname) {
  const n = (pathname || '').replace(/\/+$/, '') || '/'
  return (
    n === DOCS_DASHBOARD_PATH ||
    n === DOCUMENTATION_MC_CLOUD_HUB_PATH ||
    n === DOCUMENTATION_MC_MOBILE_HUB_PATH ||
    n === SCENARIOS_PATH ||
    n === '/search' ||
    n === '/section-pdf-bundle'
  )
}
