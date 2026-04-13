/**
 * Одноразовое/повторяемое переименование иллюстраций MC Mobile «Работа с ПАК»
 * из imageNN.png в осмысленные имена (как в 0_docs/0_Cloud/1_obshee/images/…).
 *
 * Запуск из корня репозитория: node engine/scripts/rename-mc-mobile-pak-images.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const imagesRoot = path.join(root, 'content/0_docs/1_Moblie/rabota_s_pak/images')
const articlesDir = path.join(root, 'content/0_docs/1_Moblie/rabota_s_pak/articles')
const urlPrefix = '/content/0_docs/1_Moblie/rabota_s_pak/images/'

/** @type {{ stem: string, from: string, to: string }[]} */
const RENAMES = [
  { stem: '01_pak_i_ego_vidy', from: 'image28.png', to: '01_nastolnyy_pak_obzor.png' },
  { stem: '01_pak_i_ego_vidy', from: 'image58.png', to: '02_pasport_markirovka_oborudovaniya.png' },
  { stem: '02_usloviya_ekspluatacii_pak', from: 'image2.png', to: '01_osveshchenie_pomeshcheniya_trebovaniya.png' },
  { stem: '03_rezhimy_ispolzovaniya_pak', from: 'image50.png', to: '01_regimy_obshiy_personalnyy_ekran.png' },
  { stem: '03_rezhimy_ispolzovaniya_pak', from: 'image76.png', to: '02_avtonomnyy_osmotr_predlozhenie.png' },
  { stem: '03_rezhimy_ispolzovaniya_pak', from: 'image45.png', to: '03_avtonomnyy_fio_dr.png' },
  { stem: '03_rezhimy_ispolzovaniya_pak', from: 'image72.png', to: '04_avtonomnyy_foto.png' },
  { stem: '03_rezhimy_ispolzovaniya_pak', from: 'image5.png', to: '05_avtonomnyy_tip_osmotra.png' },
  { stem: '03_rezhimy_ispolzovaniya_pak', from: 'image31.png', to: '06_avtonomnyy_izmereniya.png' },
  { stem: '03_rezhimy_ispolzovaniya_pak', from: 'image59.png', to: '07_avtonomnyy_zavershenie_talon.png' },
  { stem: '04_nastroyka_pak', from: 'image60.png', to: '01_nizkiy_zaryad_molniya_na_ekrane.png' },
  { stem: '04_nastroyka_pak', from: 'image4.png', to: '02_indikator_zaryada_batarei.png' },
  { stem: '04_nastroyka_pak', from: 'image52.png', to: '03_podklyuchenie_internet_shagi.png' },
  { stem: '04_nastroyka_pak', from: 'image37.png', to: '04_wifi_vybor_seti_parol.png' },
  { stem: '04_nastroyka_pak', from: 'image40.png', to: '05_ethernet_kabel_zadnyaya_panel.png' },
  { stem: '04_nastroyka_pak', from: 'image20.png', to: '06_okno_avtorizacii_login_parol.png' },
  { stem: '04_nastroyka_pak', from: 'image71.png', to: '07_smvk_indikatory_gotovnosti.png' },
  { stem: '05_vhod_na_pak', from: 'image17.png', to: '01_registraciya_tap_ekran.png' },
  { stem: '05_vhod_na_pak', from: 'image32.png', to: '02_vybor_organizacii.png' },
  { stem: '05_vhod_na_pak', from: 'image24.png', to: '03_knopka_poluchit_dostup.png' },
  { stem: '05_vhod_na_pak', from: 'image27.png', to: '04_otpravit_kod.png' },
  { stem: '05_vhod_na_pak', from: 'image11.png', to: '05_kod_aktivacii_v_arm.png' },
  { stem: '05_vhod_na_pak', from: 'image47.png', to: '06_parol_ili_skud_karta.png' },
  { stem: '05_vhod_na_pak', from: 'image13.png', to: '07_vhod_glavnyy_ekran.png' },
  { stem: '05_vhod_na_pak', from: 'image57.png', to: '08_vosstanovlenie_pin_zabyli.png' },
  { stem: '06_razdely_pak', from: 'image7.png', to: '01_glavnaya_posle_avtorizacii.png' },
  { stem: '06_razdely_pak', from: 'image67.png', to: '02_seriya_osmotrov_uvedomlenie.png' },
  { stem: '06_razdely_pak', from: 'image15.png', to: '03_osmotr_v_rabote_soobshchenie.png' },
  { stem: '06_razdely_pak', from: 'image16.png', to: '04_blokiroovka_otchet_vremeni.png' },
  { stem: '06_razdely_pak', from: 'image69.png', to: '05_blokiroovka_prichiny.png' },
  { stem: '06_razdely_pak', from: 'image9.png', to: '06_istoriya_osmotrov_spisok.png' },
  { stem: '06_razdely_pak', from: 'image12.png', to: '07_zamena_skud_shag_zamenit.png' },
  { stem: '06_razdely_pak', from: 'image42.png', to: '08_zamena_skud_prilozhit_kartu.png' },
  { stem: '06_razdely_pak', from: 'image56.png', to: '09_telegram_privyazka_qr.png' },
  { stem: '06_razdely_pak', from: 'image22.png', to: '10_telegram_bot_posle_qr.png' },
  { stem: '06_razdely_pak', from: 'image25.png', to: '11_panel_upravleniya_prilozheniem.png' },
  { stem: '06_razdely_pak', from: 'image19.png', to: '12_panel_upravleniya_vtoroy_ekran.png' },
  { stem: '06_razdely_pak', from: 'image48.png', to: '13_set_stabilnoe_soedinenie.png' },
  { stem: '06_razdely_pak', from: 'image49.png', to: '14_set_slabyy_signal.png' },
  { stem: '06_razdely_pak', from: 'image33.png', to: '15_set_nizhe_minimuma.png' },
  { stem: '06_razdely_pak', from: 'image34.png', to: '16_set_net_signala.png' },
  { stem: '06_razdely_pak', from: 'image21.png', to: '17_set_net_svyazi_s_serverom.png' },
  { stem: '06_razdely_pak', from: 'image41.png', to: '18_printer_nastroen_avtopechat.png' },
  { stem: '06_razdely_pak', from: 'image43.png', to: '19_printer_oshibka_ili_sleep.png' },
  { stem: '06_razdely_pak', from: 'image10.png', to: '20_printer_avtopechat_vyklyuchena.png' },
  { stem: '06_razdely_pak', from: 'image46.png', to: '21_printer_ne_nastroyen.png' },
  { stem: '06_razdely_pak', from: 'image54.png', to: '22_proshivka_smk_okno_obnovit.png' },
  { stem: '06_razdely_pak', from: 'image38.png', to: '23_proshivka_smk_process.png' },
  { stem: '06_razdely_pak', from: 'image74.png', to: '24_proshivka_smk_indikatory_posle.png' },
  { stem: '07_osmotry_na_pak', from: 'image66.png', to: '01_testovyy_rezhim_osmotra.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image63.png', to: '01_pervyy_osmotr_foto_politika_pd.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image75.png', to: '02_sbor_zhalob_ekran.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image29.png', to: '03_tonometriya_manzheta.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image51.png', to: '04_tonometriya_rezultaty_prodolzhit.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image44.png', to: '05_termometriya_nachat.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image8.png', to: '06_termometriya_prodolzhit_alko.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image35.png', to: '07_alko_mundshtuk_zakreplen.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image70.png', to: '08_alko_vydyh_v_pribor.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image64.png', to: '09_alko_rezultaty_zavershit.png' },
  { stem: '09_process_prohozhdeniya_osmotra', from: 'image73.png', to: '10_itog_izmereniy_do_zaklyucheniya.png' },
  { stem: '10_rezultat_osmotra', from: 'image14.png', to: '01_interfeys_zamechaniya_med.png' },
  { stem: '10_rezultat_osmotra', from: 'image18.png', to: '02_interfeys_zamechaniya_admin.png' },
  { stem: '10_rezultat_osmotra', from: 'image36.png', to: '03_napravlenie_lpu_dokument.png' },
  { stem: '10_rezultat_osmotra', from: 'image23.png', to: '04_talon_primer.png' },
  { stem: '10_rezultat_osmotra', from: 'image68.png', to: '05_povtornaya_pechat_talona.png' },
  { stem: '10_rezultat_osmotra', from: 'image3.png', to: '06_telegram_uvedomlenie_osmotr.png' },
  { stem: '10_rezultat_osmotra', from: 'image1.png', to: '07_telegram_uvedomlenie_epl_qr.png' },
  { stem: '10_rezultat_osmotra', from: 'image39.png', to: '08_pak_istoriya_do_obrabotki.png' },
  { stem: '10_rezultat_osmotra', from: 'image26.png', to: '09_istoriya_osmotrov_spisok.png' },
  { stem: '10_rezultat_osmotra', from: 'image55.png', to: '10_istoriya_zapis_v_spiske.png' },
  { stem: '10_rezultat_osmotra', from: 'image6.png', to: '11_kartochka_osmotra_podrobnosti.png' },
  { stem: '11_serii_osmotrov', from: 'image65.png', to: '01_talon_ne_prishel_vazhno.png' },
  { stem: '12_onlayn_osmotry', from: 'image62.png', to: '01_onlayn_osmotr_process.png' },
  { stem: '12_onlayn_osmotry', from: 'image61.png', to: '02_onlayn_osmotr_zavershenie.png' },
]

function walkMd(dir) {
  const out = []
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) out.push(...walkMd(p))
    else if (ent.name.endsWith('.md')) out.push(p)
  }
  return out
}

for (const { stem, from, to } of RENAMES) {
  const absFrom = path.join(imagesRoot, stem, from)
  const absTo = path.join(imagesRoot, stem, to)
  if (!fs.existsSync(absFrom)) {
    if (fs.existsSync(absTo)) console.warn('Уже переименовано (пропуск):', stem, from, '→', to)
    else console.error('Нет файла:', absFrom)
    continue
  }
  fs.renameSync(absFrom, absTo)
}

const mdFiles = walkMd(articlesDir)
for (const file of mdFiles) {
  let s = fs.readFileSync(file, 'utf8')
  let orig = s
  for (const { stem, from, to } of RENAMES) {
    const oldUrl = `${urlPrefix}${stem}/${from}`
    const newUrl = `${urlPrefix}${stem}/${to}`
    s = s.split(oldUrl).join(newUrl)
    const flatOld = `${urlPrefix}${from}`
    const flatNew = `${urlPrefix}${stem}/${to}`
    s = s.split(flatOld).join(flatNew)
  }
  for (const { from, to } of RENAMES) {
    s = s.split(`![${from}]`).join(`![${to}]`)
  }
  if (s !== orig) fs.writeFileSync(file, s, 'utf8')
}

console.log('OK: переименовано', RENAMES.length, 'файлов, обновлены .md в', path.relative(root, articlesDir))
