/**
 * Подготовка публичных путей Vite под `engine/public/`:
 * 1) Связывает engine/public/content → корневой каталог content/ (URL /content/…).
 *    На Windows — junction, на Unix — symlink.
 * 2) Копирует content/previous_versions → engine/public/previous_versions (URL /previous_versions/…).
 *    Копирование, не symlink: так надёжнее для vite build на Windows (см. engine-docs).
 * Запуск: postinstall, predev, prebuild (см. package.json).
 *
 * Ранее: ensure-content-link.cjs (имя сужало смысл до «только content»).
 */
const fs = require('fs')
const path = require('path')

const repoRoot = path.resolve(__dirname, '../..')
const contentRoot = path.join(repoRoot, 'content')
const linkPath = path.join(__dirname, '../public/content')

function resolveTarget(p) {
  try {
    return fs.realpathSync(p)
  } catch {
    return path.resolve(p)
  }
}

function pointsToContentRoot() {
  if (!fs.existsSync(linkPath)) return false
  const st = fs.lstatSync(linkPath)
  if (st.isSymbolicLink()) {
    const t = fs.readlinkSync(linkPath)
    return resolveTarget(path.resolve(path.dirname(linkPath), t)) === resolveTarget(contentRoot)
  }
  if (process.platform === 'win32' && st.isDirectory()) {
    try {
      return resolveTarget(linkPath) === resolveTarget(contentRoot)
    } catch {
      return false
    }
  }
  return false
}

function main() {
  if (!fs.existsSync(contentRoot)) {
    console.error('ensure-public-assets: нет каталога', contentRoot)
    process.exit(1)
  }

  if (pointsToContentRoot()) {
    return
  }

  if (fs.existsSync(linkPath)) {
    const st = fs.lstatSync(linkPath)
    if (st.isDirectory() && !st.isSymbolicLink()) {
      console.error(
        'ensure-public-assets: уже есть обычная папка',
        linkPath,
        '— удалите её вручную (должна быть ссылка на',
        contentRoot + ')',
      )
      process.exit(1)
    }
    fs.rmSync(linkPath, { recursive: true, force: true })
  }

  fs.mkdirSync(path.dirname(linkPath), { recursive: true })

  const absContent = path.resolve(contentRoot)
  try {
    if (process.platform === 'win32') {
      fs.symlinkSync(absContent, linkPath, 'junction')
    } else {
      fs.symlinkSync(absContent, linkPath, 'dir')
    }
  } catch (e) {
    console.error('ensure-public-assets: не удалось создать ссылку:', e.message)
    process.exit(1)
  }
  console.log('ensure-public-assets:', linkPath, '→', absContent)
}

function copyPreviousVersionsIntoPublic() {
  const src = path.join(repoRoot, 'content', 'previous_versions')
  const dest = path.join(__dirname, '../public/previous_versions')
  if (!fs.existsSync(src)) {
    if (fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true, force: true })
      console.log('ensure-public-assets: removed', dest, '(нет', src + ')')
    }
    return
  }
  fs.rmSync(dest, { recursive: true, force: true })
  fs.cpSync(src, dest, { recursive: true })
  console.log('ensure-public-assets: previous_versions', src, '→', dest)
}

main()
copyPreviousVersionsIntoPublic()
