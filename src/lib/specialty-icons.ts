/**
 * Maps medical specialty or procedure labels to custom PNG icons
 * served from public/icons/
 */
export function getSpecialtyIconPath(label: string): string | null {
  const s = (label || '').toLowerCase()
  if (s.includes('bariatric') || s.includes('weight')) return '/icons/Icon%20Bariatric.png'
  if (s.includes('onco') || s.includes('cancer') || s.includes('chemo') || s.includes('mastectomy')) return '/icons/Icon%20Cancer.png'
  if (s.includes('cosmetic') || s.includes('plastic') || s.includes('aesthetic') || s.includes('rhinoplasty')) return '/icons/Icon%20Cosmetic.png'
  if (s.includes('ivf') || s.includes('fertil') || s.includes('gyne')) return '/icons/Icon%20IVF.png'
  if (s.includes('ophth') || s.includes('eye') || s.includes('cataract') || s.includes('lasik')) return '/icons/Icon%20Opthalmology.png'
  if (s.includes('transplant') || s.includes('bmt') || s.includes('organ') || s.includes('marrow')) return '/icons/Icon%20Organ%20Transplant.png'
  if (s.includes('spine') || s.includes('disc') || s.includes('cervical') || s.includes('lumbar') || s.includes('scoliosis')) return '/icons/Icon%20Spine.png'
  if (s.includes('ortho') || s.includes('joint') || s.includes('knee') || s.includes('hip') || s.includes('acl')) return '/icons/Icon%20Ortho.png'
  if (s.includes('cardio') || s.includes('heart') || s.includes('cabg') || s.includes('angio') || s.includes('stent') || s.includes('carotid') || s.includes('coronary') || s.includes('asd') || s.includes('vsd')) return '/icons/Icon%20Cardiology.svg'
  if (s.includes('neuro') || s.includes('brain') || s.includes('aneurysm') || s.includes('craniotomy')) return '/icons/Icon%20Neurology.svg'
  return null
}
