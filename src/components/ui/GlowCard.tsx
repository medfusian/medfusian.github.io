import type { HTMLAttributes, MouseEvent, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type GlowCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
}

/** Карточка с тонкой границей и мягкой подсветкой, которая следует за курсором */
export function GlowCard({ children, className, ...rest }: GlowCardProps) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      onMouseMove={handleMove}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition-colors duration-300 hover:border-white/16',
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(460px circle at var(--mx, 50%) var(--my, 0%), rgba(148, 163, 184, 0.12), transparent 62%)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}
