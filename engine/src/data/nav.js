// Древовидная структура документации для левого меню
// path — путь для роута и загрузки файла (без .md), совпадает с content/<path>.md и URL /content/<path>.md

import {
  DOCUMENTATION_MC_CLOUD_NAV_SLUG,
  DOCUMENTATION_MC_MOBILE_NAV_SLUG,
} from '../constants/docsRoutes.js'

const MC_MOBILE_PAK_BASE = '0_docs/1_Moblie/rabota_s_pak/articles'

/** Разводящая «Работа с ПАК» — тот же уровень, что `…/1_obshee/articles/00_main` у MC Cloud. */
export const MC_MOBILE_PAK_MAIN_SLUG = `${MC_MOBILE_PAK_BASE}/00_main`

/** Подстатьи руководства по работе с ПАК (MC Mobile). */
export const mcMobilePakArticles = [
  { title: 'ПАК и его виды', path: `${MC_MOBILE_PAK_BASE}/01_pak_i_ego_vidy` },
  { title: 'Условия эксплуатации ПАК', path: `${MC_MOBILE_PAK_BASE}/02_usloviya_ekspluatacii_pak` },
  { title: 'Режимы использования ПАК', path: `${MC_MOBILE_PAK_BASE}/03_rezhimy_ispolzovaniya_pak` },
  { title: 'Настройка ПАК', path: `${MC_MOBILE_PAK_BASE}/04_nastroyka_pak` },
  { title: 'Вход на ПАК', path: `${MC_MOBILE_PAK_BASE}/05_vhod_na_pak` },
  { title: 'Разделы ПАК', path: `${MC_MOBILE_PAK_BASE}/06_razdely_pak` },
  { title: 'Осмотры на ПАК', path: `${MC_MOBILE_PAK_BASE}/07_osmotry_na_pak` },
  { title: 'Правила прохождения осмотра', path: `${MC_MOBILE_PAK_BASE}/08_pravila_prohozhdeniya_osmotra` },
  { title: 'Процесс прохождения осмотра', path: `${MC_MOBILE_PAK_BASE}/09_process_prohozhdeniya_osmotra` },
  { title: 'Результат осмотра', path: `${MC_MOBILE_PAK_BASE}/10_rezultat_osmotra` },
  { title: 'Серии осмотров', path: `${MC_MOBILE_PAK_BASE}/11_serii_osmotrov` },
  { title: 'Онлайн-осмотры', path: `${MC_MOBILE_PAK_BASE}/12_onlayn_osmotry` },
  { title: 'Частые вопросы', path: `${MC_MOBILE_PAK_BASE}/13_chastye_voprosy` },
]

/** Дети узла «MC Mobile» в сайдбаре: корень раздела «Работа с ПАК» и подстатьи (как у разделов MC Cloud). */
export const mcMobileNavChildren = [
  { title: 'Работа с ПАК', path: MC_MOBILE_PAK_MAIN_SLUG, children: mcMobilePakArticles },
]

const navTreeMcCloudChildren = [
  {
    title: 'Глоссарий',
    path: '0_docs/0_Cloud/0_glossariy/user_guide',
    children: [{ title: 'Термины и сокращения', path: '0_docs/0_Cloud/0_glossariy/terminy_i_sokrashcheniya' }],
  },
  {
    title: 'Общее',
    path: '0_docs/0_Cloud/1_obshee/articles/00_main',
    children: [
      { title: 'Авторизация в АРМ', path: '0_docs/0_Cloud/1_obshee/articles/01_avtorizaciya_v_arm' },
      {
        title: 'Осмотры',
        path: '0_docs/0_Cloud/1_obshee/articles/02_osmotry',
        children: [
          { title: 'Поиск осмотров', path: '0_docs/0_Cloud/1_obshee/articles/03_poisk_osmotrov' },
          { title: 'Карточка осмотра', path: '0_docs/0_Cloud/1_obshee/articles/08_kartochka_osmotra' },
          { title: 'Виды осмотров', path: '0_docs/0_Cloud/1_obshee/articles/04_vidy_osmotrov' },
          { title: 'Серия осмотров', path: '0_docs/0_Cloud/1_obshee/articles/05_seriya_osmotrov' },
          { title: 'История прохождения осмотров', path: '0_docs/0_Cloud/1_obshee/articles/07_istoriya_prohozhdeniya_osmotrov' },
          { title: 'Возможные результаты осмотров', path: '0_docs/0_Cloud/1_obshee/articles/06_vozmozhnye_rezultaty_osmotrov' },
        ],
      },
      {
        title: 'Организации',
        path: '0_docs/0_Cloud/1_obshee/articles/09_organizacii',
        children: [
          { title: 'Карточка организации', path: '0_docs/0_Cloud/1_obshee/articles/10_kartochka_organizacii' },
          { title: 'Настройки организации', path: '0_docs/0_Cloud/1_obshee/articles/11_nastroyki_organizacii' },
        ],
      },
      {
        title: 'Пользователи',
        path: '0_docs/0_Cloud/1_obshee/articles/12_polzovateli',
        children: [
          { title: 'Карточка пользователя', path: '0_docs/0_Cloud/1_obshee/articles/14_kartochka_polzovatelya' },
          { title: 'Создание пользователя', path: '0_docs/0_Cloud/1_obshee/articles/15_sozdanie_polzovatelya' },
          { title: 'Профиль пользователя', path: '0_docs/0_Cloud/1_obshee/articles/13_profil_polzovatelya' },
        ],
      },
      { title: 'Документы', path: '0_docs/0_Cloud/1_obshee/articles/16_dokumenty' },
      {
        title: 'Отчёты',
        path: '0_docs/0_Cloud/1_obshee/articles/17_otchety',
        children: [{ title: 'Действия с отчётами', path: '0_docs/0_Cloud/1_obshee/articles/18_deystviya_s_otchetami' }],
      },
      { title: 'ПАК', path: '0_docs/0_Cloud/1_obshee/articles/19_pak' },
      {
        title: 'Уведомления',
        path: '0_docs/0_Cloud/1_obshee/articles/20_uvedomleniya',
        children: [
          { title: 'Создание подписки', path: '0_docs/0_Cloud/1_obshee/articles/21_uvedomleniya_sozdanie_podpiski' },
          { title: 'Действия с подпиской', path: '0_docs/0_Cloud/1_obshee/articles/22_uvedomleniya_deystviya_s_podpiskoy' },
          { title: 'Шаблоны', path: '0_docs/0_Cloud/1_obshee/articles/23_uvedomleniya_shablony' },
          { title: 'Уведомления в Telegram', path: '0_docs/0_Cloud/1_obshee/articles/24_uvedomleniya_telegram' },
        ],
      },
      { title: 'Частые вопросы', path: '0_docs/0_Cloud/1_obshee/articles/25_chastye_voprosy' },
    ],
  },
  {
    title: 'Администрирование',
    path: '0_docs/0_Cloud/2_admin/articles/00_main',
    children: [
      {
        title: 'Пользователи',
        path: '0_docs/0_Cloud/2_admin/articles/01_polzovateli_00',
        children: [
          {
            title: 'Группы разрешений пользователей',
            path: '0_docs/0_Cloud/2_admin/articles/01_polzovateli_01_gruppy_razresheniy_polzovateley',
          },
        ],
      },
      {
        title: 'Организации',
        path: '0_docs/0_Cloud/2_admin/articles/02_organizacii_00',
        children: [
          {
            title: 'Действия с организацией',
            path: '0_docs/0_Cloud/2_admin/articles/02_organizacii_01_deystviya_s_organizaciej',
          },
          {
            title: 'Настройки организации',
            path: '0_docs/0_Cloud/2_admin/articles/02_organizacii_02_nastroyki_organizacii',
          },
        ],
      },
      { title: 'Осмотры', path: '0_docs/0_Cloud/2_admin/articles/07_osmotry' },
      { title: 'ПАК', path: '0_docs/0_Cloud/2_admin/articles/08_pak' },
      { title: 'Админпанель', path: '0_docs/0_Cloud/2_admin/articles/09_adminpanel' },
      { title: 'Частые вопросы', path: '0_docs/0_Cloud/2_admin/articles/10_FAQ' },
    ],
  },
  {
    title: 'Медкабинет',
    path: '0_docs/0_Cloud/3_medkabinet/articles/00_main',
    children: [
      { title: 'Подготовка к работе и\u00A0авторизация', path: '0_docs/0_Cloud/3_medkabinet/articles/01_podgotovka_i_avtorizaciya' },
      {
        title: 'Личный кабинет медицинского работника',
        path: '0_docs/0_Cloud/3_medkabinet/articles/02_lichnyy_kabinet_medrabotnika',
        children: [
          { title: 'Работа с осмотром', path: '0_docs/0_Cloud/3_medkabinet/articles/03_rabota_v_medkabinete' },
          { title: 'Вынесение заключения по\u00A0осмотру', path: '0_docs/0_Cloud/3_medkabinet/articles/04_vynesenie_zaklyucheniya_po_osmotru' },
          { title: 'Регламент отстранения работников', path: '0_docs/0_Cloud/3_medkabinet/articles/05_reglament_otstraneniya' },
        ],
      },
      { title: 'Разблокировка пользователя', path: '0_docs/0_Cloud/3_medkabinet/articles/06_polzovateli' },
      { title: 'Документы', path: '0_docs/0_Cloud/3_medkabinet/articles/07_dokumenty' },
      { title: 'Подпись', path: '0_docs/0_Cloud/3_medkabinet/articles/08_podpis' },
      { title: 'Частые вопросы', path: '0_docs/0_Cloud/3_medkabinet/articles/09_chastye_voprosy' },
      { title: 'Нормативная база', path: '0_docs/0_Cloud/3_medkabinet/articles/10_normativnaya_baza' },
    ],
  },
  {
    title: 'Медадминистратор',
    path: '0_docs/0_Cloud/4_medadmin/articles/00_main',
    children: [
      { title: 'Настройки медорганизации', path: '0_docs/0_Cloud/4_medadmin/articles/01_nastroyki_medorganizacii' },
      { title: 'Уведомления о\u00A0неподписанных документах', path: '0_docs/0_Cloud/4_medadmin/articles/02_uvedomleniya_o_nepodpisannyh_dokumentah' },
      { title: 'Переформирование документа', path: '0_docs/0_Cloud/4_medadmin/articles/03_pereformirovanie_dokumenta' },
      { title: 'Статистика смен медработника', path: '0_docs/0_Cloud/4_medadmin/articles/04_statistika_smen_medrabotnika' },
      { title: 'Управление сменой медработника', path: '0_docs/0_Cloud/4_medadmin/articles/05_upravlenie_smenoy_medrabotnika' },
    ],
  },
]

export const navTree = [
  {
    title: 'MC Cloud',
    path: DOCUMENTATION_MC_CLOUD_NAV_SLUG,
    children: navTreeMcCloudChildren,
  },
  {
    title: 'MC Mobile',
    path: DOCUMENTATION_MC_MOBILE_NAV_SLUG,
    children: mcMobileNavChildren,
  },
]

/** Пути узлов с детьми (кроме синтетического хаба MC Cloud) — вспомогательный набор */
function collectNavPathsWithChildren(nodes, out) {
  for (const n of nodes) {
    if (n.children?.length) {
      if (n.path !== DOCUMENTATION_MC_CLOUD_NAV_SLUG && n.path !== DOCUMENTATION_MC_MOBILE_NAV_SLUG) {
        out.add(n.path)
      }
      collectNavPathsWithChildren(n.children, out)
    }
  }
}

const _docsTopSectionLandingPaths = new Set()
collectNavPathsWithChildren(navTree, _docsTopSectionLandingPaths)
export const docsTopSectionLandingPaths = _docsTopSectionLandingPaths

/** Узел дерева по path (любая глубина). */
export function findNavNodeByPath(path) {
  function walk(nodes) {
    for (const n of nodes) {
      if (n.path === path) return n
      if (n.children?.length) {
        const hit = walk(n.children)
        if (hit) return hit
      }
    }
    return null
  }
  return walk(navTree)
}

/**
 * Страницы, где Article показывает только список детей из nav (`SectionArticleNavList`),
 * без основного тела из `.md`. Совпадает с смыслом «корень раздела» в поиске (`docSearch`).
 * Не считать сюда родительские статьи с подстатьями (напр. `…/02_osmotry`, `…/01_polzovateli_00`).
 */
function isNavOnlySectionLandingSlug(slug) {
  if (!slug) return false
  if (/\/user_guide$/.test(slug)) return true
  return slug.endsWith('/00_main')
}

/** Разводящая раздела: узел с детьми и slug из {@link isNavOnlySectionLandingSlug}. */
export function findLandingSectionForSlug(slug) {
  const node = findNavNodeByPath(slug)
  if (!node?.children?.length) return null
  if (!isNavOnlySectionLandingSlug(slug)) return null
  return node
}

// Плоский список всех статей для «Предыдущая / Следующая»
export const flatArticles = [
  { title: 'Глоссарий', path: '0_docs/0_Cloud/0_glossariy/user_guide' },
  { title: 'Термины и сокращения', path: '0_docs/0_Cloud/0_glossariy/terminy_i_sokrashcheniya' },
  { title: 'Общее', path: '0_docs/0_Cloud/1_obshee/articles/00_main' },
  { title: 'Авторизация в АРМ', path: '0_docs/0_Cloud/1_obshee/articles/01_avtorizaciya_v_arm' },
  { title: 'Осмотры', path: '0_docs/0_Cloud/1_obshee/articles/02_osmotry' },
  { title: 'Поиск осмотров', path: '0_docs/0_Cloud/1_obshee/articles/03_poisk_osmotrov' },
  { title: 'Карточка осмотра', path: '0_docs/0_Cloud/1_obshee/articles/08_kartochka_osmotra' },
  { title: 'Виды осмотров', path: '0_docs/0_Cloud/1_obshee/articles/04_vidy_osmotrov' },
  { title: 'Серия осмотров', path: '0_docs/0_Cloud/1_obshee/articles/05_seriya_osmotrov' },
  { title: 'История прохождения осмотров', path: '0_docs/0_Cloud/1_obshee/articles/07_istoriya_prohozhdeniya_osmotrov' },
  { title: 'Возможные результаты осмотров', path: '0_docs/0_Cloud/1_obshee/articles/06_vozmozhnye_rezultaty_osmotrov' },
  { title: 'Организации', path: '0_docs/0_Cloud/1_obshee/articles/09_organizacii' },
  { title: 'Карточка организации', path: '0_docs/0_Cloud/1_obshee/articles/10_kartochka_organizacii' },
  { title: 'Настройки организации', path: '0_docs/0_Cloud/1_obshee/articles/11_nastroyki_organizacii' },
  { title: 'Пользователи', path: '0_docs/0_Cloud/1_obshee/articles/12_polzovateli' },
  { title: 'Карточка пользователя', path: '0_docs/0_Cloud/1_obshee/articles/14_kartochka_polzovatelya' },
  { title: 'Создание пользователя', path: '0_docs/0_Cloud/1_obshee/articles/15_sozdanie_polzovatelya' },
  { title: 'Профиль пользователя', path: '0_docs/0_Cloud/1_obshee/articles/13_profil_polzovatelya' },
  { title: 'Документы', path: '0_docs/0_Cloud/1_obshee/articles/16_dokumenty' },
  { title: 'Отчёты', path: '0_docs/0_Cloud/1_obshee/articles/17_otchety' },
  { title: 'Действия с отчётами', path: '0_docs/0_Cloud/1_obshee/articles/18_deystviya_s_otchetami' },
  { title: 'ПАК', path: '0_docs/0_Cloud/1_obshee/articles/19_pak' },
  { title: 'Уведомления', path: '0_docs/0_Cloud/1_obshee/articles/20_uvedomleniya' },
  { title: 'Создание подписки', path: '0_docs/0_Cloud/1_obshee/articles/21_uvedomleniya_sozdanie_podpiski' },
  { title: 'Действия с подпиской', path: '0_docs/0_Cloud/1_obshee/articles/22_uvedomleniya_deystviya_s_podpiskoy' },
  { title: 'Шаблоны', path: '0_docs/0_Cloud/1_obshee/articles/23_uvedomleniya_shablony' },
  { title: 'Уведомления в Telegram', path: '0_docs/0_Cloud/1_obshee/articles/24_uvedomleniya_telegram' },
  { title: 'Частые вопросы', path: '0_docs/0_Cloud/1_obshee/articles/25_chastye_voprosy' },
  { title: 'Администрирование', path: '0_docs/0_Cloud/2_admin/articles/00_main' },
  { title: 'Пользователи', path: '0_docs/0_Cloud/2_admin/articles/01_polzovateli_00' },
  {
    title: 'Группы разрешений пользователей',
    path: '0_docs/0_Cloud/2_admin/articles/01_polzovateli_01_gruppy_razresheniy_polzovateley',
  },
  { title: 'Организации', path: '0_docs/0_Cloud/2_admin/articles/02_organizacii_00' },
  {
    title: 'Действия с организацией',
    path: '0_docs/0_Cloud/2_admin/articles/02_organizacii_01_deystviya_s_organizaciej',
  },
  {
    title: 'Настройки организации',
    path: '0_docs/0_Cloud/2_admin/articles/02_organizacii_02_nastroyki_organizacii',
  },
  { title: 'Осмотры', path: '0_docs/0_Cloud/2_admin/articles/07_osmotry' },
  { title: 'ПАК', path: '0_docs/0_Cloud/2_admin/articles/08_pak' },
  { title: 'Админпанель', path: '0_docs/0_Cloud/2_admin/articles/09_adminpanel' },
  { title: 'Частые вопросы', path: '0_docs/0_Cloud/2_admin/articles/10_FAQ' },
  { title: 'Медкабинет', path: '0_docs/0_Cloud/3_medkabinet/articles/00_main' },
  { title: 'Подготовка к работе и\u00A0авторизация', path: '0_docs/0_Cloud/3_medkabinet/articles/01_podgotovka_i_avtorizaciya' },
  { title: 'Личный кабинет медицинского работника', path: '0_docs/0_Cloud/3_medkabinet/articles/02_lichnyy_kabinet_medrabotnika' },
  { title: 'Работа с осмотром', path: '0_docs/0_Cloud/3_medkabinet/articles/03_rabota_v_medkabinete' },
  { title: 'Вынесение заключения по осмотру', path: '0_docs/0_Cloud/3_medkabinet/articles/04_vynesenie_zaklyucheniya_po_osmotru' },
  { title: 'Регламент отстранения работников', path: '0_docs/0_Cloud/3_medkabinet/articles/05_reglament_otstraneniya' },
  { title: 'Разблокировка пользователя', path: '0_docs/0_Cloud/3_medkabinet/articles/06_polzovateli' },
  { title: 'Документы', path: '0_docs/0_Cloud/3_medkabinet/articles/07_dokumenty' },
  { title: 'Подпись', path: '0_docs/0_Cloud/3_medkabinet/articles/08_podpis' },
  { title: 'Частые вопросы', path: '0_docs/0_Cloud/3_medkabinet/articles/09_chastye_voprosy' },
  { title: 'Нормативная база', path: '0_docs/0_Cloud/3_medkabinet/articles/10_normativnaya_baza' },
  { title: 'Медадминистратор', path: '0_docs/0_Cloud/4_medadmin/articles/00_main' },
  { title: 'Настройки медорганизации', path: '0_docs/0_Cloud/4_medadmin/articles/01_nastroyki_medorganizacii' },
  { title: 'Уведомления о\u00A0неподписанных документах', path: '0_docs/0_Cloud/4_medadmin/articles/02_uvedomleniya_o_nepodpisannyh_dokumentah' },
  { title: 'Переформирование документа', path: '0_docs/0_Cloud/4_medadmin/articles/03_pereformirovanie_dokumenta' },
  { title: 'Статистика смен медработника', path: '0_docs/0_Cloud/4_medadmin/articles/04_statistika_smen_medrabotnika' },
  { title: 'Управление сменой медработника', path: '0_docs/0_Cloud/4_medadmin/articles/05_upravlenie_smenoy_medrabotnika' },
  { title: 'MC Mobile', path: DOCUMENTATION_MC_MOBILE_NAV_SLUG },
  { title: 'Работа с ПАК', path: MC_MOBILE_PAK_MAIN_SLUG },
  ...mcMobilePakArticles,
]

/**
 * Пути узлов с детьми, которые нужно раскрыть, чтобы в дереве был виден slug.
 */
export function getExpandedNavKeys(tree, slug) {
  const keys = new Set()
  function walk(nodes) {
    for (const node of nodes) {
      if (node.path === slug) {
        /* Сама статья-родитель (например «Осмотры»): без ключа ветка остаётся свёрнутой, хотя у узла есть подстатьи */
        if (node.children?.length) keys.add(node.path)
        return true
      }
      if (node.children?.length) {
        if (walk(node.children)) {
          keys.add(node.path)
          return true
        }
      }
    }
    return false
  }
  for (const top of tree) {
    if (top.path === slug) {
      if (top.children?.length) keys.add(top.path)
      return keys
    }
    if (top.children?.length && walk(top.children)) {
      keys.add(top.path)
    }
  }
  return keys
}

/** Текущий slug относится к этому узлу или любому из потомков */
export function navSubtreeContains(item, slug) {
  if (item.path === slug) return true
  if (!item.children?.length) return false
  return item.children.some((c) => navSubtreeContains(c, slug))
}

/** Статья принадлежит дереву раздела (корень — путь корневого узла в navTree). */
export function articleUnderSectionRoot(articlePath, sectionRootPath) {
  if (!articlePath || !sectionRootPath) return false
  const root = findNavNodeByPath(sectionRootPath)
  if (!root) return false
  return navSubtreeContains(root, articlePath)
}

/** Пути статей раздела в порядке «Предыдущая / Следующая» (для PDF-сборки). */
export function orderedPathsInSection(sectionRootPath) {
  if (!sectionRootPath) return []
  return flatArticles.filter((a) => articleUnderSectionRoot(a.path, sectionRootPath)).map((a) => a.path)
}

/**
 * Порядок как у {@link orderedPathsInSection}, но без разводящей `…/00_main.md`
 * (список подстатей на лендинге раздела в PDF не нужен).
 */
export function orderedPathsForSectionPdfBundle(sectionRootPath) {
  return orderedPathsInSection(sectionRootPath).filter((p) => !p.endsWith('/00_main'))
}
