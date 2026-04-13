import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { docsDashboardSections } from '../../data/docsDashboardSections'
import { getDocsNavSearchSuffix } from '../../utils/docsVersionNav'
import SectionArticleNavList from '../SectionArticleNavList'

/**
 * Хаб MC Cloud: дерево в сайдбаре + список пяти разделов со ссылками (как на разводящей раздела).
 */
export default function DocsCloudHubPage() {
  const location = useLocation()
  const navSearchSuffix = getDocsNavSearchSuffix(location.search)
  const sectionNodes = useMemo(
    () => docsDashboardSections.map((s) => ({ title: s.title, path: s.sectionPath })),
    [],
  )

  return (
    <article className="docs-article">
      <div className="docs-article-body">
        <h1 className="docs-dashboard-page-title">MC Cloud</h1>
        <p className="docs-dashboard-product-picker__lead">
          Перейдите в нужный раздел по ссылке ниже или выберите его в меню слева.
        </p>
        <SectionArticleNavList
          nodes={sectionNodes}
          navSearchSuffix={navSearchSuffix}
          ariaLabel="Разделы документации MC Cloud"
        />
      </div>
    </article>
  )
}
