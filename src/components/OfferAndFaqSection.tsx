import { useState } from 'react'
import { ArrowUpRight, Check, ShieldCheck, Sparkles, ChevronDown, Zap } from 'lucide-react'

interface OfferAndFaqSectionProps {
  onOpenCheckout: () => void
}

const TRANSFORMATION_POINTS = [
  'Exploiter une IA directement dans votre interface PowerPoint',
  'Créer des présentations ultra-dynamiques avec des images vivantes',
  'Obtenir un effet « waouh » dès la première slide, sans compétence en graphisme',
  'Gagner des heures sur chaque présentation tout en captant l’attention',
  'Accès immédiat et fluide, pensé pour les débutants complets',
]

const FAQS = [
  {
    q: 'Faut-il avoir des compétences en graphisme ou en montage vidéo ?',
    a: 'Non, absolument aucune. La méthode a été pensée pour les débutants complets : vous suivez simplement la démarche pour transformer vos diapositives en présentations vivantes.',
  },
  {
    q: 'Tout se passe-t-il réellement dans mon interface PowerPoint ?',
    a: 'Oui. C’est précisément ce qui rend cette approche si rapide et naturelle : plus besoin de jongler entre plusieurs logiciels externes pour animer vos visuels et dynamiser vos slides.',
  },
  {
    q: 'Combien de temps faut-il pour voir un premier résultat ?',
    a: 'Dès votre accès, vous découvrez la méthode et pouvez commencer immédiatement à créer vos premières présentations ultra-dynamiques avec des images vivantes.',
  },
  {
    q: 'Pour quel type de présentations est-ce adapté ?',
    a: 'Présentations clients, pitchs, conférences, réunions d’équipe, soutenances ou formations : dès que vous voulez capter l’attention et vous démarquer immédiatement.',
  },
]

export function OfferAndFaqSection({ onOpenCheckout }: OfferAndFaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <section id="offre" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        {/* Sculpted Luxury Offer Card */}
        <div
          data-aos="zoom-in-up"
          className="bg-editorial-grid relative overflow-hidden rounded-[28px] border border-slate-900/15 bg-[#0B0D14] p-7 text-white shadow-[0_32px_95px_-24px_rgba(11,13,20,0.55)] sm:p-12 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#D94A27]/30 blur-[100px]"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-amber-300 uppercase">
                <span className="font-mono text-[#F06D4F]">05</span>
                <span className="h-px w-6 bg-[#F06D4F]/50" />
                <span>Accès immédiat</span>
              </div>

              <h2 className="font-display mt-4 text-3xl leading-[1.1] font-extrabold sm:text-4xl">
                Passez aux PowerPoint ultra-dynamiques dès aujourd’hui.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Découvrez comment exploiter cette IA directement dans votre interface PowerPoint
                pour créer des présentations aux images vivantes qui marquent les esprits.
              </p>

              <ul className="mt-7 space-y-3.5">
                {TRANSFORMATION_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-slate-200 sm:text-[15px]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D94A27]/25 text-[#F06D4F]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Box */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-200 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#F06D4F]" />
                  Accès PowerAI
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <Zap className="h-3 w-3" />
                  Instantané
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight text-white">
                  49 €
                </span>
                <span className="text-sm text-slate-400">paiement unique</span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                Accès immédiat à la méthode dès validation. Tunnel simple et accessible aux
                débutants complets.
              </p>

              <button
                type="button"
                onClick={onOpenCheckout}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D94A27] to-[#EA653B] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_34px_-8px_rgba(217,74,39,0.75)] ring-1 ring-white/15 transition hover:brightness-110 active:scale-[0.99] sm:text-base"
              >
                <span>Je veux découvrir la méthode</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Commande fluide et paiement sécurisé</span>
              </div>
            </div>
          </div>
        </div>

        {/* Curiosity-Safe FAQ */}
        <div className="mx-auto mt-20 max-w-3xl" data-aos="fade-up">
          <h3 className="font-display text-center text-2xl font-extrabold text-slate-950 sm:text-3xl">
            Questions fréquentes
          </h3>

          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm font-bold text-slate-950 sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D94A27]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 sm:px-6">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
