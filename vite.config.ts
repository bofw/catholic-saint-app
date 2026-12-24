import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Fills in the service worker's list of files to keep for offline use. */
function offline(): Plugin {
  let outDir = 'dist'
  return {
    name: 'offline',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const files = readdirSync(outDir, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile() && !/^(sw\.js|og\.png)$/.test(f.name) && !f.name.endsWith('.woff') && !/-(cyrillic|greek|vietnamese)/.test(f.name))
        .map((f) => relative(outDir, join(f.parentPath, f.name)).replaceAll('\\', '/'))
        .sort()
      const hash = createHash('sha256')
      for (const f of files) hash.update(f).update(readFileSync(join(outDir, f)))
      const sw = join(outDir, 'sw.js')
      writeFileSync(
        sw,
        readFileSync(sw, 'utf8')
          .replace('__VERSION__', hash.digest('hex').slice(0, 12))
          .replace("['__FILES__']", JSON.stringify(['./', ...files.filter((f) => f !== 'index.html')])),
      )
    },
  }
}

// Relative paths, so the build works at any address, including a GitHub Pages subfolder.
export default defineConfig({
  base: './',
  plugins: [react(), offline()],
})
