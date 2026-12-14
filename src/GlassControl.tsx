import { useEffect, useState, type ReactElement } from 'react'
import type { GlassButton as OfficialButton } from './vendor/liquid-glass/glass-button'

// Keep the prerendered link or button immediately usable. Load the optical renderer
// after first paint on desktops with motion enabled. GlassLayer handles WebGL2 loss.
export function GlassControl({ children }: { children: ReactElement }) {
  const [Button, setButton] = useState<typeof OfficialButton>()
  useEffect(() => {
    const query = matchMedia(
      '(min-width: 800px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let current = true
    let timer: number
    function sync() {
      clearTimeout(timer)
      if (!query.matches) {
        setButton(undefined)
        return
      }
      timer = window.setTimeout(async () => {
        const mod = await import('./vendor/liquid-glass/glass-button').catch(() => undefined)
        if (mod && current && query.matches) setButton(() => mod.GlassButton)
      }, 400)
    }
    sync()
    query.addEventListener('change', sync)
    return () => {
      current = false
      clearTimeout(timer)
      query.removeEventListener('change', sync)
    }
  }, [])
  return Button ? (
    <Button asChild size="lg" pull={false} tint={0.35}>
      {children}
    </Button>
  ) : (
    children
  )
}
