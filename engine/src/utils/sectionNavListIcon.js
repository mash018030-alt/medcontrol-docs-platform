import {
  Folder,
  FileText,
  Stethoscope,
  Building2,
  Users,
  BarChart3,
  Monitor,
  Bell,
  HelpCircle,
  Shield,
  KeyRound,
  PenLine,
  BookOpen,
  ClipboardList,
  UserCircle,
  Wrench,
  LayoutDashboard,
  Activity,
  Thermometer,
  SlidersHorizontal,
  Settings,
  LayoutGrid,
  ListChecks,
  ListOrdered,
  FileCheck,
  RefreshCw,
  Video,
} from 'lucide-react'

/** @param {string} path */
function lo(path) {
  return String(path || '').toLowerCase()
}

/**
 * Иконка пункта разводящего списка: ветка — папка; лист — по смыслу пути.
 * @param {string} path
 * @param {boolean} hasChildren
 */
export function resolveSectionNavListIcon(path, hasChildren) {
  if (hasChildren) return Folder
  const s = lo(path)
  /* MC Mobile — руководство по ПАК: уникальные иконки по slug (до общих правил `_pak` / `osmotr`). */
  if (/\/rabota_s_pak\/articles\//.test(s)) {
    if (s.endsWith('articles/00_main')) return BookOpen
    if (s.includes('01_pak_i_ego_vidy')) return Monitor
    if (s.includes('02_usloviya_ekspluatacii_pak')) return Thermometer
    if (s.includes('03_rezhimy_ispolzovaniya_pak')) return SlidersHorizontal
    if (s.includes('04_nastroyka_pak')) return Settings
    if (s.includes('05_vhod_na_pak')) return KeyRound
    if (s.includes('06_razdely_pak')) return LayoutGrid
    if (s.includes('07_osmotry_na_pak')) return Stethoscope
    if (s.includes('08_pravila_prohozhdeniya_osmotra')) return ListChecks
    if (s.includes('09_process_prohozhdeniya_osmotra')) return ListOrdered
    if (s.includes('10_rezultat_osmotra')) return FileCheck
    if (s.includes('11_serii_osmotrov')) return RefreshCw
    if (s.includes('12_onlayn_osmotry')) return Video
    if (s.includes('13_chastye_voprosy')) return HelpCircle
  }
  /* Корни верхних разделов MC Cloud на разводящей / хабе — не оставлять все на FileText */
  if (/1_obshee\/articles\/00_main$/.test(s)) return LayoutDashboard
  if (/2_admin\/articles\/00_main$/.test(s)) return Shield
  if (/4_medadmin\/articles\/00_main$/.test(s)) return Activity
  if (/avtorizac|podgotovka.*avtoriz|podgotovka[_-]i[_-]avtoriz/.test(s)) return KeyRound
  if (/termin|glossariy|sokrashch/.test(s)) return BookOpen
  if (/normativ/.test(s)) return BookOpen
  if (
    /osmotr|zaklyuchen|medkabinet|rabota[_-]v[_-]med|reglament[_-]otstran|poisk[_-]osmotr|kartochka[_-]osmotr|vidy[_-]osmotr|seriya[_-]osmotr|istoriya[_-]prohozhdeniya|vozmozhnye[_-]rezultaty|07_osmotry/.test(
      s,
    )
  ) {
    return Stethoscope
  }
  if (/organizac|medorganizac|deystviya[_-]s[_-]organizac|nastroyki[_-]organizac|02_organizacii/.test(s))
    return Building2
  if (
    /polzovatel|razblokirov|gruppy[_-]razreshen|smen[_-]medrabotnik|upravlenie[_-]smenoy|statistika[_-]smen|01_polzovateli/.test(
      s,
    )
  ) {
    return Users
  }
  if (s.includes('nepodpis') || /pereformirovan|\/dokumenty?$|dokumenty[_-]/.test(s)) return FileText
  if (/\/podpis$|\/podpis\//.test(s) || s.endsWith('/podpis')) return PenLine
  if (/otchet|deystviya[_-]s[_-]otchet/.test(s)) return BarChart3
  if (/\/pak$|_pak|08_pak/.test(s)) return Monitor
  if (/uvedomlen|podpisk|shablon|telegram/.test(s)) return Bell
  if (/chasty|faq|vopros|10_faq/.test(s)) return HelpCircle
  if (/adminpanel|09_adminpanel|gruppy[_-]razresheniy[_-]polzovateley/.test(s)) return Shield
  if (/lichnyy[_-]kabinet/.test(s)) return UserCircle
  if (/reglament/.test(s)) return ClipboardList
  if (/nastroyki[_-]medorganizacii/.test(s)) return Wrench
  return FileText
}
