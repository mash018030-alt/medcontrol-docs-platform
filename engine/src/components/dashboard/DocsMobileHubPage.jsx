import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { MC_MOBILE_PAK_MAIN_SLUG } from '../../data/nav.js'
import { getDocsNavSearchSuffix } from '../../utils/docsVersionNav'
import SectionArticleNavList from '../SectionArticleNavList'

/**
 * Хаб MC Mobile: дерево в сайдбаре + одна ссылка на корень раздела «Работа с ПАК» (как карточки разделов на `/documentation/cloud`).
 */
export default function DocsMobileHubPage() {
  const location = useLocation()
  const navSearchSuffix = getDocsNavSearchSuffix(location.search)
  const sectionNodes = useMemo(
    () => [{ title: 'Работа с ПАК', path: MC_MOBILE_PAK_MAIN_SLUG }],
    [],
  )

  return (
    <article className="docs-article">
      <div className="docs-article-body">
        <h1 className="docs-dashboard-page-title">MC Mobile</h1>
        <p className="docs-dashboard-product-picker__lead">
          Перейдите к нужной теме по ссылке ниже или выберите её в меню слева.
        </p>
        <SectionArticleNavList
          nodes={sectionNodes}
          navSearchSuffix={navSearchSuffix}
          ariaLabel="Документация MC Mobile"
        />
      </div>
    </article>
  )
}
