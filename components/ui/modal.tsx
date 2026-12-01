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

    // Lock the page behind the dialog. The root reserves its scrollbar gutter
    // (scrollbar-gutter: stable in globals.css), so nothing shifts sideways.
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    document.addEventListener("keydown", handleKeyDown)
    root.style.overflow = "hidden"
    // Trigger animation after mount
    const timer = setTimeout(() => setIsVisible(true), 10)
    closeRef.current?.focus()

    return () => {
      clearTimeout(timer)
      document.removeEventListener("keydown", handleKeyDown)
      root.style.overflow = previousOverflow
      opener?.focus?.({ preventScroll: true })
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
            "pointer-events-auto relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#FBFEFD]",
            "h-[calc(100dvh-1rem)] sm:h-auto sm:max-h-[88vh]",
            "shadow-[0_24px_60px_-20px_rgba(4,28,36,0.55)]",
            "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 motion-reduce:translate-y-0",
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <header className="relative shrink-0 bg-gradient-to-br from-[#06303A] via-[#0A4E54] to-[#13858A] px-5 pb-5 pt-5 text-white sm:px-9 sm:pb-6 sm:pt-7">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:top-5"
              aria-label={closeLabel}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {eyebrow && (
              <p className="uw-label pr-12 !text-[#A8E6E1]">
                {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className="type-title mt-1.5 max-w-[30ch] pr-12 !text-white sm:!text-[2rem]"
            >
              {title}
            </h2>

            {tags && tags.length > 0 && (
              <ul className="mt-3.5 flex flex-wrap gap-x-1.5 gap-y-1.5" aria-label="Technologies">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full px-2.5 py-0.5 text-xs text-[#CDEDEA] ring-1 ring-inset ring-white/20"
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
                    <div className="flex flex-col">
                      <dt className="uw-label order-last mt-1.5">{m.label}</dt>
                      <dd className="uw-metric text-[clamp(1.75rem,1.5rem+1vw,2.25rem)]">{m.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}
            <div className="px-5 py-8 sm:px-9 sm:py-10">{children}</div>
          </div>
        </div>
      </div>
    </>
  )
}
