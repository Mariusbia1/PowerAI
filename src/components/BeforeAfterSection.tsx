import { useState } from 'react'
import { Clock, EyeOff, LayoutGrid, Layers, Sparkles, XCircle, CheckCircle2 } from 'lucide-react'

const PAIN_POINTS = [
  {
    icon: EyeOff,
    title: 'Des présentations plates qui perdent l’audience',
    description:
      'Les listes à puces figées et les mises en page rigides font décrocher la salle dès les premières diapositives.',
  },
  {
    icon: Clock,
    title: 'Des heures perdues à chercher des visuels fades',
    description:
      'Des banques d’images génériques déjà vues partout, sans jamais réussir à donner du relief à votre propos.',
  },
  {
    icon: LayoutGrid,
    title: 'Un alignement manuel interminable',
    description:
      'Recaler des formes au pixel près et bricoler des animations basiques au détriment de votre message.',
  },
  {
    icon: Layers,
    title: 'Jongler entre plusieurs logiciels lourds',
    description:
      'Exporter, recadrer, réimporter… une friction permanente qui transforme chaque présentation en corvée.',
  },
]

export function BeforeAfterSection() {
  const [mode, setMode] = useState<'after' | 'before'>('after')

  return (
    <section id="constat" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-3xl" data-aos="fade-up">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#C2410C] uppercase">
            <span className="font-mono text-[#D94A27]">01</span>
            <span className="h-px w-6 bg-[#D94A27]/40" />
            <span>Le constat</span>
          </div>
          <h2 className="font-display mt-4 text-3xl leading-[1.12] font-extrabold text-slate-950 sm:text-4xl lg:text-[2.75rem]">
            Vos idées méritent mieux que des slides figées qui endorment la salle.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Le problème n’est pas la qualité de votre discours. C’est le fossé entre le temps que vous
            passez sur vos présentations et le rendu banal que vous obtenez encore.
          </p>
        </div>

        {/* Asymmetric Split: Pain List + Interactive Comparison */}
        <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Left: Refined Vertical Pain List */}
          <div className="divide-y divide-slate-200/80 rounded-3xl border border-slate-200/80 bg-white px-6 py-2 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.12)] lg:col-span-5" data-aos="fade-right">
            {PAIN_POINTS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-4 py-5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF2EE] text-[#C2410C] ring-1 ring-[#D94A27]/15">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right: Interactive Before / After Visual Stage */}
          <div
            className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_18px_55px_-22px_rgba(15,23,42,0.16)] sm:p-6 lg:col-span-7"
            data-aos="fade-left"
            data-aos-delay="120"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-slate-950">
                  Même message, impact opposé
                </h3>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Basculez pour comparer le rendu instantanément.
                </p>
              </div>

              {/* Segmented Toggle — always single-line */}
              <div className="inline-flex shrink-0 self-start rounded-full border border-slate-200 bg-slate-100/90 p-1 sm:self-auto">
                <button
                  type="button"
                  onClick={() => setMode('before')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                    mode === 'before'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <XCircle className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>Slide classique</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('after')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                    mode === 'after'
                      ? 'bg-[#D94A27] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>Slide vivante</span>
                </button>
              </div>
            </div>

            <div className="mt-5">
              {mode === 'before' ? (
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-[#F3F4F6] p-5 sm:aspect-video sm:p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="h-1.5 w-20 bg-slate-300" />
                      <h4 className="mt-3 text-base font-bold text-slate-700 sm:text-xl">
                        Stratégie de croissance — T3
                      </h4>
                      <ul className="mt-3.5 space-y-2 text-xs text-slate-500 sm:mt-4 sm:space-y-2.5 sm:text-sm">
                        <li>• Objectif principal : augmenter la visibilité du projet</li>
                        <li>• Étape 1 : améliorer la présentation des résultats</li>
                        <li>• Étape 2 : aligner les équipes autour des priorités</li>
                        <li>• Étape 3 : suivre les indicateurs chaque trimestre</li>
                      </ul>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-300 pt-3 text-[11px] text-slate-400">
                      <span>2h30 de mise en forme manuelle</span>
                      <span>Attention moyenne : faible</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-slate-900 bg-black shadow-xl sm:aspect-video">
                  <img
                    src="/slides/slide-pitch.jpg"
                    alt="Slide PowerPoint ultra-dynamique avec image vivante"
                    className="animate-ken-burns-pan h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="animate-light-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

                  <div className="animate-slide-reveal absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-md">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#F06D4F]" />
                        Créé directement dans PowerPoint
                      </span>
                    </div>

                    <div className="max-w-md">
                      <p className="text-[10px] font-semibold tracking-widest text-amber-300 uppercase sm:text-xs">
                        Stratégie de croissance — T3
                      </p>
                      <h4 className="font-display mt-1.5 text-lg leading-snug font-extrabold text-white sm:text-3xl sm:leading-tight">
                        Une vision claire qui capte la salle instantanément.
                      </h4>
                      <p className="mt-2 hidden text-sm text-slate-200 sm:block">
                        Image vivante en mouvement et hiérarchie immédiate dès l’ouverture de la
                        diapositive.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] text-slate-300">
                      <span>Rendu ultra-dynamique</span>
                      <span className="font-semibold text-amber-300">
                        Attention captée en &lt; 3 s
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
