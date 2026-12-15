'use client'

import { useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * Gives a hero card depth: it rests slightly turned, follows the mouse, and carries a glossy highlight that moves with the pointer
 * plus a slow shine sweep. Phones and reduced motion get the card lying flat with a still gloss.
 * Children that should float in front (the chips) use the hx-z class.
 */
export function Tilt({ children, className, dark = false }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (reduce || !el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(px - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${(0.5 - py) * 12}deg`)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }
  const leave = () => {
    const el = ref.current
    if (!el) return
    for (const k of ['--rx', '--ry', '--gx', '--gy']) el.style.removeProperty(k)
  }
  return (
    <div className="hx-persp">
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={cn('hx-tilt', dark && 'hx-tilt-d', className)}>
        {children}
        <span aria-hidden className={cn('hx-gloss', dark && 'hx-gloss-d')} />
      </div>
    </div>
  )
}
