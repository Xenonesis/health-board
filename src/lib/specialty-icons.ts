/**
 * Maps medical specialty or category labels to custom PNG icons
 * synced from mediserve/ into public/images/icons/
 */
export function getSpecialtyIconPath(label: string): string | null {
  const s = (label || '').toLowerCase()
  if (s.includes('bariatric') || s.includes('weight')) return '/images/icons/bariatric.png'
  if (s.includes('onco') || s.includes('cancer')) return '/images/icons/cancer.png'
  if (s.includes('cosmetic') || s.includes('plastic') || s.includes('aesthetic')) return '/images/icons/cosmetic.png'
  if (s.includes('ivf') || s.includes('fertil') || s.includes('gyne')) return '/images/icons/ivf.png'
  if (s.includes('ophth') || s.includes('eye')) return '/images/icons/opthalmology.png'
  if (s.includes('transplant') || s.includes('bmt') || s.includes('organ')) return '/images/icons/organ-transplant.png'
  if (s.includes('spine')) return '/images/icons/spine.png'
  if (s.includes('ortho') || s.includes('joint') || s.includes('knee') || s.includes('hip')) return '/images/icons/ortho.png'
  return null
}
