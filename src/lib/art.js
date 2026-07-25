/**
 * Generated product drawings.
 *
 * We have no product photography and the client will supply it later. Rather than shipping grey
 * boxes, every product draws itself from its own specification record: profile, mass, material,
 * thread and pack are all real fields, so the drawing is accurate to the data rather than
 * decorative.
 *
 * `artFor(product, tier)` is a pure function of the product record. Three tiers, because the same
 * drawing does not work at three sizes:
 *
 *   A  plate   >= 360px   full section with dimension lines and labels
 *   B  card    120-360px  the CLIP REGION ONLY, cropped so silhouettes are distinguishable,
 *                         and containing zero <text> nodes - labels live in HTML beneath
 *   C  row     <= 64px    not a drawing at all: a mass bar plus the profile letter
 *
 * Tier B is the important one. The obvious approach - draw the whole assembly, scale it down -
 * makes all six clip profiles render as the same grey smudge and degrades any in-SVG label to
 * illegible 4px noise. Cropping to the clip and evicting the text fixes both.
 *
 * Nothing here invents a claim. There is no "SCALE 2:1": the glyphs are proportional, not scaled,
 * and a tradesperson who measured one would find it wrong.
 */

const MATERIAL_TONE = {
  Lead: { fill: '#8f8f98', hatch: '#b9b9c2', name: 'Pb' },
  Zinc: { fill: '#a8adb4', hatch: '#cdd2d8', name: 'Zn' },
  Steel: { fill: '#7e8794', hatch: '#a7b1bd', name: 'Fe' },
}
const GROUND = '#0c0c0f'
const RIM = '#4a4d55'
const RIM_HATCH = '#6d7079'
const DIM = '#e8483f'
const LABEL = '#a8abb3'

/**
 * Clip-profile geometry. Each profile is a different rim-flange hook shape, which is the whole
 * reason six of them exist, so each gets genuinely different geometry rather than a tweak.
 * Values are in viewBox units against a 120-unit-tall frame.
 */
const PROFILES = {
  Standard: { lip: 15, hook: 13, throat: 7.5, tip: 4, tilt: 0 },
  AW: { lip: 22, hook: 9, throat: 5.0, tip: 8, tilt: -6 },
  MC: { lip: 12, hook: 16, throat: 9.0, tip: 3, tilt: 4 },
  T: { lip: 19, hook: 11, throat: 6.5, tip: 11, tilt: 0, tee: true },
  FN: { lip: 26, hook: 8, throat: 4.2, tip: 5, tilt: -10 },
  IAW: { lip: 20, hook: 19, throat: 5.5, tip: 6, tilt: 2 },
}

const esc = (s) => String(s ?? '').replace(/[<>&]/g, '')

/** Body length from mass. Computed so the smallest and largest in a series differ by >= 3x. */
function bodyLength(grams, { min = 26, max = 96 } = {}) {
  const g = Math.max(3, Math.min(90, Number(grams) || 12))
  const norm = (g - 3) / (90 - 3)
  return min + Math.pow(norm, 0.72) * (max - min)
}

function hatchDefs(id, color, angle = 45) {
  return `<pattern id="${id}" width="7" height="7" patternTransform="rotate(${angle})" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="7" stroke="${color}" stroke-width="1.1" opacity="0.55"/>
  </pattern>`
}

/* ------------------------------------------------------------------ clip-on */

function clipOnPath(profile, len, coated) {
  const p = PROFILES[profile] || PROFILES.Standard
  const baseY = 74
  const x0 = 34
  const top = baseY - p.throat - 9
  // Hook wraps up over the rim flange, then the body runs out to the right.
  const d = [
    `M ${x0} ${baseY}`,
    `L ${x0 - p.hook} ${baseY - 2}`,
    `L ${x0 - p.hook - 2} ${top + p.tip}`,
    `L ${x0 - p.hook + 5} ${top}`,
    `L ${x0 + p.lip} ${top + p.tilt * 0.4}`,
    `L ${x0 + len} ${top + 5 + p.tilt * 0.5}`,
    `Q ${x0 + len + 8} ${baseY - 10} ${x0 + len} ${baseY - 3}`,
    `L ${x0 + 4} ${baseY + 2}`,
    'Z',
  ].join(' ')
  return { d, baseY, top, x0, strokeWidth: coated ? 2 : 1.2 }
}

function clipOnArt(product, tier) {
  const tone = MATERIAL_TONE[product.material] || MATERIAL_TONE.Steel
  const coated = !!product.coated
  const len = bodyLength(product.grams ?? (product.sizeValue || 1) * 28)
  const { d, baseY, top, x0, strokeWidth } = clipOnPath(product.clipProfile, len, coated)
  const mh = `mh-${product.sku.replace(/[^a-z0-9]/gi, '')}`
  const rh = `rh-${product.sku.replace(/[^a-z0-9]/gi, '')}`

  const rim = `
    <path d="M 0 ${baseY} L ${x0 - 4} ${baseY} L ${x0 - 4} ${top - 6} L ${x0 - 14} ${top - 6} L ${x0 - 14} ${baseY + 34} L 0 ${baseY + 34} Z"
          fill="url(#${rh})" stroke="${RIM_HATCH}" stroke-width="1"/>`

  const body = `
    <path d="${d}" fill="url(#${mh})" stroke="${tone.hatch}" stroke-width="${strokeWidth}"
          stroke-linejoin="round"/>`

  if (tier === 'B') {
    // Clip region only, tightened so the silhouette fills the frame and the six read differently.
    return `<svg viewBox="18 34 66 66" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs>${hatchDefs(mh, tone.hatch)}${hatchDefs(rh, RIM_HATCH, -45)}</defs>
      <rect x="0" y="0" width="200" height="200" fill="${GROUND}"/>
      ${rim}${body}
    </svg>`
  }

  return `<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Section drawing of ${esc(product.name)}">
    <defs>${hatchDefs(mh, tone.hatch)}${hatchDefs(rh, RIM_HATCH, -45)}</defs>
    <rect x="0" y="0" width="200" height="168" fill="${GROUND}"/>
    <g transform="translate(6 18) scale(1.28)">
    ${rim}${body}
    <line x1="${x0}" y1="${baseY + 16}" x2="${x0 + len}" y2="${baseY + 16}" stroke="${DIM}" stroke-width="1"/>
    <line x1="${x0}" y1="${baseY + 12}" x2="${x0}" y2="${baseY + 20}" stroke="${DIM}" stroke-width="1"/>
    <line x1="${x0 + len}" y1="${baseY + 12}" x2="${x0 + len}" y2="${baseY + 20}" stroke="${DIM}" stroke-width="1"/>
    <text x="${x0 + len / 2}" y="${baseY + 29}" fill="${DIM}" font-size="9"
          font-family="ui-monospace, monospace" text-anchor="middle">${esc(product.sizeLabel)}</text>
    </g>
    <text x="7" y="13" fill="${LABEL}" font-size="7.5" font-family="ui-monospace, monospace"
          letter-spacing="0.6">RIM FLANGE</text>
    <text x="193" y="13" fill="${LABEL}" font-size="7.5" font-family="ui-monospace, monospace"
          letter-spacing="0.6" text-anchor="end">${esc(product.clipProfile)} CLIP</text>
  </svg>`
}

/* ------------------------------------------------------------------ adhesive */

function adhesiveArt(product, tier) {
  const tone =
    product.color === 'Black' ? '#26272b' : product.color === 'Silver' ? '#b9bec6' : '#8d9199'
  const tape = product.tape?.includes('White') ? '#e9e7e0' : product.tape?.includes('Norton') ? '#1f3f73' : '#2f6fb5'
  const low = product.profile === 'Low Profile'
  const h = low ? 13 : 19
  const count = tier === 'B' ? 5 : 9
  const w = 17
  const x0 = 20
  const y = 62

  const segs = Array.from({ length: count }, (_, i) =>
    `<rect x="${x0 + i * (w + 1.5)}" y="${y - h}" width="${w}" height="${h}" rx="1.5"
       fill="${tone}" stroke="${tone}" stroke-width="0.8"/>`
  ).join('')

  const backing = `<rect x="${x0 - 4}" y="${y}" width="${count * (w + 1.5) + 8}" height="6" rx="1"
      fill="${tape}" opacity="0.9"/>`

  if (tier === 'B') {
    return `<svg viewBox="10 36 ${count * (w + 1.5) + 20} ${count * (w + 1.5) + 20}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect x="0" y="0" width="300" height="300" fill="${GROUND}"/>${segs}${backing}
    </svg>`
  }

  return `<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Drawing of ${esc(product.name)}">
    <rect x="0" y="0" width="200" height="168" fill="${GROUND}"/>
    ${segs}${backing}
    <text x="6" y="18" fill="${LABEL}" font-size="7.5" font-family="ui-monospace, monospace">
      ${esc(low ? 'LOW PROFILE' : 'STANDARD PROFILE')}</text>
    <text x="194" y="18" fill="${LABEL}" font-size="7.5" font-family="ui-monospace, monospace" text-anchor="end">
      ${esc(product.tape || '')}</text>
    <text x="${x0}" y="${y + 22}" fill="${DIM}" font-size="9" font-family="ui-monospace, monospace">
      ${esc(product.sizeLabel)} SEGMENTS</text>
  </svg>`
}

/* ------------------------------------------------------------------ valves */

function valveArt(product, tier) {
  const isTpms = product.subcategory === 'tpms'
  // TR number encodes stem length in the trade: higher numbers are longer stems.
  const n = parseInt(String(product.sku).replace(/\D/g, ''), 10) || 413
  const stem = 26 + Math.min(46, ((n % 100) / 100) * 46)
  const cx = 100
  const baseY = 96
  const body = `
    <rect x="${cx - 6}" y="${baseY - stem}" width="12" height="${stem}" rx="3" fill="#2b2d33" stroke="#585c66" stroke-width="1"/>
    <rect x="${cx - 12}" y="${baseY - 8}" width="24" height="10" rx="3" fill="#3a3d45" stroke="#585c66" stroke-width="1"/>
    <rect x="${cx - 5}" y="${baseY - stem - 8}" width="10" height="9" rx="2" fill="#b08d3a" stroke="#d8b45c" stroke-width="1"/>`
  const sensor = isTpms
    ? `<rect x="${cx + 8}" y="${baseY - 14}" width="34" height="17" rx="3" fill="#1f2126" stroke="#585c66" stroke-width="1"/>`
    : ''

  if (tier === 'B') {
    return `<svg viewBox="${cx - 34} ${baseY - stem - 16} 68 68" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect x="0" y="0" width="300" height="300" fill="${GROUND}"/>${body}${sensor}
    </svg>`
  }
  return `<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Drawing of ${esc(product.name)}">
    <rect x="0" y="0" width="200" height="168" fill="${GROUND}"/>
    <line x1="30" y1="${baseY + 2}" x2="170" y2="${baseY + 2}" stroke="${RIM_HATCH}" stroke-width="2"/>
    ${body}${sensor}
    <text x="6" y="18" fill="${LABEL}" font-size="7.5" font-family="ui-monospace, monospace">
      ${esc(isTpms ? 'TPMS VALVE' : 'TIRE VALVE')}</text>
    <text x="194" y="18" fill="${LABEL}" font-size="7.5" font-family="ui-monospace, monospace" text-anchor="end">
      ${esc(product.sku)}</text>
  </svg>`
}

/* ------------------------------------------------------------------ lug nuts */

function lugNutArt(product, tier) {
  // Where hex or thread is null the record cannot support a drawing. Returning null falls the slot
  // through to the branded empty state rather than drawing a generic hexagon and implying a fitment
  // the data does not actually specify.
  if (!product.hex || !product.thread) return null

  const acrossFlats = parseFloat(product.hex) || 19
  const r = 16 + (acrossFlats - 16) * 2.4
  const cx = 100
  const cy = 62
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30)
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  const bore = parseFloat(String(product.thread).split('x')[0]) || 12

  const shape = `
    <polygon points="${pts}" fill="#6f7681" stroke="#9aa2ae" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${cy}" r="${bore * 0.62}" fill="${GROUND}" stroke="#9aa2ae" stroke-width="1.2"/>`

  if (tier === 'B') {
    const pad = r + 8
    return `<svg viewBox="${cx - pad} ${cy - pad} ${pad * 2} ${pad * 2}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect x="0" y="0" width="300" height="300" fill="${GROUND}"/>${shape}
    </svg>`
  }
  return `<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Drawing of ${esc(product.name)}">
    <rect x="0" y="0" width="200" height="168" fill="${GROUND}"/>
    ${shape}
    <line x1="${cx - r}" y1="${cy + r + 14}" x2="${cx + r}" y2="${cy + r + 14}" stroke="${DIM}" stroke-width="1"/>
    <text x="${cx}" y="${cy + r + 27}" fill="${DIM}" font-size="9" font-family="ui-monospace, monospace"
          text-anchor="middle">${esc(product.hex)} HEX</text>
    <text x="194" y="18" fill="${LABEL}" font-size="7.5" font-family="ui-monospace, monospace" text-anchor="end">
      ${esc(product.thread)}</text>
  </svg>`
}

/* ------------------------------------------------------------------ tier C */

export function massBar(product) {
  const g = Number(product.grams) || 0
  const pct = Math.max(8, Math.min(100, (g / 90) * 100))
  const tone = MATERIAL_TONE[product.material]?.fill || '#7e8794'
  return `<svg viewBox="0 0 48 12" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <rect x="0" y="4" width="48" height="4" fill="#e2e1dc"/>
    <rect x="0" y="3" width="${(pct / 100) * 48}" height="6" fill="${tone}"/>
  </svg>`
}

/* ------------------------------------------------------------------ entry point */

export function artFor(product, tier = 'A') {
  if (!product) return null
  switch (product.category) {
    case 'clip-on-wheel-weights':
      return clipOnArt(product, tier)
    case 'adhesive-wheel-weights':
      return adhesiveArt(product, tier)
    case 'tpms-and-valves':
      return valveArt(product, tier)
    case 'lug-nuts':
      return lugNutArt(product, tier)
    default:
      return null
  }
}

export function plateCaption(product, tier) {
  if (tier === 'photo') return product.name
  if (product.category === 'clip-on-wheel-weights') return `SECTION · ${product.clipProfile} CLIP-ON`
  if (product.category === 'adhesive-wheel-weights') return `${product.profile || 'ADHESIVE'} SEGMENTS`
  if (product.category === 'tpms-and-valves') return product.subcategory === 'tpms' ? 'TPMS VALVE' : 'TIRE VALVE'
  return 'LUG NUT'
}

export function plateSpecs(product) {
  return [
    product.material && `MATERIAL ${product.material.toUpperCase()}`,
    product.coating && `FINISH ${product.coating.toUpperCase()}`,
    product.hex && `HEX ${product.hex}`,
    product.thread && `THREAD ${product.thread}`,
    product.packQty && `PACK ${product.packQty} ${product.packUnit === 'strips' ? 'STRIPS' : 'PCS'} / ${product.uom === 'piece' ? 'BAG' : product.packUnit === 'roll' ? 'ROLL' : 'BOX'}`,
  ].filter(Boolean)
}
