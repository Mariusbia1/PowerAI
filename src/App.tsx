import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { ArrowUpRight, Sparkles, CheckCircle2, PlayCircle } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { PowerPointLiveStage } from './components/PowerPointLiveStage'
import { VideoSection } from './components/VideoSection'
import { BeforeAfterSection } from './components/BeforeAfterSection'
import { MechanismSection } from './components/MechanismSection'
import { ResultsSection } from './components/ResultsSection'
import { VisualProofSection } from './components/VisualProofSection'
import { OfferAndFaqSection } from './components/OfferAndFaqSection'
import { goToCheckout, trackViewContent } from './lib/metaPixel'

export function App() {
  const [showMobileBar, setShowMobileBar] = useState(false)
  const [offerInView, setOfferInView] = useState(false)

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    })
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setShowMobileBar(window.scrollY > 520)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const offerEl = document.getElementById('offre')
    if (!offerEl) return

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false
        setOfferInView(isVisible)
        if (isVisible) {
          trackViewContent('offer_section')
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(offerEl)
    return () => observer.disconnect()
  }, [])

  const mobileBarVisible = showMobileBar && !offerInView

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F7F4] text-[#0F172A]">
      {/* Architectural Floating Pill Header */}
      <Navbar onOpenCheckout={() => goToCheckout('header')} />

      <main id="top">
        {/* SECTION 1: ACCROCHE (HERO) */}
        <section className="bg-editorial-grid relative overflow-hidden bg-[#090B10] pt-28 pb-20 text-white sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32">
          {/* Studio atmospheric spotlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#D94A27]/22 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-amber-500/10 blur-[120px]"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              {/* Instant above-the-fold clarity: AI directly inside PowerPoint */}
              <div
                data-aos="fade-down"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F06D4F]/35 bg-[#D94A27]/15 px-3.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-amber-200 backdrop-blur-md sm:px-4 sm:text-xs"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F06D4F]" />
                <span>IA utilisée directement dans PowerPoint</span>
              </div>

              {/* Central promise readable in < 5 seconds */}
              <h1
                data-aos="fade-up"
                data-aos-delay="60"
                className="font-display mt-6 text-[2.15rem] leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.85rem]"
              >
                Créez des PowerPoint{' '}
                <span className="bg-gradient-to-r from-[#F06D4F] via-amber-300 to-[#F06D4F] bg-clip-text text-transparent">
                  ultra-dynamiques
                </span>{' '}
                avec des images vivantes.
              </h1>

              <p
                data-aos="fade-up"
                data-aos-delay="120"
                className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:mt-6 sm:text-lg"
              >
                Plus besoin de jongler entre plusieurs logiciels ni de passer des heures sur vos
                diapositives. Exploitez une IA{' '}
                <strong className="font-semibold text-white">
                  directement dans votre interface PowerPoint
                </strong>{' '}
                pour donner vie à vos présentations et captiver votre audience dès la première
                seconde.
              </p>

              {/* Primary & Secondary CTAs */}
              <div
                data-aos="fade-up"
                data-aos-delay="170"
                className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => goToCheckout('hero')}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-7 py-4 text-sm font-bold text-white shadow-[0_18px_45px_-12px_rgba(217,74,39,0.8)] ring-1 ring-white/15 transition hover:brightness-110 active:scale-[0.99] sm:w-auto sm:px-8 sm:text-base"
                >
                  <span>Je veux découvrir la méthode</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href="#video"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-4 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  <PlayCircle className="h-4 w-4 text-amber-300" />
                  <span>Regarder la vidéo</span>
                </a>
              </div>

              {/* Refined Micro-Trust Row */}
              <div
                data-aos="fade-up"
                data-aos-delay="220"
                className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F06D4F]" />
                  100 % dans PowerPoint
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F06D4F]" />
                  Zéro compétence en graphisme
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F06D4F]" />
                  Accessible aux débutants
                </span>
              </div>
            </div>

            {/* Interactive Animated PowerPoint Stage */}
            <div className="mt-12 sm:mt-16">
              <PowerPointLiveStage onOpenCheckout={() => goToCheckout('live_stage')} />
            </div>
          </div>
        </section>

        {/* SECTION 1B: PRÉSENTATION VIDÉO */}
        <VideoSection onOpenCheckout={() => goToCheckout('video_section')} />

        {/* SECTION 2: PROBLÈME & TENSION */}
        <BeforeAfterSection />

        {/* SECTION 3: MÉCANISME & CURIOSITÉ */}
        <MechanismSection onOpenCheckout={() => goToCheckout('mechanism_section')} />

        {/* SECTION 4: RÉSULTATS ATTENDUS */}
        <ResultsSection />

        {/* SECTION 5: PREUVE VISUELLE */}
        <VisualProofSection />

        {/* SECTION 6: OFFRE & ACTION + FAQ */}
        <OfferAndFaqSection onOpenCheckout={() => goToCheckout('offer_card')} />
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-10 pb-24 sm:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#D94A27] text-[11px] font-extrabold text-white">
              P
            </span>
            <span>PowerAI, Formation PowerPoint avec l’IA</span>
          </div>
          <p>
            Créez des présentations PowerPoint ultra-dynamiques avec des images vivantes.
          </p>
          <p>
            Réalisé par{' '}
            <a
              href="https://mariusbiaou.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C2410C] underline decoration-[#D94A27]/35 underline-offset-4 transition hover:text-[#9A2E14] hover:decoration-[#9A2E14]"
            >
              Mermouz
            </a>{' '}
            • © {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      {/* Sleek Mobile Floating Bottom Conversion Pill (auto-hides when Offer card is visible) */}
      <div
        className={`fixed inset-x-4 bottom-4 z-30 transition-all duration-300 sm:hidden ${
          mobileBarVisible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div className="relative overflow-hidden rounded-full border border-white/15 bg-[#0C0E14]/94 p-1.5 pl-4 text-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.75)] backdrop-blur-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex items-baseline gap-1 whitespace-nowrap">
                <span className="font-display text-base font-extrabold tracking-tight text-white">
                  25 000
                </span>
                <span className="text-[10px] font-bold text-[#F06D4F]">FCFA</span>
              </div>
              <span className="h-4 w-px bg-white/15" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-white">PowerAI</p>
                <p className="text-[10px] text-amber-200/90">Accès à vie</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => goToCheckout('mobile_sticky_bar')}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-4 py-2.5 text-xs font-bold text-white shadow-md ring-1 ring-white/15 active:scale-[0.98]"
            >
              <span>Découvrir</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
