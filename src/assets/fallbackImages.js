// Bespoke SVG data-URI fallbacks matching Landora Estates palette
// Used automatically by SafeImage if any external photography fails to load

const makeSvgDataUri = (svg) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;

export const FALLBACK_LAND_IMAGE = makeSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" fill="none">
  <rect width="800" height="520" fill="#1B4332"/>
  <path d="M0 360 Q200 300 420 350 T800 320 L800 520 L0 520 Z" fill="#2D6A4F"/>
  <path d="M0 410 Q240 370 500 410 T800 390 L800 520 L0 520 Z" fill="#143326"/>
  <circle cx="620" cy="120" r="46" fill="#C5A059" fill-opacity="0.25"/>
  <circle cx="620" cy="120" r="26" fill="#C5A059" fill-opacity="0.55"/>
  <rect x="90" y="210" width="210" height="120" rx="6" fill="#F4EFE6" fill-opacity="0.14" stroke="#C5A059" stroke-width="1.5"/>
  <path d="M130 290 L130 245 L195 215 L260 245 L260 290" stroke="#F4EFE6" stroke-width="2" fill="none"/>
  <text x="90" y="170" fill="#E6D3A3" font-family="Georgia, serif" font-size="24" letter-spacing="3">LANDORA ESTATES</text>
  <text x="90" y="196" fill="#FAF9F6" fill-opacity="0.7" font-family="sans-serif" font-size="13">MASTER-PLANNED LAND PARCEL</text>
</svg>
`);

export const FALLBACK_PROJECT_IMAGE = makeSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" fill="none">
  <rect width="800" height="520" fill="#F4EFE6"/>
  <rect x="40" y="40" width="720" height="440" rx="10" fill="#1B4332"/>
  <path d="M40 370 L760 290 L760 480 L40 480 Z" fill="#23533F"/>
  <rect x="120" y="190" width="160" height="140" rx="4" stroke="#C5A059" stroke-width="1.5" fill="#143326"/>
  <rect x="310" y="150" width="180" height="180" rx="4" stroke="#E8DFD1" stroke-width="1.5" fill="#2D6A4F" fill-opacity="0.4"/>
  <rect x="520" y="210" width="160" height="120" rx="4" stroke="#C5A059" stroke-width="1.5" fill="#143326"/>
  <text x="120" y="110" fill="#E6D3A3" font-family="Georgia, serif" font-size="26" letter-spacing="4">LANDORA MASTERPLAN</text>
  <text x="120" y="136" fill="#F4EFE6" fill-opacity="0.75" font-family="sans-serif" font-size="13">DEVELOPMENT OVERVIEW</text>
</svg>
`);

export const FALLBACK_AVATAR = makeSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <rect width="120" height="120" rx="60" fill="#1B4332"/>
  <circle cx="60" cy="46" r="18" fill="#E8DFD1"/>
  <path d="M26 102 C28 80 42 72 60 72 C78 72 92 80 94 102" fill="#C5A059"/>
</svg>
`);
