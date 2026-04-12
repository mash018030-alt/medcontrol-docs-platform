import { Link } from 'react-router-dom'
import {
  DOCUMENTATION_MC_CLOUD_HUB_PATH,
  DOCUMENTATION_MC_MOBILE_HUB_PATH,
} from '../../constants/docsRoutes.js'

/**
 * Главная /documentation: выбор продукта (MC Cloud / MC Mobile).
 */
export default function DocsProductPickerPage() {
  return (
    <div className="docs-dashboard docs-dashboard--home docs-dashboard--product-picker">
      <h1 className="docs-dashboard-page-title">Документация</h1>
      <p className="docs-dashboard-product-picker__lead">
        Выберите продукт: в MC Cloud собрана текущая веб-документация платформы.
      </p>
      <div className="docs-dashboard-product-picker__grid">
        <Link
          to={DOCUMENTATION_MC_CLOUD_HUB_PATH}
          className="docs-dashboard-product-picker__card docs-dashboard-product-picker__card--cloud"
        >
          <span className="docs-dashboard-product-picker__card-title">MC Cloud</span>
          <span className="docs-dashboard-product-picker__card-desc">
            Глоссарий, общее руководство, администрирование, медкабинет, медадминистратор и остальные разделы
            веб-интерфейса
          </span>
        </Link>
        <Link
          to={DOCUMENTATION_MC_MOBILE_HUB_PATH}
          className="docs-dashboard-product-picker__card docs-dashboard-product-picker__card--mobile"
        >
          <span className="docs-dashboard-product-picker__card-title">MC Mobile</span>
          <span className="docs-dashboard-product-picker__card-desc">
            Руководство по работе с ПАК (MC Mobile); дальше материалы можно дробить на отдельные статьи
          </span>
        </Link>
      </div>
    </div>
  )
}
