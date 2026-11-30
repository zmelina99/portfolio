import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ModalMetric {
  icon: React.ReactNode
  label: string
  value: string
}

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  /** Small uppercase label above the title, e.g. "Case study" */
  eyebrow?: string
  /** Technology tags shown in the header */
  tags?: string[]
  /** Measurable results, shown in a row directly below the header */
  metrics?: ModalMetric[]
  closeLabel?: string
  children: React.ReactNode
  className?: string
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export function Modal({
  isOpen,
  onClose,
  title,
  eyebrow,
  tags,
  metrics,
  closeLabel = "Close",
  children,
  className,
}: ModalProps) {
  const [isVisible, setIsVisible] = React.useState(false)
  const dialogRef = React.useRef<HTMLDivElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const titleId = React.useId()
  const onCloseRef = React.useRef(onClose)
  onCloseRef.current = onClose

  React.useEffect(() => {
    if (!isOpen) {
      setIsVisible(false)
      return
    }

    // Remember what opened the dialog so focus can go back there on close
    const opener = document.activeElement as HTMLElement | null

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current()
        return
      }
      // Keep Tab inside the dialog
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
        if (items.length === 0) return
        const first = items[0]
        const last = items[items.length - 1]
        const active = document.activeElement
        if (!dialogRef.current.contains(active)) {
          e.preventDefault()
          first.focus()
        } else if (e.shiftKey && active === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && active === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    const previousOverflow = document.body.style.overflow
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    // Trigger animation after mount
    const timer = setTimeout(() => setIsVisible(true), 10)
    closeRef.current?.focus()

    return () => {
      clearTimeout(timer)
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      opener?.focus?.()
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop: deep ocean blue */}
      <div
        className="fixed inset-0 z-50 bg-[#06222C]/80 backdrop-blur-[6px] transition-opacity duration-300 motion-reduce:transition-none"
        style={{ opacity: isVisible ? 1 : 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-6 pointer-events-none">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={cn(
            "pointer-events-auto relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#F6FCFB]",
            "h-[calc(100dvh-1rem)] sm:h-auto sm:max-h-[88vh]",
            "shadow-[0_24px_60px_-20px_rgba(4,28,36,0.55)]",
            "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 motion-reduce:translate-y-0",
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <header className="relative shrink-0 bg-gradient-to-br from-[#06303A] via-[#0A4E54] to-[#13858A] px-5 pb-6 pt-6 text-white sm:px-9 sm:pb-8 sm:pt-8">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full p-2 text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-5 sm:top-5"
              aria-label={closeLabel}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {eyebrow && (
              <p className="pr-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9FE3DF]">
                {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className="mt-2 max-w-[28ch] pr-10 font-[family-name:var(--font-playfair)] text-[1.65rem] font-semibold leading-tight text-white sm:text-4xl"
            >
              {title}
            </h2>

            {tags && tags.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-[#DDF6F3] ring-1 ring-inset ring-white/20"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </header>

          {/* Scrollable body */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {metrics && metrics.length > 0 && (
              <dl className="grid grid-cols-1 divide-y divide-[rgba(10,74,82,0.12)] border-b border-[rgba(10,74,82,0.12)] bg-[#E6F5F3] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {metrics.map((m) => (
                  <div key={m.label} className="flex items-center gap-4 px-5 py-4 sm:px-9 sm:py-5">
                    <span className="text-[#00787A]" aria-hidden="true">
                      {m.icon}
                    </span>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-[var(--uw-muted)]">
                        {m.label}
                      </dt>
                      <dd className="mt-0.5 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[var(--uw-ink)]">
                        {m.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}
            <div className="px-5 py-7 sm:px-9 sm:py-9">{children}</div>
          </div>
        </div>
      </div>
    </>
  )
}
