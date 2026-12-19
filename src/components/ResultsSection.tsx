import { Sparkles, Clock, Eye, Palette, Award } from 'lucide-react'

export function ResultsSection() {
  return (
    <section id="resultats" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center" data-aos="fade-up">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#C2410C] uppercase">
            <span className="font-mono text-[#D94A27]">03</span>
            <span className="h-px w-6 bg-[#D94A27]/40" />
            <span>Résultats attendus</span>
          </div>
          <h2 className="font-display mt-4 text-3xl leading-[1.12] font-extrabold text-slate-950 sm:text-4xl lg:text-[2.75rem]">
            Une transformation visible dès votre prochaine présentation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Uniquement des bénéfices concrets pour élever instantanément le niveau de vos slides, sans
            complexité inutile.
          </p>
        </div>

        {/* Modern Editorial Bento Grid */}
        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
          {/* Featured Hero Benefit Card */}
          <div
            data-aos="fade-up"
            className="relative overflow-hidden rounded-3xl bg-[#0F1118] p-7 text-white shadow-[0_24px_65px_-22px_rgba(15,17,24,0.6)] sm:p-9 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#D94A27]/30 blur-[80px]"
            />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D94A27] to-amber-500 text-white shadow-lg">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[11px] font-semibold tracking-[0.16em] text-amber-300 uppercase">
                  Transformation centrale
                </span>
                <h3 className="font-display mt-2 text-2xl leading-tight font-extrabold sm:text-3xl">
                  Créer des PowerPoint ultra-dynamiques avec des images vivantes
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Transformez n’importe quel sujet en une présentation vivante, fluide et moderne qui
                  surclasse immédiatement les diapositives classiques — directement dans votre
                  interface PowerPoint.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Highlight Card */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:border-[#D94A27]/35 hover:shadow-lg sm:p-9 lg:col-span-5"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDF2EE] text-[#C2410C] ring-1 ring-[#D94A27]/15">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
                Capter l’attention dès les premières secondes
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Votre audience lève les yeux dès l’ouverture de votre présentation et reste pleinement
                connectée à votre discours jusqu’au bout.
              </p>
            </div>
          </div>

          {/* Bottom 3 Balanced Cards */}
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:border-[#D94A27]/35 hover:shadow-lg lg:col-span-4"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF2EE] text-[#C2410C]">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="font-display mt-5 text-lg font-bold text-slate-950">
              Gagner un temps précieux
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Fini les soirées passées à aligner des blocs et chercher des images fades : vous
              obtenez un résultat supérieur en beaucoup moins de temps.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="220"
            className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:border-[#D94A27]/35 hover:shadow-lg lg:col-span-4"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF2EE] text-[#C2410C]">
              <Palette className="h-5 w-5" />
            </div>
            <h3 className="font-display mt-5 text-lg font-bold text-slate-950">
              Même sans compétence en graphisme
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Pas besoin d’être designer. La méthode est pensée pour être immédiatement accessible
              aux débutants complets.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="290"
            className="rounded-3xl border border-[#D94A27]/20 bg-gradient-to-br from-[#FDF4F0] to-amber-50/60 p-7 shadow-sm transition hover:border-[#D94A27]/40 hover:shadow-lg lg:col-span-4"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#D94A27] text-white shadow-md shadow-[#D94A27]/25">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="font-display mt-5 text-lg font-bold text-slate-950">
              Un effet « waouh » en toute situation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Réunion client, conférence, pitch investisseur ou soutenance : vos slides renforcent
              instantanément votre crédibilité.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
