export const META_PIXEL_ID = '1512385756698986'
export const SASPAY_CHECKOUT_URL = 'https://link.saspay.me/r2amgesqbly'
export const OFFER_VALUE_XOF = 25000

type FbqCommand = 'init' | 'track' | 'trackCustom'

interface FbqFunction {
  (command: FbqCommand, eventOrPixelId: string, params?: Record<string, unknown>): void
}

declare global {
  interface Window {
    fbq?: FbqFunction
  }
}

let viewContentTracked = false
let videoPlayTracked = false
let isRedirecting = false

export function trackViewContent(source = 'offer_section'): void {
  if (viewContentTracked || typeof window === 'undefined') return
  viewContentTracked = true

  window.fbq?.('track', 'ViewContent', {
    content_name: 'PowerAI',
    content_category: 'Formation PowerPoint',
    content_type: 'product',
    value: OFFER_VALUE_XOF,
    currency: 'XOF',
    source,
  })
}

export function trackVideoPlay(): void {
  if (videoPlayTracked || typeof window === 'undefined') return
  videoPlayTracked = true

  window.fbq?.('trackCustom', 'PlayPresentationVideo', {
    content_name: 'PowerAI',
    content_category: 'Formation PowerPoint',
  })
}

export function goToCheckout(source = 'cta'): void {
  if (typeof window === 'undefined' || isRedirecting) return
  isRedirecting = true

  window.fbq?.('track', 'InitiateCheckout', {
    content_name: 'PowerAI',
    content_category: 'Formation PowerPoint',
    content_type: 'product',
    value: OFFER_VALUE_XOF,
    currency: 'XOF',
    num_items: 1,
    source,
  })

  // Allow the Meta Pixel request to dispatch before navigating away
  window.setTimeout(() => {
    window.location.href = SASPAY_CHECKOUT_URL
    window.setTimeout(() => {
      isRedirecting = false
    }, 1000)
  }, 180)
}
