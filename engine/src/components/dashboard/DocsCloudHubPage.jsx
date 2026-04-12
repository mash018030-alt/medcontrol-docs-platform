import { Link } from 'react-router-dom'
import { DOCS_DASHBOARD_PATH } from '../../constants/docsRoutes.js'
import SearchBar from './SearchBar'
import DocsDashboardGrid from './DocsDashboardGrid'

/** Хаб MC Cloud: поиск и карточки разделов (глоссарий, общее, …). */
export default function DocsCloudHubPage() {
  return (
    <div className="docs-dashboard docs-dashboard--home">
      <p className="docs-dashboard-cloud-hub__back">
        <Link to={DOCS_DASHBOARD_PATH} className="docs-dashboard-cloud-hub__back-link">
          ← Выбор продукта
        </Link>
      </p>
      <h1 className="docs-dashboard-page-title">MC Cloud</h1>
      <SearchBar />
      <DocsDashboardGrid />
    </div>
  )
}
