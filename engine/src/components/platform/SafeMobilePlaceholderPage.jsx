import { Link } from 'react-router-dom'
import { BookOpen, Layers, Shield, Smartphone } from 'lucide-react'
import { DOCS_DASHBOARD_PATH, SAFE_MOBILE_PATH } from '../../constants/docsRoutes.js'

/**
 * Компактная разводящая под документацию SafeMobile (палитра: SM_colors.png).
 * Реальные статьи и дерево разделов подключат отдельно.
 */
export default function SafeMobilePlaceholderPage() {
  const topics = [
    { Icon: BookOpen, title: 'Введение и обзор', text: 'Назначение продукта, роли читателя, термины.' },
    { Icon: Smartphone, title: 'Устройства', text: 'Регистрация, политики, жизненный цикл устройства.' },
    { Icon: Shield, title: 'Безопасность', text: 'Ограничения, соответствие внутренним регламентам.' },
    { Icon: Layers, title: 'Приложения и сценарии', text: 'Каталог, обновления, типовые сценарии UEM.' },
  ]

  return (
    <div className="docs-sm-hub">
      <header className="docs-sm-hub__hero" aria-labelledby="docs-sm-hub-title">
        <div className="docs-sm-hub__hero-inner">
          <div className="docs-sm-hub__hero-copy">
            <p className="docs-sm-hub__eyebrow">Документация · SafeMobile</p>
            <h1 id="docs-sm-hub-title" className="docs-sm-hub__hero-title">
              Разводящая раздела
            </h1>
            <p className="docs-sm-hub__lead">
              Здесь появится оглавление и ссылки на статьи. Ниже — заглушка тем в фирменных цветах (без маркетинговых
              блоков).
            </p>
            <div className="docs-sm-hub__hero-actions">
              <Link className="docs-sm-hub__btn docs-sm-hub__btn--teal" to={DOCS_DASHBOARD_PATH}>
                Документация платформы
              </Link>
              <Link className="docs-sm-hub__btn docs-sm-hub__btn--ghost" to="/">
                Главная платформы
              </Link>
            </div>
          </div>
          <div className="docs-sm-hub__hero-art" aria-hidden>
            <div className="docs-sm-hub__hero-phone">
              <Smartphone strokeWidth={1.25} size={40} />
              <span className="docs-sm-hub__hero-phone-badge">SM</span>
            </div>
          </div>
        </div>
      </header>

      <section className="docs-sm-hub__section docs-sm-hub__section--tint" aria-labelledby="docs-sm-hub-topics">
        <div className="docs-sm-hub__contain">
          <h2 id="docs-sm-hub-topics" className="docs-sm-hub__h2">
            Темы документации
          </h2>
          <p className="docs-sm-hub__muted docs-sm-hub__muted--inline">Черновая сетка — пункты заменятся реальными разделами.</p>
          <ul className="docs-sm-hub__topic-grid">
            {topics.map(({ Icon, title, text }) => (
              <li key={title} className="docs-sm-hub__topic-card">
                <Icon className="docs-sm-hub__topic-icon" aria-hidden strokeWidth={1.5} />
                <div className="docs-sm-hub__topic-body">
                  <span className="docs-sm-hub__topic-title">{title}</span>
                  <span className="docs-sm-hub__topic-text">{text}</span>
                  <span className="docs-sm-hub__topic-soon">Скоро</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="docs-sm-hub__footer">
        <div className="docs-sm-hub__contain docs-sm-hub__footer-inner">
          <div className="docs-sm-hub__footer-top">
            <div className="docs-sm-hub__footer-brand">
              <span className="docs-sm-hub__logo-mark">SM</span>
              <span className="docs-sm-hub__logo-text">SafeMobile</span>
            </div>
            <nav className="docs-sm-hub__footer-links" aria-label="Служебная навигация">
              <Link to="/">Платформа</Link>
              <Link to={DOCS_DASHBOARD_PATH}>Документация</Link>
            </nav>
          </div>
          <p className="docs-sm-hub__footer-note">
            Маршрут <code>{SAFE_MOBILE_PATH}</code> · палитра:{' '}
            <code>content/references/docs-brand/colors/SM_colors.png</code>
          </p>
        </div>
      </footer>
    </div>
  )
}
