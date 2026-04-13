import {
  DOCS_DASHBOARD_PATH,
  DOCUMENTATION_MC_CLOUD_NAV_SLUG,
  DOCUMENTATION_MC_MOBILE_NAV_SLUG,
} from '../constants/docsRoutes.js'
import { navTree, navSubtreeContains } from '../data/nav'

/**
 * «Корень раздела» для кнопки «назад»: при обёртке MC Cloud — первый реальный раздел
 * (Глоссарий, Общее, …), а не узел-хаб без статей.
 */
export function findTopSectionNodeForSlug(slug) {
  for (const top of navTree) {
    if (top.path === slug || navSubtreeContains(top, slug)) {
      if (top.path === DOCUMENTATION_MC_CLOUD_NAV_SLUG && top.children?.length) {
        for (const sub of top.children) {
          if (sub.path === slug || navSubtreeContains(sub, slug)) return sub
        }
      }
      if (
        top.path === DOCUMENTATION_MC_MOBILE_NAV_SLUG &&
        top.children?.length &&
        top.path !== slug &&
        top.children.some((c) => c.path === slug || navSubtreeContains(c, slug))
      ) {
        return top
      }
      return top
    }
  }
  return null
}

/**
 * Контролируемый «назад» без history.back(): дашборд или корень раздела.
 * @param {string} slug путь статьи/раздела без ведущего /
 * @returns {{ to: string, ariaLabel: string }}
 */
export function getDocsBackNav(slug) {
  const section = findTopSectionNodeForSlug(slug)
  if (!section) {
    return { to: DOCS_DASHBOARD_PATH, ariaLabel: 'На главную документации' }
  }
  if (slug === section.path) {
    return { to: DOCS_DASHBOARD_PATH, ariaLabel: 'На главную документации' }
  }
  return {
    to: `/${section.path}`,
    ariaLabel: `К разделу «${section.title}»`,
  }
}
