import { useRef, useState } from 'react'
import { Play, Sparkles, ArrowUpRight, Volume2, CheckCircle2 } from 'lucide-react'
import { trackVideoPlay } from '../lib/metaPixel'

interface VideoSectionProps {
  onOpenCheckout: () => void
}

const VIDEO_POINTS = [
  'Comment une IA agit directement dans votre interface PowerPoint',
  'Le rendu concret de slides ultra-dynamiques avec images vivantes',
  'Pourquoi cette approche reste simple même pour un débutant complet',
]

export function VideoSection({ onOpenCheckout }: VideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const handlePlayClick = () => {
    const el = videoRef.current
    if (!el) return
    setHasStarted(true)
    void el.play()
  }

  return (
    <section
      id="video"
      className="bg-editorial-grid relative overflow-hidden border-t border-white/10 bg-[#0B0D14] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-[#D94A27]/20 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Vertical 9:16 Studio Video Player */}
          <div className="flex justify-center lg:col-span-5" data-aos="zoom-in-up">
            <div className="relative w-full max-w-[330px] sm:max-w-[350px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[32px] bg-gradient-to-b from-[#D94A27]/35 via-amber-500/15 to-transparent blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-black shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[9/16] w-full bg-black">
                  <video
                    ref={videoRef}
                    src="/powerai-demo.mp4"
                    poster="/powerai-poster.jpg"
                    playsInline
                    preload="metadata"
                    controls={hasStarted}
                    onPlay={() => {
                      setHasStarted(true)
                      trackVideoPlay()
                    }}
                    className="h-full w-full object-cover"
                  >
                    Votre navigateur ne supporte pas la lecture vidéo.
                  </video>

                  {/* Custom high-contrast overlay before playback */}
                  {!hasStarted && (
                    <button
                      type="button"
                      onClick={handlePlayClick}
                      aria-label="Lancer la vidéo de présentation PowerAI"
                      className="group absolute inset-0 flex flex-col items-center justify-center bg-black/25 transition hover:bg-black/15"
                    >
                      <span className="relative flex h-20 w-20 items-center justify-center">
                        <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#D94A27]/70" />
                        <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#D94A27] to-[#EA653B] text-white shadow-[0_14px_35px_-6px_rgba(217,74,39,0.85)] ring-2 ring-white/30 transition group-hover:scale-105">
                          <Play className="ml-1 h-7 w-7 fill-current" />
                        </span>
                      </span>

                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        <Volume2 className="h-3.5 w-3.5 text-amber-300" />
                        <span>Regarder la présentation (1 min)</span>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Context & CTA */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F06D4F]/35 bg-[#D94A27]/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#F06D4F]" />
              <span>Présentation en vidéo</span>
            </div>

            <h2 className="font-display mt-5 text-3xl leading-[1.1] font-extrabold text-white sm:text-4xl lg:text-[2.7rem]">
              Regardez en 1 minute pourquoi PowerAI change tout dans PowerPoint.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Découvrez l’approche en direct : des présentations ultra-dynamiques avec des images
              vivantes, créées sans quitter votre interface PowerPoint habituelle.
            </p>

            <ul className="mt-7 space-y-3.5">
              {VIDEO_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-200 sm:text-base">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D94A27]/25 text-[#F06D4F]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenCheckout}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-7 py-4 text-sm font-bold text-white shadow-[0_16px_40px_-10px_rgba(217,74,39,0.75)] ring-1 ring-white/15 transition hover:brightness-110 active:scale-[0.99] sm:w-auto sm:text-base"
              >
                <span>Je veux découvrir la méthode</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {!hasStarted && (
                <button
                  type="button"
                  onClick={handlePlayClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-4 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  <Play className="h-4 w-4 fill-current text-amber-300" />
                  <span>Lancer la vidéo</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
