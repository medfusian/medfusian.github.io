import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CircleAlert } from 'lucide-react'

type ToastTone = 'ok' | 'error'
type ToastItem = { id: number; text: string; tone: ToastTone }
type ToastContextValue = { show: (text: string, tone?: ToastTone) => void }

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null)
  const timer = useRef<number | null>(null)

  const show = useCallback((text: string, tone: ToastTone = 'ok') => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
    }
    setToast({ id: Date.now(), text, tone })
    timer.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  const value = useMemo(() => ({ show }), [show])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4"
      >
        <AnimatePresence mode="wait">
          {toast ? (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex items-center gap-2 rounded-full border border-white/12 bg-zinc-900/95 px-4 py-2.5 text-sm font-medium text-zinc-100 shadow-2xl"
            >
              {toast.tone === 'ok' ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <CircleAlert className="h-4 w-4 text-zinc-400" />
              )}
              <span>{toast.text}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast используется только внутри ToastProvider')
  }
  return context
}
