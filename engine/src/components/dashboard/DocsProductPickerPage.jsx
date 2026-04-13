import { Link } from 'react-router-dom'
import {
  DOCUMENTATION_MC_CLOUD_HUB_PATH,
  DOCUMENTATION_MC_MOBILE_HUB_PATH,
} from '../../constants/docsRoutes.js'
import SearchBar from './SearchBar'

/**
 * Главная /documentation: выбор продукта (MC Cloud / MC Mobile).
 */
export default function DocsProductPickerPage() {
  return (
    <div className="docs-dashboard docs-dashboard--home docs-dashboard--product-picker">
      <h1 className="docs-dashboard-page-title">Документация</h1>
      <div className="docs-dashboard-product-picker__search" role="search">
        <SearchBar />
      </div>
      <div className="docs-dashboard-product-picker__grid">
        <Link
          to={DOCUMENTATION_MC_CLOUD_HUB_PATH}
          className="docs-dashboard-product-picker__card docs-dashboard-product-picker__card--cloud"
        >
          <span className="docs-dashboard-product-picker__card-title">MC Cloud</span>
          <span className="docs-dashboard-product-picker__card-desc">
            Документация MC Cloud: работа в браузере (АРМ) — осмотры, пользователи и организации, документы, отчёты, ПАК
            и уведомления; администрирование доступа и объектов; медкабинет и вынесение заключений; настройки
            медадминистратора; глоссарий терминов
          </span>
        </Link>
        <Link
          to={DOCUMENTATION_MC_MOBILE_HUB_PATH}
          className="docs-dashboard-product-picker__card docs-dashboard-product-picker__card--mobile"
        >
          <span className="docs-dashboard-product-picker__card-title">MC Mobile</span>
          <span className="docs-dashboard-product-picker__card-desc">
            Руководство «Работа с ПАК»: виды и условия эксплуатации терминала, настройка и вход, разделы интерфейса, осмотры
            (правила, процесс, результат, серии и онлайн), талоны и уведомления, частые вопросы
          </span>
        </Link>
      </div>
    </div>
  )
}
