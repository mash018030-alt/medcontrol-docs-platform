import { Link } from 'react-router-dom'
import { DOCS_DASHBOARD_PATH } from '../../constants/docsRoutes.js'
import SearchBar from './SearchBar'
import DocsMobileHubGrid from './DocsMobileHubGrid'

/** Хаб MC Mobile: поиск и карточки разделов (как `/documentation/cloud`). */
export default function DocsMobileHubPage() {
  return (
    <div className="docs-dashboard docs-dashboard--home">
      <p className="docs-dashboard-cloud-hub__back">
        <Link to={DOCS_DASHBOARD_PATH} className="docs-dashboard-cloud-hub__back-link">
          ← Выбор продукта
        </Link>
      </p>
      <h1 className="docs-dashboard-page-title">MC Mobile</h1>
      <SearchBar />
      <DocsMobileHubGrid />
    </div>
  )
}
