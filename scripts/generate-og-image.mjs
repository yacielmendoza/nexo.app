// Generates public/og.png (1200×630) — the social share card.
// Run: node scripts/generate-og-image.mjs
import sharp from "sharp";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6D5CFF"/>
      <stop offset="1" stop-color="#00D4FF"/>
    </linearGradient>
    <radialGradient id="halo" cx="0.75" cy="0.2" r="0.9">
      <stop offset="0" stop-color="#6D5CFF" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#6D5CFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0A0E1A"/>
      <stop offset="1" stop-color="#07090F"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#halo)"/>

  <!-- mark -->
  <g transform="translate(92,88)">
    <rect width="88" height="88" rx="19" fill="#111627" stroke="#273052" stroke-width="2"/>
    <g stroke="url(#brand)" stroke-width="6.2" stroke-linecap="round" fill="none" transform="scale(1.375)">
      <line x1="20" y1="46" x2="20" y2="18"/>
      <line x1="20" y1="18" x2="44" y2="46"/>
      <line x1="44" y1="46" x2="44" y2="18"/>
    </g>
    <circle cx="27.5" cy="24.7" r="6.9" fill="#6D5CFF"/>
    <circle cx="27.5" cy="63.2" r="6.9" fill="#8D7FFF"/>
    <circle cx="60.5" cy="24.7" r="6.9" fill="#4EE1FF"/>
    <circle cx="60.5" cy="63.2" r="6.9" fill="#00D4FF"/>
  </g>
  <text x="208" y="150" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-weight="700" letter-spacing="-1.5">
    <tspan font-size="52" fill="#F2F3F8">Nexoz </tspan>
    <tspan font-size="42" font-weight="500" fill="#8B93AD">Studio</tspan>
  </text>

  <text x="92" y="330" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="72" font-weight="700" letter-spacing="-2" fill="#FFFFFF">Visuals that win customers.</text>
  <text x="92" y="420" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="72" font-weight="700" letter-spacing="-2" fill="url(#brand)">Delivered in days.</text>

  <text x="92" y="510" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="30" font-weight="400" fill="#B9BFD3">Ad creatives · Product photography · Branding · Social content</text>
  <text x="92" y="560" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="30" font-weight="600" fill="#8B93AD">studio.nexozdigital.com</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png()
  .toFile(new URL("../public/og.png", import.meta.url).pathname);
console.log("wrote public/og.png");
