import { Link } from 'react-router-dom'
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Layers,
  MonitorSmartphone,
  Shield,
  Smartphone,
} from 'lucide-react'
import { DOCS_DASHBOARD_PATH, SAFE_MOBILE_PATH } from '../../constants/docsRoutes.js'

/**
 * Черновая разводящая под продукт Safe Mobile: вёрстка-«рыба» в фирменных цветах
 * (референс: `content/references/docs-brand/colors/SM_colors.png`).
 * Контент и ссылки на реальную документацию продукта подключат отдельно.
 */
export default function SafeMobilePlaceholderPage() {
  return (
    <div className="docs-sm-hub">
      <section className="docs-sm-hub__hero" aria-labelledby="docs-sm-hub-hero-title">
        <div className="docs-sm-hub__hero-inner">
          <div className="docs-sm-hub__hero-copy">
            <p className="docs-sm-hub__eyebrow">UEM SafeMobile · черновик страницы</p>
            <h1 id="docs-sm-hub-hero-title" className="docs-sm-hub__hero-title">
              Безопасно. Надёжно.
              <span className="docs-sm-hub__hero-title-sub"> Сделано в России</span>
            </h1>
            <p className="docs-sm-hub__lead">
              Здесь будет разводящая документации продукта. Сейчас показан макет блоков и палитра бренда — как на
              публичном сайте и в библиотеке цвета SafeMobile.
            </p>
            <div className="docs-sm-hub__hero-actions">
              <a className="docs-sm-hub__btn docs-sm-hub__btn--cta" href="https://safe-mobile.ru/" rel="noreferrer">
                Узнать больше на safe-mobile.ru
              </a>
              <Link className="docs-sm-hub__btn docs-sm-hub__btn--ghost" to={DOCS_DASHBOARD_PATH}>
                Документация на этой платформе
              </Link>
            </div>
          </div>
          <div className="docs-sm-hub__hero-art" aria-hidden>
            <div className="docs-sm-hub__hero-phone">
              <Smartphone strokeWidth={1.25} size={56} />
              <span className="docs-sm-hub__hero-phone-badge">SM</span>
            </div>
          </div>
        </div>
      </section>

      <section className="docs-sm-hub__section docs-sm-hub__section--white" aria-labelledby="docs-sm-hub-features">
        <div className="docs-sm-hub__contain">
          <h2 id="docs-sm-hub-features" className="docs-sm-hub__h2">
            Возможности платформы
          </h2>
          <p className="docs-sm-hub__muted">Рыбный текст: ключевые направления UEM — для проверки сетки и иконок.</p>
          <ul className="docs-sm-hub__feature-grid">
            {[
              { Icon: MonitorSmartphone, t: 'Унифицированное управление устройствами' },
              { Icon: Layers, t: 'Централизованное управление приложениями' },
              { Icon: Shield, t: 'Защита корпоративных данных' },
              { Icon: Smartphone, t: 'Инвентаризация и учёт мобильных устройств' },
              { Icon: BarChart3, t: 'Мониторинг и отчёты' },
              { Icon: BookOpen, t: 'Политики безопасности и соответствие требованиям' },
            ].map(({ Icon, t }) => (
              <li key={t} className="docs-sm-hub__feature-cell">
                <Icon className="docs-sm-hub__feature-icon" aria-hidden strokeWidth={1.5} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="docs-sm-hub__section docs-sm-hub__section--tint" aria-labelledby="docs-sm-hub-cards">
        <div className="docs-sm-hub__contain">
          <h2 id="docs-sm-hub-cards" className="docs-sm-hub__h2">
            Управление из одной консоли
          </h2>
          <div className="docs-sm-hub__card-row">
            {[
              'Подготовка устройств к выдаче',
              'Корпоративные приложения',
              'Политики и ограничения',
              'Сценарии киоска и BYOD',
            ].map((title) => (
              <article key={title} className="docs-sm-hub__card">
                <h3 className="docs-sm-hub__card-title">{title}</h3>
                <p className="docs-sm-hub__card-text">Краткое описание раздела появится после подключения контента.</p>
                <span className="docs-sm-hub__card-more">Подробнее</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="docs-sm-hub__band" aria-labelledby="docs-sm-hub-band">
        <div className="docs-sm-hub__contain docs-sm-hub__band-inner">
          <div>
            <h2 id="docs-sm-hub-band" className="docs-sm-hub__band-title">
              Ключевые выгоды внедрения
            </h2>
            <p className="docs-sm-hub__band-text">
              Блок на сплошном бирюзовом фоне — как на лендинге SafeMobile. Здесь можно разместить тезисы об экономии
              времени ИТ-службы и единых политиках.
            </p>
          </div>
          <a className="docs-sm-hub__btn docs-sm-hub__btn--cta" href="https://safe-mobile.ru/" rel="noreferrer">
            Заказать демонстрацию
          </a>
        </div>
      </section>

      <section className="docs-sm-hub__section docs-sm-hub__section--white" aria-labelledby="docs-sm-hub-cases">
        <div className="docs-sm-hub__contain">
          <h2 id="docs-sm-hub-cases" className="docs-sm-hub__h2">
            Примеры разделов (кейсы)
          </h2>
          <div className="docs-sm-hub__cases">
            {[
              'Организация защищённого удалённого доступа',
              'Полевые бригады и мобильные сценарии',
              'Здравоохранение и соответствие регламентам',
              'Ритейл и операционная эффективность',
            ].map((title) => (
              <article key={title} className="docs-sm-hub__case-card">
                <div className="docs-sm-hub__case-thumb" aria-hidden />
                <h3 className="docs-sm-hub__case-title">{title}</h3>
                <button type="button" className="docs-sm-hub__btn docs-sm-hub__btn--teal">
                  Подробнее
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="docs-sm-hub__coop" aria-labelledby="docs-sm-hub-coop">
        <div className="docs-sm-hub__contain docs-sm-hub__coop-inner">
          <div>
            <h2 id="docs-sm-hub-coop" className="docs-sm-hub__h2 docs-sm-hub__h2--tight">
              Сотрудничество
            </h2>
            <p className="docs-sm-hub__muted">
              Полоса со светлым фоном и двумя кнопками — вторичная бирюзовая и коралловый акцент, как на сайте.
            </p>
            <div className="docs-sm-hub__coop-actions">
              <button type="button" className="docs-sm-hub__btn docs-sm-hub__btn--teal">
                Стать партнёром
              </button>
              <a className="docs-sm-hub__btn docs-sm-hub__btn--cta" href="https://safe-mobile.ru/" rel="noreferrer">
                Заказать демонстрацию
              </a>
            </div>
          </div>
          <div className="docs-sm-hub__coop-art" aria-hidden>
            <Layers strokeWidth={1.25} size={48} />
          </div>
        </div>
      </section>

      <section className="docs-sm-hub__section docs-sm-hub__section--white docs-sm-hub__demo" aria-labelledby="docs-sm-hub-demo">
        <div className="docs-sm-hub__contain docs-sm-hub__demo-inner">
          <div>
            <h2 id="docs-sm-hub-demo" className="docs-sm-hub__h2 docs-sm-hub__h2--tight">
              Демонстрация
            </h2>
            <ul className="docs-sm-hub__checklist">
              <li>
                <CheckCircle2 aria-hidden size={18} className="docs-sm-hub__check-ico" />
                Политики безопасности
              </li>
              <li>
                <CheckCircle2 aria-hidden size={18} className="docs-sm-hub__check-ico" />
                Управление приложениями
              </li>
              <li>
                <CheckCircle2 aria-hidden size={18} className="docs-sm-hub__check-ico" />
                Контейнеризация и BYOD
              </li>
            </ul>
          </div>
          <a className="docs-sm-hub__btn docs-sm-hub__btn--cta" href="https://safe-mobile.ru/" rel="noreferrer">
            Заказать демонстрацию
          </a>
        </div>
      </section>

      <footer className="docs-sm-hub__footer">
        <div className="docs-sm-hub__contain docs-sm-hub__footer-inner">
          <div className="docs-sm-hub__footer-brand">
            <span className="docs-sm-hub__logo-mark">SM</span>
            <span className="docs-sm-hub__logo-text">SAFEMOBILE</span>
          </div>
          <p className="docs-sm-hub__footer-note">
            Страница-рыба для маршрута <code>{SAFE_MOBILE_PATH}</code>. Палитра: см.{' '}
            <code>content/references/docs-brand/colors/SM_colors.png</code>.
          </p>
          <div className="docs-sm-hub__footer-links">
            <Link to="/">Главная платформы</Link>
            <Link to={DOCS_DASHBOARD_PATH}>Документация</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
