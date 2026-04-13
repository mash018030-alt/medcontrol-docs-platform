/**
 * Дашборд продуктовой документации (корень дерева статей в этом репозитории).
 * Корень сайта `/` — отдельная главная «платформа документации».
 */
export const DOCS_DASHBOARD_PATH = '/documentation'

/** Slug маршрута хаба MC Cloud (совпадает с `path` узла в `navTree`, без ведущего `/`). */
export const DOCUMENTATION_MC_CLOUD_NAV_SLUG = 'documentation/cloud'

/** Хаб MC Cloud: дерево разделов слева + вводная страница (без карточного дашборда). */
export const DOCUMENTATION_MC_CLOUD_HUB_PATH = `/${DOCUMENTATION_MC_CLOUD_NAV_SLUG}`

/** Slug маршрута хаба MC Mobile (как {@link DOCUMENTATION_MC_CLOUD_NAV_SLUG}; не путь к `.md`). */
export const DOCUMENTATION_MC_MOBILE_NAV_SLUG = 'documentation/mobile'

/** Хаб MC Mobile: дерево слева + список подстатей со ссылками. */
export const DOCUMENTATION_MC_MOBILE_HUB_PATH = `/${DOCUMENTATION_MC_MOBILE_NAV_SLUG}`

/** Частые сценарии (пока заглушка). */
export const SCENARIOS_PATH = '/scenarios'

/** Заглушка второго продукта на платформе (переключатель в шапке на `/` и здесь). */
export const SAFE_MOBILE_PATH = '/safe-mobile'

/** Нет бокового дерева статей: хабы документации и служебные страницы. */
export function isDocsTreelessHubPath(pathname) {
  const n = (pathname || '').replace(/\/+$/, '') || '/'
  return (
    n === DOCS_DASHBOARD_PATH ||
    n === SCENARIOS_PATH ||
    n === '/search' ||
    n === '/section-pdf-bundle'
  )
}
