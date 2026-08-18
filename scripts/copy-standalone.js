const fs = require('fs')
const path = require('path')

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return
  fs.mkdirSync(dest, { recursive: true })
  const entries = fs.readdirSync(src, { withFileTypes: true })

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

try {
  const staticSrc = path.join(process.cwd(), '.next', 'static')
  const standaloneStatic = path.join(process.cwd(), '.next', 'standalone', '.next', 'static')
  const publicSrc = path.join(process.cwd(), 'public')
  const standalonePublic = path.join(process.cwd(), '.next', 'standalone', 'public')

  if (fs.existsSync(path.join(process.cwd(), '.next', 'standalone'))) {
    copyDir(staticSrc, standaloneStatic)
    copyDir(publicSrc, standalonePublic)
    console.log('✓ Standalone static assets copied successfully.')
  }
} catch (err) {
  console.warn('Warning during standalone asset copy:', err.message)
}
