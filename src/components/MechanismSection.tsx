import { Sparkles, Lock, Zap, MonitorPlay, ArrowUpRight } from 'lucide-react'

interface MechanismSectionProps {
  onOpenCheckout: () => void
}

const PILLARS = [
  {
    num: '01',
    icon: MonitorPlay,
    title: 'Directement dans votre interface PowerPoint',
    description:
      'Vous restez là où vous construisez déjà vos diapositives. Plus besoin de multiplier les logiciels ni d’exporter vos visuels dans tous les sens.',
  },
  {
    num: '02',
    icon: Sparkles,
    title: 'Des images vivantes qui donnent du relief',
    description:
      'Fini les visuels plats et sans vie. Vos slides respirent, bougent avec finesse et captent instantanément l’attention de votre public.',
  },
  {
    num: '03',
    icon: Zap,
    title: 'Simplicité radicale et effet « waouh »',
    description:
      'Conçu pour obtenir un rendu spectaculaire en une fraction du temps habituel, sans aucune compétence technique ou graphique préalable.',
  },
]

export function MechanismSection({ onOpenCheckout }: MechanismSectionProps) {
  return (
    <section
      id="methode"
      className="bg-editorial-grid relative overflow-hidden bg-[#0A0C12] py-20 text-white sm:py-28 lg:py-32"
    >
      {/* Top & bottom subtle hairline dividers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#D94A27]/18 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative & Curiosity Hook */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-amber-300 uppercase">
              <span className="font-mono text-[#F06D4F]">02</span>
              <span className="h-px w-6 bg-[#F06D4F]/50" />
              <span>Le mécanisme</span>
            </div>

            <h2 className="font-display mt-4 text-3xl leading-[1.1] font-extrabold text-white sm:text-4xl lg:text-[2.7rem]">
              Une IA exploitée{' '}
              <span className="bg-gradient-to-r from-[#F06D4F] via-amber-300 to-[#F06D4F] bg-clip-text text-transparent">
                directement dans votre interface PowerPoint.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              La plupart des utilisateurs pensent encore qu’il faut des logiciels complexes ou un
              graphiste pour créer des diapositives vivantes qui sortent du lot.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-400">
              En réalité, une approche encore très peu connue permet d’activer cette IA{' '}
              <strong className="font-semibold text-white">sans jamais quitter PowerPoint</strong>.
              Vos présentations prennent vie directement sous vos yeux — au point que votre audience
              vous demandera systématiquement :{' '}
              <em className="text-amber-200">« Comment avez-vous réussi à faire ça dans PowerPoint ? »</em>
            </p>

            {/* Mystery Callout */}
            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D94A27]/20 text-[#F06D4F]">
                  <Lock className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-slate-300">
                  <strong className="font-semibold text-white">
                    Le secret reste volontairement préservé ici.
                  </strong>{' '}
                  Toute la méthode et la mise en pratique directe dans PowerPoint vous sont révélées
                  dès votre accès.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenCheckout}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-7 py-4 text-sm font-bold text-white shadow-[0_14px_38px_-10px_rgba(217,74,39,0.75)] ring-1 ring-white/15 transition hover:brightness-110 active:scale-[0.99] sm:w-auto sm:text-base"
              >
                <span>Je veux découvrir la méthode</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right Sculpted Glass Pillars */}
          <div className="space-y-4 lg:col-span-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  data-aos="fade-left"
                  data-aos-delay={idx * 110}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-md transition duration-300 hover:border-[#F06D4F]/45 hover:bg-white/[0.06]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D94A27] to-amber-500 text-white shadow-lg shadow-[#D94A27]/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#F06D4F]">
                          {pillar.num}
                        </span>
                        <span className="h-px w-4 bg-white/20" />
                        <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                          Pilier clé
                        </span>
                      </div>
                      <h3 className="font-display mt-1.5 text-lg font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
