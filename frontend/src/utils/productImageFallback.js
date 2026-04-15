function escapeSvgText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getProductFallbackImage(name = 'Produkt') {
  const safeName = escapeSvgText(name);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f3f4f6" />
          <stop offset="100%" stop-color="#dbeafe" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bg)" rx="32" />
      <g fill="none" stroke="#2563eb" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
        <path d="M210 358c42-21 88-52 138-95 39-33 83-48 144-48 39 0 73 8 99 20" />
        <path d="M202 378h398" />
        <path d="M247 409c0 27-20 49-45 49s-45-22-45-49 20-49 45-49 45 22 45 49Z" />
        <path d="M638 409c0 27-20 49-45 49s-45-22-45-49 20-49 45-49 45 22 45 49Z" />
      </g>
      <text x="400" y="505" text-anchor="middle" font-family="Arial, sans-serif" font-size="38" font-weight="700" fill="#111827">
        ${safeName}
      </text>
      <text x="400" y="550" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#4b5563">
        Bild kunde inte laddas
      </text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

