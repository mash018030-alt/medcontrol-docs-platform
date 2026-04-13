# Архивные снимки документации (`docVer`)

Здесь хранятся **замороженные копии** статей и вложений для старых версий документации (переключатель версий на сайте). Это **не** текущие редактируемые статьи — актуальный текст в **`../0_docs/`** и соседних разделах.

При **`npm install` / `npm run dev` / `npm run build`** в **`engine/`** содержимое этой папки **копируется** в **`engine/public/previous_versions/`**, чтобы Vite отдавал URL вида `/previous_versions/cloud/<id>/…`.

Allowlist статей по версиям — в **`engine/src/data/docsArticleVersioning.js`**.
