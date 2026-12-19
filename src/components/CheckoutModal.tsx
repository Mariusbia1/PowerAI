import { useState, type FormEvent } from 'react'
import { X, Lock, ShieldCheck, CheckCircle2, CreditCard, ArrowRight, Sparkles } from 'lucide-react'

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`
  }
  return digits
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [orderRef, setOrderRef] = useState('')

  if (!isOpen) return null

  const handleResetAndClose = () => {
    setStep('form')
    setError(null)
    onClose()
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (fullName.trim().length < 2) {
      setError('Veuillez indiquer votre prénom et nom.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide pour recevoir votre accès.')
      return
    }
    if (cardNumber.replace(/\s/g, '').length < 16) {
      setError('Veuillez saisir un numéro de carte valide (16 chiffres).')
      return
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError('Veuillez indiquer une date d’expiration au format MM/AA.')
      return
    }
    if (cvc.replace(/\D/g, '').length < 3) {
      setError('Veuillez indiquer un code de sécurité valide (3 chiffres).')
      return
    }

    setStep('processing')
    window.setTimeout(() => {
      const ref = `PPT-${Math.floor(100000 + Math.random() * 900000)}`
      setOrderRef(ref)
      setStep('success')
    }, 900)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#D24726] text-xs font-extrabold text-white">
              P
            </span>
            <span id="checkout-title">Accès à la méthode PowerAI</span>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Fermer la fenêtre de commande"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === 'form' && (
          <form onSubmit={handleSubmit} className="p-6 sm:p-7" noValidate>
            {/* Order Summary Pill */}
            <div className="rounded-2xl border border-[#D24726]/20 bg-[#FDF2EE] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    PowerAI — Formation PowerPoint
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Présentations ultra-dynamiques aux images vivantes, directement dans PowerPoint.
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-display text-lg font-extrabold whitespace-nowrap text-[#B7472A]">
                    25 000 FCFA
                  </div>
                  <div className="text-[11px] text-slate-500">Paiement unique</div>
                </div>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="checkout-name" className="block text-xs font-semibold text-slate-700">
                  Prénom et Nom
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex. Camille Laurent"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-semibold text-slate-700">
                  Adresse e-mail (pour votre accès immédiat)
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camille@exemple.fr"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/20 focus:outline-none"
                />
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <CreditCard className="h-3.5 w-3.5 text-[#D24726]" />
                    Paiement sécurisé par carte
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                    <Lock className="h-3 w-3" />
                    Chiffré SSL
                  </span>
                </div>

                <div className="mt-3 space-y-3">
                  <div>
                    <label htmlFor="checkout-card" className="sr-only">
                      Numéro de carte
                    </label>
                    <input
                      id="checkout-card"
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/20 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="checkout-expiry" className="sr-only">
                        Date d’expiration
                      </label>
                      <input
                        id="checkout-expiry"
                        type="text"
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/AA"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-cvc" className="sr-only">
                        Code CVC
                      </label>
                      <input
                        id="checkout-cvc"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="CVC"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/20 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D24726] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#D24726]/30 transition hover:bg-[#E05330]"
            >
              <span>Valider et accéder (25 000 FCFA)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Accès immédiat par e-mail après validation</span>
            </div>
          </form>
        )}

        {step === 'processing' && (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#D24726]/20 border-t-[#D24726]" />
            <p className="font-display mt-5 text-lg font-bold text-slate-900">
              Préparation de votre accès immédiat…
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Validation sécurisée en cours, ne fermez pas cette fenêtre.
            </p>
          </div>
        )}

        {step === 'success' && (
          <div className="px-6 py-10 text-center sm:px-8">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FDF2EE] px-3 py-1 text-xs font-semibold text-[#B7472A]">
              <Sparkles className="h-3.5 w-3.5" />
              Commande confirmée • {orderRef}
            </span>

            <h3 className="font-display mt-3 text-2xl font-extrabold text-slate-900">
              Bienvenue, {fullName.split(' ')[0]} !
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Votre accès à la méthode vient d’être envoyé à{' '}
              <strong className="font-semibold text-slate-900">{email}</strong>. Vous pouvez dès
              maintenant découvrir comment créer des PowerPoint ultra-dynamiques avec des images
              vivantes.
            </p>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-7 w-full rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Retourner sur la page
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
