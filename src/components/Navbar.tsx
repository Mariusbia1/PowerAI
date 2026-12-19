import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

interface NavbarProps {
  onOpenCheckout: () => void
}

export function Navbar({ onOpenCheckout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'top-2.5 px-3 sm:top-4 sm:px-6' : 'top-3.5 px-3 sm:top-6 sm:px-6'
      }`}
    >
      <div
        className={`relative mx-auto max-w-4xl overflow-hidden transition-all duration-300 ${
          scrolled
            ? 'rounded-2xl border border-white/15 bg-[#0C0E14]/90 shadow-[0_20px_55px_-18px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:rounded-full'
            : 'rounded-2xl border border-white/10 bg-[#0C0E14]/68 shadow-[0_14px_40px_-15px_rgba(0,0,0,0.45)] backdrop-blur-lg sm:rounded-full'
        }`}
      >
        {/* Subtle top specular edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <div className="flex h-14 items-center justify-between px-3.5 sm:h-[60px] sm:px-4">
          {/* Bespoke Geometric Slide Brand Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="group flex items-center gap-2.5 pl-1"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#E45735] via-[#D24726] to-[#9E2B12] shadow-[0_6px_18px_-4px_rgba(217,74,39,0.7)] ring-1 ring-white/20 transition group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4.5 w-4.5 text-white"
                aria-hidden="true"
              >
                <rect
                  x="3.5"
                  y="5"
                  width="13"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.9"
                />
                <path
                  d="M8.5 18.5H18.5C19.6046 18.5 20.5 17.6046 20.5 16.5V9.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path d="M9 8.5L12.5 10L9 11.5V8.5Z" fill="currentColor" />
              </svg>
            </span>

            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-extrabold tracking-tight text-white sm:text-[16px]">
                Power<span className="text-[#F06D4F]">AI</span>
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-slate-400">
                PowerPoint ultra-dynamiques
              </span>
            </div>
          </a>

          {/* Focused Conversion CTA */}
          <button
            type="button"
            onClick={onOpenCheckout}
            className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_24px_-6px_rgba(217,74,39,0.75)] ring-1 ring-white/15 transition hover:brightness-110 active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            <span className="sm:hidden">Accéder</span>
            <span className="hidden sm:inline">Découvrir la méthode</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Integrated Hairline Reading Progress Bar */}
        <div aria-hidden="true" className="h-[2px] w-full bg-white/[0.05]">
          <div
            className="h-full bg-gradient-to-r from-[#D94A27] via-amber-400 to-[#F06D4F] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
    </header>
  )
}
