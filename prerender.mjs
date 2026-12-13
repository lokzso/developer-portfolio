import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
await build({
  build: {
    ssr: 'src/render.tsx',
    outDir: '.ssr',
    copyPublicDir: false,
    rollupOptions: { input: 'src/render.tsx' },
  },
  logLevel: 'warn',
})
const { markup } = await import('./.ssr/render.js')
const template = await readFile('dist/index.html', 'utf8')
await writeFile(
  'dist/index.html',
  template.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>'),
)
