import { useEffect, useState } from 'react'
import { Play, Pause, Sparkles, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'

interface DemoSlide {
  id: number
  shortTitle: string
  tag: string
  title: string
  subtitle: string
  metricValue: string
  metricLabel: string
  image: string
  motionClass: string
  accent: string
}

const DEMO_SLIDES: DemoSlide[] = [
  {
    id: 1,
    shortTitle: 'Vision Keynote',
    tag: 'KEYNOTE • VISION 2026',
    title: 'Redessiner l’architecture de demain',
    subtitle: 'Des images vivantes qui captent toute la salle avant même votre première phrase.',
    metricValue: '+340%',
    metricLabel: 'Attention retenue',
    image: '/slides/slide-vision.jpg',
    motionClass: 'animate-ken-burns',
    accent: 'from-amber-300 to-orange-400',
  },
  {
    id: 2,
    shortTitle: 'Lancement Produit',
    tag: 'LANCEMENT PRODUIT',
    title: 'La précision en mouvement',
    subtitle: 'Chaque diapositive respire et sublime votre message avec un rendu cinéma.',
    metricValue: '0,4 s',
    metricLabel: 'Effet « waouh »',
    image: '/slides/slide-launch.jpg',
    motionClass: 'animate-ken-burns-pan',
    accent: 'from-[#F06D4F] to-amber-300',
  },
  {
    id: 3,
    shortTitle: 'Pitch Stratégique',
    tag: 'PITCH STRATÉGIQUE',
    title: 'Accélérer la trajectoire globale',
    subtitle: 'Transformez vos idées en une narration visuelle impossible à ignorer.',
    metricValue: '10×',
    metricLabel: 'Plus rapide à créer',
    image: '/slides/slide-pitch.jpg',
    motionClass: 'animate-ken-burns',
    accent: 'from-orange-300 to-rose-400',
  },
]

interface PowerPointLiveStageProps {
  onOpenCheckout?: () => void
}

export function PowerPointLiveStage({ onOpenCheckout }: PowerPointLiveStageProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DEMO_SLIDES.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  const activeSlide = DEMO_SLIDES[activeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DEMO_SLIDES.length) % DEMO_SLIDES.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DEMO_SLIDES.length)
  }

  return (
    <div className="relative mx-auto w-full max-w-5xl" data-aos="zoom-in-up" data-aos-delay="180">
      {/* Ambient studio halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-b from-[#D94A27]/30 via-amber-500/10 to-transparent blur-2xl sm:-inset-6"
      />

      {/* Sculpted PowerPoint Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#12141C] shadow-[0_32px_95px_-22px_rgba(0,0,0,0.85)] sm:rounded-[22px]">
        {/* Window Top Chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#1A1D27] px-3.5 py-2.5 sm:px-5 sm:py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/85" />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-200 sm:text-xs">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#D24726] text-[10px] font-extrabold text-white">
                P
              </span>
              <span className="max-w-[130px] truncate sm:max-w-none">Presentation_Impact.pptx</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-200 md:flex">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-300" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>IA intégrée dans PowerPoint</span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/15"
              aria-label={isPlaying ? 'Mettre en pause' : 'Lancer la lecture'}
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span className="hidden sm:inline">{isPlaying ? 'Lecture' : 'Pause'}</span>
            </button>
          </div>
        </div>

        {/* Main Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[176px_1fr]">
          {/* Desktop Left Slide Rail */}
          <div className="hidden flex-col justify-between border-r border-white/10 bg-[#0E1017] p-3 lg:flex">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1 text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                <span>Diapositives</span>
                <span>0{activeIndex + 1}/0{DEMO_SLIDES.length}</span>
              </div>

              {DEMO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative w-full overflow-hidden rounded-xl border text-left transition-all ${
                      isActive
                        ? 'border-[#E85D3F] bg-white/[0.04] ring-2 ring-[#E85D3F]/25'
                        : 'border-white/10 opacity-60 hover:border-white/25 hover:opacity-100'
                    }`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                      <img
                        src={slide.image}
                        alt={slide.shortTitle}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <span className="absolute top-1.5 left-1.5 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                        0{slide.id}
                      </span>
                      <p className="absolute right-2 bottom-1.5 left-2 truncate text-[10px] font-semibold text-white">
                        {slide.shortTitle}
                      </p>
                    </div>
                    {isActive && isPlaying && (
                      <div className="h-[2px] w-full bg-white/10">
                        <div
                          key={`rail-prog-${activeIndex}`}
                          className="animate-progress-5s h-full bg-gradient-to-r from-[#D94A27] to-amber-300"
                        />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            {onOpenCheckout && (
              <button
                type="button"
                onClick={onOpenCheckout}
                className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] py-2 text-[11px] font-semibold text-amber-200 transition hover:border-[#E85D3F]/40 hover:bg-[#D94A27]/15"
              >
                <span>Créer ce rendu</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* Primary 16:9 Living Slide Canvas */}
          <div className="p-2.5 sm:p-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl sm:aspect-video">
              <img
                key={`stage-img-${activeSlide.id}`}
                src={activeSlide.image}
                alt={activeSlide.title}
                className={`h-full w-full object-cover ${activeSlide.motionClass}`}
              />

              {/* Subtle cinematic light sweep */}
              <div
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />

              {/* High-contrast readability scrim */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/15" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />

              {/* Slide Overlay Content */}
              <div
                key={`stage-content-${activeSlide.id}`}
                className="animate-slide-reveal absolute inset-0 flex flex-col justify-between p-4 sm:p-8"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-amber-200 backdrop-blur-md sm:px-3 sm:text-[11px]">
                    <Sparkles className="h-3 w-3 text-[#F06D4F]" />
                    <span>{activeSlide.tag}</span>
                  </span>

                  <span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[10px] font-semibold text-white/90 backdrop-blur-md">
                    0{activeSlide.id} / 0{DEMO_SLIDES.length}
                  </span>
                </div>

                <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto]">
                  <div className="max-w-lg">
                    <h3 className="font-display text-lg leading-snug font-extrabold text-white sm:text-3xl sm:leading-tight">
                      {activeSlide.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-200 sm:mt-2 sm:line-clamp-none sm:text-sm">
                      {activeSlide.subtitle}
                    </p>
                  </div>

                  {/* Floating Glass Metric Badge (desktop/tablet) */}
                  <div className="animate-float-gentle hidden rounded-2xl border border-white/20 bg-black/50 px-4 py-3 text-right backdrop-blur-md sm:block">
                    <div
                      className={`font-display bg-gradient-to-r ${activeSlide.accent} bg-clip-text text-2xl font-extrabold text-transparent`}
                    >
                      {activeSlide.metricValue}
                    </div>
                    <div className="text-[11px] font-medium text-slate-200">
                      {activeSlide.metricLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Clean Slide Switcher Bar */}
            <div className="mt-3 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-1.5 overflow-x-auto lg:hidden">
                {DEMO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                      i === activeIndex
                        ? 'bg-[#D94A27] text-white shadow-sm'
                        : 'bg-white/[0.06] text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    0{s.id} · {s.shortTitle}
                  </button>
                ))}
              </div>

              <div className="hidden items-center gap-2 text-xs text-slate-400 lg:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F06D4F]" />
                <span>Rendu PowerPoint final avec images vivantes — aucun logiciel externe</span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Diapositive précédente"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition hover:bg-white/15 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Diapositive suivante"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition hover:bg-white/15 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
