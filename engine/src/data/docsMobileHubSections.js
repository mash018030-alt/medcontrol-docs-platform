/**
 * Карточки хаба `/documentation/mobile` (по смыслу — как сетка разделов на `/documentation/cloud`).
 * Пути должны совпадать с {@link mcMobilePakArticles} / разводящей `00_main`.
 */
export const docsMobileHubSections = [
  {
    title: 'MC Mobile: обзор',
    description:
      'Введение в раздел: мобильное приложение MedControl и программно-аппаратный комплекс (ПАК), список тем и быстрые переходы.',
    sectionPath: '0_docs/1_Moblie/articles/00_main',
    icon: 'book-open',
  },
  {
    title: 'ПАК: виды и эксплуатация',
    description:
      'Виды комплекса, требования к помещению и внешней среде, общий, персональный и автономный режимы работы.',
    sectionPath: '0_docs/1_Moblie/articles/rabota_s_pak/01_pak_i_ego_vidy',
    icon: 'info',
  },
  {
    title: 'Настройка, вход и разделы',
    description: 'Первичная настройка ПАК, авторизация и обзор экранов приложения: главный экран, осмотры, история, блокировки.',
    sectionPath: '0_docs/1_Moblie/articles/rabota_s_pak/04_nastroyka_pak',
    icon: 'settings',
  },
  {
    title: 'Осмотры на ПАК',
    description: 'Типы осмотров, правила и пошаговый процесс прохождения измерений и видеофиксации.',
    sectionPath: '0_docs/1_Moblie/articles/rabota_s_pak/07_osmotry_na_pak',
    icon: 'stethoscope',
  },
  {
    title: 'Результат, серии и поддержка',
    description:
      'Заключения и талоны, серии повторных осмотров, онлайн-осмотры и ответы на частые вопросы по ПАК и осмотрам.',
    sectionPath: '0_docs/1_Moblie/articles/rabota_s_pak/10_rezultat_osmotra',
    icon: 'megaphone',
  },
]
