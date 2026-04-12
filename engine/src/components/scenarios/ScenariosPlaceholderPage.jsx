import { Link } from 'react-router-dom'
import { DOCS_DASHBOARD_PATH } from '../../constants/docsRoutes.js'

/** Заглушка раздела «Частые сценарии». */
export default function ScenariosPlaceholderPage() {
  return (
    <div className="docs-platform-home docs-docs-hub-placeholder">
      <div className="docs-platform-home__inner">
        <p className="docs-platform-home__eyebrow">Справка</p>
        <h1 className="docs-platform-home__title">Частые сценарии</h1>
        <p className="docs-platform-home__lead">
          Здесь будут пошаговые сценарии для типовых задач. Раздел в работе — материалы добавим отдельно.
        </p>
        <div className="docs-platform-home__cta">
          <Link to={DOCS_DASHBOARD_PATH} className="docs-platform-home__cta-primary">
            К документации
          </Link>
        </div>
      </div>
    </div>
  )
}
