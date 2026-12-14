import { createRoot, hydrateRoot } from 'react-dom/client'
import './fonts.css'
import './style.css'
import { App } from './App'
import './liquid.css'

const root = document.getElementById('root')!
let defaults = !document.documentElement.dataset.theme
try {
  defaults = defaults && (!localStorage.lang || localStorage.lang === 'ru')
} catch {}
if (root.hasChildNodes() && defaults) hydrateRoot(root, <App saved />)
else createRoot(root).render(<App saved />)
