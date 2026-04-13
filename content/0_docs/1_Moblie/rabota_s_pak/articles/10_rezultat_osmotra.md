# Результат осмотра

Медработник выносит решение по осмотру:

- «Допустить»/«Не допустить» – по предрейсовому и предсменному осмотру. Такие осмотры будут отображаться с заключением «Допущен»/«Не допущен».
- «Валидировать» – по послерейсовому, послесменному осмотру и осмотру в течение рабочего дня (смены). У этих осмотров будет заключение «Прошёл»/«Не прошёл».

Таблица с условиями вынесения заключений:

<table class="docs-table">
<thead>
<tr>
<th rowspan="2">Заключение</th>
<th colspan="3">Вид осмотра</th>
</tr>
<tr>
<th>Предрейсовый /<br> предсменный</th>
<th>В течение рабочего дня</th>
<th>Послерейсовый /<br> послесменный</th>
</tr>
</thead>
<tbody>
<tr>
<td>Допущен</td>
<td>При отсутствии замечаний</td>
<td colspan="2">—</td>
</tr>
<tr>
<td>Не допущен</td>
<td>При наличии любых замечаний</td>
<td colspan="2">—</td>
</tr>
<tr>
<td>Прошёл</td>
<td>—</td>
<td colspan="2">Нет замечаний или есть только медицинские и/или некритичные административные</td>
</tr>
<tr>
<td>Не прошёл</td>
<td>—</td>
<td colspan="2">Есть технические и/или критичные административные замечания</td>
</tr>
</tbody>
</table>

Дополнительно к заключению медработник при необходимости выбирает в интерфейсе замечания – медицинские, административные или технические.

![01_interfeys_zamechaniya_med.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/01_interfeys_zamechaniya_med.png)

![02_interfeys_zamechaniya_admin.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/02_interfeys_zamechaniya_admin.png)

![03_napravlenie_lpu_dokument.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/03_napravlenie_lpu_dokument.png)

Дополнительно по итогам обработки осмотра может сформироваться и направиться пользователю медицинский документ – например, направление в ЛПУ для очного осмотра травмы.

## Получение заключения

Результат осмотра можно получить на распечатанном талоне (если к ПАК подключен принтер), в уведомлениях Telegram и на ПАК после повторной авторизации.

### Талон

Талон с результатами осмотра распечатывается автоматически после того, как медработник обработал осмотр и вынес по нему заключение.

На талоне будут указаны:

- ФИО работника;
- дата и время прохождения осмотра;
- результат осмотра;
- вид осмотра;
- выявленные признаки (при наличии);
- информация о медработнике, вынесшем заключение;
- информация о медорганизации.

![04_talon_primer.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/04_talon_primer.png)

При необходимости распечатать талон можно самостоятельно на ПАК при повторной авторизации, а также в АРМ.

![05_povtornaya_pechat_talona.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/05_povtornaya_pechat_talona.png)

### Уведомления в Telegram

Также результаты осмотров работники могут получать в Telegram, если Telegram-аккаунт привязан к учётной записи пользователя MedControl.

Подробнее о том, как привязать Telegram – в разделе «Привязка Telegram».

Уведомления содержат ключевые сведения: ФИО работника, дата и время осмотра, заключение (при наличии), исходящие медицинские документы (при наличии), а при назначении повторного осмотра – время его прохождения.

![06_telegram_uvedomlenie_osmotr.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/06_telegram_uvedomlenie_osmotr.png)

Дополнительно в Telegram можно получать QR-код на ЭПЛ, который сформируется после прохождения осмотра (если организация подключена к ЭПЛ).

В уведомлении с ЭПЛ будет номер ЭПЛ, дата его создания, срок действия, номер ТС[^4], сам QR-код и ссылка на него.

![07_telegram_uvedomlenie_epl_qr.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/07_telegram_uvedomlenie_epl_qr.png)

### ПАК

Результат осмотра пользователь может увидеть и на ПАК после повторной авторизации. Для этого на главном экране нужно нажать «Открыть историю осмотров».

![08_pak_istoriya_do_obrabotki.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/08_pak_istoriya_do_obrabotki.png)

Примечание: если пользователь авторизуется на ПАК до того, как осмотр будет обработан, он увидит соответствующую информацию:

![09_istoriya_osmotrov_spisok.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/09_istoriya_osmotrov_spisok.png)

В истории отображаются осмотры, пройденные пользователем – последний будет показан наверху.

![10_istoriya_zapis_v_spiske.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/10_istoriya_zapis_v_spiske.png)

При необходимости можно кликнуть на запись осмотра в общем списке и перейти к подробностям.

![11_kartochka_osmotra_podrobnosti.png](/content/0_docs/1_Moblie/rabota_s_pak/images/10_rezultat_osmotra/11_kartochka_osmotra_podrobnosti.png)

[^4]: Транспортное средство.
