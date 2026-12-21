import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { CONTACTS } from '../config/contacts'
import { cn } from '../lib/utils'

const NAV_ITEMS = [
  { href: '#interactive', label: 'Интерактив' },
  { href: '#cases', label: 'Кейсы' },
  { href: '#services', label: 'Услуги' },
  { href: '#process', label: 'Этапы' },
] as const

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.slice(1))

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const y = window.scrollY
      setScrolled(y > 8)

      const line = y + 160
      let current = ''
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + y
        if (top <= line) current = id
      }
      setActive(current)
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-300',
        scrolled || menuOpen ? 'glass border-b border-white/8' : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            className="flex flex-col leading-none"
            aria-label="Vlad.dev, наверх"
          >
            <span className="flex items-center gap-2 text-base font-semibold tracking-tight text-zinc-50">
              <span>
                Vlad<span className="text-muted">.dev</span>
              </span>
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
            </span>
            <span className="mt-1.5 text-[10px] font-medium text-muted sm:hidden">
              Открыт к проектам
            </span>
          </a>

          <span className="hidden items-center gap-1.5 rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-400 sm:inline-flex">
            Открыт к проектам
          </span>
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm transition-colors',
                  isActive ? 'bg-white/[0.06] text-zinc-50' : 'text-zinc-400 hover:text-zinc-100',
                )}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-50 px-3 text-xs font-medium text-zinc-950 transition-colors hover:bg-white sm:px-3.5 sm:text-sm"
          >
            <span>Обсудить задачу</span>
            <ArrowUpRight className="hidden h-4 w-4 sm:block" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/[0.03] text-zinc-300 transition-colors hover:text-white md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Мобильная навигация"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="border-t border-white/8 px-4 pb-4 pt-2 md:hidden"
          >
            <ul className="grid gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-600" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={CONTACTS.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] text-sm font-medium text-zinc-100"
            >
              <span>{CONTACTS.telegram.label}</span>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
