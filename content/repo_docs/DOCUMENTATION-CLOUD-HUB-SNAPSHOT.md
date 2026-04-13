# Снимок и описание хаба MC Cloud (`/documentation/cloud`)

Служебная заметка в **`content/repo_docs/`** (рядом с [REPO_STRUCTURE.md](REPO_STRUCTURE.md)). Код в **`engine/`**; **PNG** в [`snapshots/documentation-cloud-hub_2026-04-09.png`](snapshots/documentation-cloud-hub_2026-04-09.png) — **карточный дашборд до смены вёрстки** (2026-04-09).

**Обновление (после 2026-04-09):** вместо сетки карточек и поля поиска на странице — **левое дерево** как у статей: под заголовком «Документация» узел **«MC Cloud»** с дочерними разделами (Глоссарий, Общее, …). Справа — краткая вводная (`DocsCloudHubPage.jsx`). Глобальный поиск — в шапке.

**URL (dev):** `http://localhost:5174/documentation/cloud`  
**Константы:** `DOCUMENTATION_MC_CLOUD_HUB_PATH`, `DOCUMENTATION_MC_CLOUD_NAV_SLUG` в `engine/src/constants/docsRoutes.js`.

Регламенты **про код движка** — в **`engine/engine-docs/`**, индекс **[`../../engine/engine-docs/README.md`](../../engine/engine-docs/README.md)**.

---

## 1. Текущая страница (после перехода на дерево)

| Элемент | Описание | Файлы |
|--------|----------|--------|
| Лейаут | Как у статей: сайдбар + `main.docs-content` | `Layout.jsx`, `isDocsTreelessHubPath` **не** скрывает `/documentation/cloud` |
| Сайдбар | `navTree`: корень **MC Cloud** (`path` = `documentation/cloud`), дети — бывшие верхние разделы облака | `engine/src/data/nav.js`, `Sidebar.jsx` |
| Контент справа | Заголовок «MC Cloud», текст-подсказка, список разделов | `DocsCloudHubPage.jsx` |
| «Назад» в сайдбаре | На `/documentation`; из статей облака — к корню **раздела** (Глоссарий, Общее, …), не к хабу платформы | `docsBackNavigation.js` (`findTopSectionNodeForSlug`) |
| Разводящие разделов | `Article` ищет узел с детьми **рекурсивно** | `findLandingSectionForSlug` в `nav.js` |

**Маршрут:** `App.jsx` — `documentation/cloud` → `DocsCloudHubPage`.

---

## 2. Архив: карточный дашборд (до изменения)

На снимке PNG — поиск, сетка из **`docsDashboardSections.js`** и **`SectionCard`**. Данные карточек (заголовки, `sectionPath`, PDF) см. в **git-истории** этого файла на дату 2026-04-09 или в коммите до правки.

---

## 3. Стили

Классы **`.docs-dashboard-cloud-hub__back`** / **`__back-link`** — по-прежнему для ссылки под заголовком в теле хаба. Общие стили дашборда на этой странице **не** используются.

---

## 4. Как вернуть карточный дашборд (примерный список)

Откат в git по файлам: `DocsCloudHubPage.jsx`, `nav.js`, `docsRoutes.js`, `Sidebar.jsx`, `Article.jsx`, `docsBackNavigation.js`, `Layout.jsx` (если трогали), снимок **`DOCUMENTATION-CLOUD-HUB-SNAPSHOT`** и PNG при необходимости переснять.

---

## 5. Повторить скриншот локально

Из **корня** репозитория, при запущенном **`npm run dev`** в **`engine/`**:

```bash
npx -y playwright@1.49.1 screenshot "http://localhost:5174/documentation/cloud" "content/repo_docs/snapshots/documentation-cloud-hub_YYYY-MM-DD.png" --viewport-size=1400,900 --wait-for-timeout=3000
```
