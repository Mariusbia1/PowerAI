import { useState } from 'react'
import { Maximize2, X, Play, Sparkles } from 'lucide-react'

interface ShowcaseItem {
  id: string
  category: string
  title: string
  description: string
  image: string
  motionClass: string
  slideTag: string
  slideHeadline: string
  slideSubline: string
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'keynote',
    category: 'Conférence & Keynote',
    title: 'Ouverture cinématique à fort impact',
    description:
      'Lumière vivante, profondeur atmosphérique et typographie épurée pour captiver toute une salle dès la première diapositive.',
    image: '/slides/slide-vision.jpg',
    motionClass: 'animate-ken-burns',
    slideTag: 'KEYNOTE D’OUVERTURE',
    slideHeadline: 'Bâtir la prochaine décennie',
    slideSubline: 'Une entrée en matière vivante qui impose le silence et l’écoute.',
  },
  {
    id: 'launch',
    category: 'Lancement Produit',
    title: 'Mise en scène visuelle ultra-dynamique',
    description:
      'Des reflets animés et une composition digne d’un grand lancement, réalisés directement dans votre interface PowerPoint.',
    image: '/slides/slide-launch.jpg',
    motionClass: 'animate-ken-burns-pan',
    slideTag: 'RÉVÉLATION PRODUIT',
    slideHeadline: 'L’innovation à l’état pur',
    slideSubline: 'Sublimez votre offre avec des images vivantes sans logiciel externe.',
  },
  {
    id: 'pitch',
    category: 'Pitch & Direction',
    title: 'Narration stratégique en mouvement',
    description:
      'Transformez une présentation commerciale ou financière en un moment mémorable qui marque durablement vos interlocuteurs.',
    image: '/slides/slide-pitch.jpg',
    motionClass: 'animate-ken-burns',
    slideTag: 'STRATÉGIE & CROISSANCE',
    slideHeadline: 'Prendre une longueur d’avance',
    slideSubline: 'Clarté immédiate, rythme maîtrisé et effet « waouh » naturel.',
  },
]

export function VisualProofSection() {
  const [activeId, setActiveId] = useState<string>(SHOWCASE_ITEMS[0].id)
  const [lightboxItem, setLightboxItem] = useState<ShowcaseItem | null>(null)

  const activeItem = SHOWCASE_ITEMS.find((i) => i.id === activeId) ?? SHOWCASE_ITEMS[0]

  return (
    <section
      id="apercus"
      className="bg-light-grid border-y border-slate-200/80 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          data-aos="fade-up"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#C2410C] uppercase">
              <span className="font-mono text-[#D94A27]">04</span>
              <span className="h-px w-6 bg-[#D94A27]/40" />
              <span>Preuve visuelle</span>
            </div>
            <h2 className="font-display mt-4 text-3xl leading-[1.12] font-extrabold text-slate-950 sm:text-4xl lg:text-[2.75rem]">
              Le rendu final que vous obtenez dans PowerPoint
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explorez différents styles de diapositives vivantes. Cliquez sur l’aperçu pour ouvrir
              le mode plein écran.
            </p>
          </div>

          {/* Interactive Category Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {SHOWCASE_ITEMS.map((item) => {
              const isSelected = item.id === activeItem.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isSelected
                      ? 'bg-slate-950 text-white shadow-md'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950'
                  }`}
                >
                  {item.category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Curated Showcase Stage */}
        <div
          data-aos="zoom-in-up"
          data-aos-delay="100"
          className="mt-10 overflow-hidden rounded-3xl border border-slate-200/90 bg-[#0F1118] shadow-[0_28px_80px_-24px_rgba(15,23,42,0.45)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Large Living Preview */}
            <button
              type="button"
              onClick={() => setLightboxItem(activeItem)}
              className="group relative aspect-[16/10] w-full overflow-hidden bg-black text-left focus:outline-none sm:aspect-video lg:col-span-8 lg:aspect-auto lg:min-h-[430px]"
              aria-label={`Voir en grand : ${activeItem.title}`}
            >
              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.title}
                className={`h-full w-full object-cover ${activeItem.motionClass}`}
              />
              <div
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />

              <div className="animate-slide-reveal absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold tracking-widest text-amber-200 backdrop-blur-md sm:text-xs">
                    <Sparkles className="h-3 w-3 text-[#F06D4F]" />
                    {activeItem.slideTag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition group-hover:bg-[#D94A27]">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Plein écran</span>
                  </span>
                </div>

                <div className="max-w-lg">
                  <h3 className="font-display text-xl font-extrabold text-white sm:text-3xl">
                    {activeItem.slideHeadline}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-200 sm:text-sm">
                    {activeItem.slideSubline}
                  </p>
                </div>
              </div>
            </button>

            {/* Right Editorial Details & Deck Selector */}
            <div className="flex flex-col justify-between p-6 text-white sm:p-8 lg:col-span-4">
              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#F06D4F] uppercase">
                  {activeItem.category}
                </span>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeItem.description}
                </p>

                <button
                  type="button"
                  onClick={() => setLightboxItem(activeItem)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#F06D4F]/50 hover:bg-[#D94A27]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Voir le rendu en grand</span>
                </button>
              </div>

              {/* Compact Selector Cards */}
              <div className="mt-8 space-y-2 border-t border-white/10 pt-6">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
                  Autres rendus PowerPoint
                </p>
                {SHOWCASE_ITEMS.map((item, idx) => {
                  const isCurrent = item.id === activeItem.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        isCurrent
                          ? 'bg-white/12 text-white ring-1 ring-white/20'
                          : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span className="truncate">
                        <span className="mr-2 font-mono text-[#F06D4F]">0{idx + 1}</span>
                        {item.category}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrent ? 'bg-[#F06D4F]' : 'bg-white/20'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Preview */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu plein écran : ${lightboxItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#12141B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#1A1D27] px-5 py-3 text-white">
              <div className="flex items-center gap-2.5 text-xs font-semibold">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#D24726] text-[11px] font-extrabold text-white">
                  P
                </span>
                <span>Aperçu Diaporama PowerPoint — {lightboxItem.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Fermer l’aperçu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black sm:aspect-video">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className={`h-full w-full object-cover ${lightboxItem.motionClass}`}
              />
              <div
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/45 to-transparent" />
              <div className="animate-slide-reveal absolute inset-0 flex flex-col justify-end p-6 sm:p-12">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[11px] font-semibold tracking-widest text-amber-200 backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-[#F06D4F]" />
                  {lightboxItem.slideTag}
                </span>
                <h3 className="font-display mt-3 max-w-xl text-2xl font-extrabold text-white sm:text-4xl">
                  {lightboxItem.slideHeadline}
                </h3>
                <p className="mt-2 max-w-lg text-xs text-slate-200 sm:text-base">
                  {lightboxItem.slideSubline}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
