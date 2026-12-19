import { useEffect, useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'

interface NavbarProps {
  onOpenCheckout: () => void
}

const NAV_ITEMS = [
  { id: 'constat', num: '01', label: 'Le constat' },
  { id: 'methode', num: '02', label: 'La méthode' },
  { id: 'resultats', num: '03', label: 'Résultats' },
  { id: 'apercus', num: '04', label: 'Aperçus' },
  { id: 'offre', num: '05', label: 'Accès' },
]

export function Navbar({ onOpenCheckout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState<string>('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'top-2.5 px-3 sm:top-4 sm:px-6' : 'top-3.5 px-3 sm:top-6 sm:px-6'
        }`}
      >
        <div
          className={`relative mx-auto max-w-5xl overflow-hidden transition-all duration-300 ${
            scrolled
              ? 'rounded-2xl border border-white/15 bg-[#0C0E14]/88 shadow-[0_20px_55px_-18px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:rounded-full'
              : 'rounded-2xl border border-white/10 bg-[#0C0E14]/65 shadow-[0_14px_40px_-15px_rgba(0,0,0,0.45)] backdrop-blur-lg sm:rounded-full'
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
                setMobileMenuOpen(false)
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
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-sm font-extrabold tracking-tight text-white sm:text-[15px]">
                    Power<span className="text-[#F06D4F]">AI</span>
                  </span>
                </div>
                <span className="mt-0.5 hidden text-[10px] font-medium text-slate-400 sm:block">
                  PowerPoint ultra-dynamiques
                </span>
              </div>
            </a>

            {/* Desktop Segmented Floating Pill Rail */}
            <nav
              aria-label="Navigation principale"
              className="hidden items-center gap-0.5 rounded-full border border-white/[0.07] bg-white/[0.04] p-1 lg:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </nav>

            {/* Right Controls: CTA + Custom Mobile Drawer Trigger */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onOpenCheckout()
                }}
                className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-3.5 py-2 text-xs font-bold text-white shadow-[0_8px_24px_-6px_rgba(217,74,39,0.75)] ring-1 ring-white/15 transition hover:brightness-110 active:scale-[0.98] sm:px-4.5 sm:py-2.5 sm:text-[13px]"
              >
                <span className="sm:hidden">Accéder</span>
                <span className="hidden sm:inline">Découvrir la méthode</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {/* Custom 2-Bar Architectural Menu Trigger (Mobile / Tablet) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15 lg:hidden"
              >
                <div className="relative h-3 w-4">
                  <span
                    className={`absolute left-0 h-[1.8px] w-4 rounded-full bg-white transition-all duration-300 ${
                      mobileMenuOpen ? 'top-[5px] rotate-45' : 'top-0'
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-[1.8px] rounded-full bg-white transition-all duration-300 ${
                      mobileMenuOpen ? 'top-[5px] w-4 -rotate-45' : 'bottom-0 w-3'
                    }`}
                  />
                </div>
              </button>
            </div>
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

      {/* Full-Screen Editorial Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-[#090B10]/95 backdrop-blur-2xl"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div className="relative flex h-full flex-col justify-between px-6 pt-24 pb-8">
          <nav aria-label="Menu mobile" className="space-y-1">
            <p className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
              Navigation
            </p>
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  style={{ transitionDelay: mobileMenuOpen ? `${idx * 45}ms` : '0ms' }}
                  className={`flex w-full items-center justify-between border-b border-white/[0.08] py-4 text-left transition-all duration-300 ${
                    mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#F06D4F]">{item.num}</span>
                    <span
                      className={`font-display text-2xl font-bold tracking-tight ${
                        isActive ? 'text-white' : 'text-slate-300'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`h-5 w-5 ${isActive ? 'text-[#F06D4F]' : 'text-slate-600'}`}
                  />
                </button>
              )
            })}
          </nav>

          {/* Bottom Conversion Card in Mobile Menu */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200">
              <Sparkles className="h-3.5 w-3.5 text-[#F06D4F]" />
              <span>Directement dans PowerPoint</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Créez des PowerPoint ultra-dynamiques avec des images vivantes, sans compétence en
              graphisme.
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenCheckout()
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#D94A27]/35"
            >
              <span>Je veux découvrir la méthode</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
