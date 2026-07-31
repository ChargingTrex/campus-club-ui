// Self-contained SVG placeholder "photos" for the carousel demo — no
// external network requests, so the showcase works offline/reproducibly.

const COLORS = ['#3b6af5', '#f77f0e', '#218a5e', '#a21caf', '#0e7490'];

function placeholder(label, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400">
    <rect width="100%" height="100%" fill="${color}"/>
    <text x="50%" y="50%" font-family="sans-serif" font-size="32" fill="white" text-anchor="middle" dominant-baseline="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DEMO_IMAGES = COLORS.map((color, i) => ({
  src: placeholder(`Photo ${i + 1}`, color),
  alt: `Placeholder event photo ${i + 1}`,
  caption: `Sample caption ${i + 1}`,
}));
