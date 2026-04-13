# MC Mobile — контент документации

Папка **`1_Moblie/`** — корень документации MC Mobile. Руководство **«Работа с ПАК»** лежит отдельно: **`rabota_s_pak/articles/`** (статьи) и **`rabota_s_pak/images/`** (иллюстрации по подпапкам, как у имён статей).

- Сырьё из Google Docs (HTML + картинки) удобно сначала класть в **`content/references/`**, затем конвертировать в Markdown (см. **`content/repo_docs/REFERENCES.md`**).
- После появления статей их пути нужно добавить в **`engine/src/data/nav.js`** (и при необходимости в дашборд / поиск), как для разделов Cloud.
- Фрагменты с **красным фоном** в Google Docs: ориентир — HTML-выгрузка в **`content/references/manuals/Moblie/extract/`** (в стилях ищется **`background-color:#ff0000`**). Список фрагментов: **`cd engine && node scripts/extract-google-html-red-background.mjs`** (см. **`content/references/manuals/Moblie/README.md`**). В Markdown оборачивать только совпадающий текст: **`<span class="docs-draft-highlight">…</span>`** или **`<div class="docs-draft-highlight"><p>…</p></div>`** (стили в **`engine/src/App.css`**).

Имя каталога **`1_Moblie`** — как в техническом задании на структуру репозитория (опечатка в «Mobile» сохранена намеренно для совпадения с путями).
