// Generates the illustrative showcase images in public/work/ from inline SVG
// compositions. These are branded placeholder mockups — swap each file for a
// real client deliverable or AI generation as they're produced (same filename,
// 1600×1200). Run: node scripts/generate-work-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const W = 1600;
const H = 1200;

const defs = `
  <defs>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6D5CFF"/>
      <stop offset="1" stop-color="#00D4FF"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.35" r="0.75">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

const images = {
  "product-skincare.jpg": `
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 1600 1200">
    ${defs}
    <defs>
      <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2a2118"/><stop offset="1" stop-color="#16110b"/>
      </linearGradient>
      <linearGradient id="bottle" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c98a3b"/><stop offset="1" stop-color="#7a4d1c"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="1200" fill="url(#bg1)"/>
    <rect width="1600" height="1200" fill="url(#glow)"/>
    <ellipse cx="800" cy="985" rx="430" ry="52" fill="#000" opacity="0.45"/>
    <rect x="560" y="900" width="480" height="70" rx="14" fill="#3a2d1d"/>
    <rect x="672" y="430" width="256" height="490" rx="46" fill="url(#bottle)"/>
    <rect x="672" y="430" width="90" height="490" rx="46" fill="#ffffff" opacity="0.12"/>
    <rect x="742" y="330" width="116" height="120" rx="14" fill="#1d1710"/>
    <rect x="770" y="255" width="60" height="90" rx="12" fill="#c9a227"/>
    <rect x="712" y="560" width="176" height="220" rx="10" fill="#f4ead9" opacity="0.92"/>
    <rect x="742" y="600" width="116" height="12" rx="6" fill="#8a6b3f"/>
    <rect x="756" y="632" width="88" height="8" rx="4" fill="#b09468"/>
    <circle cx="420" cy="820" r="10" fill="#ffffff" opacity="0.25"/>
    <circle cx="1180" cy="760" r="16" fill="#ffffff" opacity="0.18"/>
    <circle cx="1120" cy="900" r="7" fill="#ffffff" opacity="0.3"/>
  </svg>`,

  "restaurant-dish.jpg": `
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 1600 1200">
    ${defs}
    <defs>
      <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#231512"/><stop offset="1" stop-color="#120a08"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="1200" fill="url(#bg2)"/>
    <rect width="1600" height="1200" fill="url(#glow)"/>
    <ellipse cx="800" cy="960" rx="520" ry="70" fill="#000" opacity="0.5"/>
    <ellipse cx="800" cy="930" rx="500" ry="90" fill="#e8e1d4"/>
    <ellipse cx="800" cy="915" rx="440" ry="75" fill="#f7f2e8"/>
    <path d="M 470 860 Q 800 700 1130 860 L 1110 890 Q 800 745 490 890 Z" fill="#d9a441" opacity="0"/>
    <path d="M 520 830 Q 800 690 1080 830 Q 1080 880 800 900 Q 520 880 520 830 Z" fill="#e8b64c"/>
    <path d="M 545 800 Q 560 840 620 815 Q 640 855 700 825 Q 730 865 800 830 Q 870 865 900 825 Q 960 855 980 815 Q 1040 840 1055 800 L 1055 830 Q 800 900 545 830 Z" fill="#f3c94f"/>
    <ellipse cx="800" cy="795" rx="265" ry="52" fill="#6d4226"/>
    <ellipse cx="800" cy="770" rx="272" ry="46" fill="#8a5430"/>
    <path d="M 540 760 Q 545 795 600 775 Q 620 805 675 785 Q 710 815 800 790 Q 890 815 925 785 Q 980 805 1000 775 Q 1055 795 1060 760 Z" fill="#3f7a34"/>
    <ellipse cx="800" cy="742" rx="255" ry="34" fill="#c23b2e"/>
    <path d="M 555 700 Q 800 560 1045 700 Q 1045 755 800 770 Q 555 755 555 700 Z" fill="#e8a952"/>
    <path d="M 555 700 Q 800 560 1045 700 Q 1045 725 1020 730 Q 800 610 580 730 Q 555 725 555 700 Z" fill="#f2c17a" opacity="0.6"/>
    <circle cx="700" cy="655" r="6" fill="#fff7e0" opacity="0.9"/>
    <circle cx="790" cy="632" r="6" fill="#fff7e0" opacity="0.9"/>
    <circle cx="880" cy="650" r="6" fill="#fff7e0" opacity="0.9"/>
    <path d="M 720 520 Q 735 480 720 445" stroke="#ffffff" stroke-width="10" fill="none" opacity="0.14" stroke-linecap="round"/>
    <path d="M 810 500 Q 825 455 810 415" stroke="#ffffff" stroke-width="10" fill="none" opacity="0.12" stroke-linecap="round"/>
    <path d="M 895 525 Q 910 485 895 450" stroke="#ffffff" stroke-width="10" fill="none" opacity="0.14" stroke-linecap="round"/>
  </svg>`,

  "remodel-after.jpg": `
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 1600 1200">
    ${defs}
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1b2a52"/><stop offset="0.65" stop-color="#4a3d6b"/><stop offset="1" stop-color="#b06a4e"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="1200" fill="url(#sky)"/>
    <circle cx="1250" cy="330" r="90" fill="#f7c873" opacity="0.9"/>
    <rect x="0" y="880" width="1600" height="320" fill="#1d2b1e"/>
    <rect x="330" y="560" width="940" height="330" fill="#e8e4dc"/>
    <rect x="330" y="560" width="940" height="330" fill="#000" opacity="0.06"/>
    <path d="M 280 580 L 800 300 L 1320 580 Z" fill="#33383f"/>
    <path d="M 280 580 L 800 300 L 1320 580 L 1270 580 L 800 336 L 330 580 Z" fill="#20242a"/>
    <rect x="390" y="620" width="150" height="200" rx="6" fill="#131a24"/>
    <rect x="600" y="620" width="150" height="200" rx="6" fill="#131a24"/>
    <rect x="850" y="620" width="150" height="270" fill="#20242a"/>
    <rect x="866" y="636" width="118" height="238" rx="4" fill="#f7c873" opacity="0.85"/>
    <rect x="1060" y="620" width="150" height="200" rx="6" fill="#131a24"/>
    <g stroke="#e8e4dc" stroke-width="6" opacity="0.9">
      <line x1="465" y1="620" x2="465" y2="820"/><line x1="675" y1="620" x2="675" y2="820"/><line x1="1135" y1="620" x2="1135" y2="820"/>
      <line x1="390" y1="720" x2="540" y2="720"/><line x1="600" y1="720" x2="750" y2="720"/><line x1="1060" y1="720" x2="1210" y2="720"/>
    </g>
    <g stroke="#c9c4b8" stroke-width="3" opacity="0.5">
      <line x1="370" y1="600" x2="370" y2="890"/><line x1="410" y1="600" x2="410" y2="890"/>
      <line x1="560" y1="600" x2="560" y2="890"/><line x1="790" y1="600" x2="790" y2="890"/>
      <line x1="1030" y1="600" x2="1030" y2="890"/><line x1="1240" y1="600" x2="1240" y2="890"/>
    </g>
    <ellipse cx="800" cy="915" rx="620" ry="34" fill="#000" opacity="0.25"/>
    <ellipse cx="330" cy="880" rx="120" ry="46" fill="#2e4630"/>
    <ellipse cx="1290" cy="875" rx="140" ry="52" fill="#2e4630"/>
    <ellipse cx="480" cy="895" rx="70" ry="26" fill="#3a5a3c"/>
  </svg>`,

  "ad-creative.jpg": `
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 1600 1200">
    ${defs}
    <defs>
      <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0f1424"/><stop offset="1" stop-color="#131033"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="1200" fill="url(#bg4)"/>
    <circle cx="1160" cy="600" r="430" fill="url(#brand)" opacity="0.22"/>
    <circle cx="1160" cy="600" r="330" fill="url(#brand)" opacity="0.3"/>
    <g>
      <circle cx="1160" cy="380" r="62" fill="#e8b98a"/>
      <path d="M 1160 452 Q 1090 480 1075 580 L 1105 720 Q 1115 760 1090 830 L 1230 830 Q 1205 760 1215 720 L 1245 580 Q 1230 480 1160 452 Z" fill="#22284a"/>
      <path d="M 1075 580 Q 990 640 940 730" stroke="#22284a" stroke-width="44" fill="none" stroke-linecap="round"/>
      <path d="M 1245 580 Q 1330 640 1380 730" stroke="#22284a" stroke-width="44" fill="none" stroke-linecap="round"/>
      <path d="M 940 730 Q 880 790 900 870 Q 940 920 990 880" stroke="#6D5CFF" stroke-width="26" fill="none" stroke-linecap="round" opacity="0.9"/>
      <path d="M 1380 730 Q 1440 790 1420 870 Q 1380 920 1330 880" stroke="#00D4FF" stroke-width="26" fill="none" stroke-linecap="round" opacity="0.9"/>
    </g>
    <rect x="140" y="330" width="560" height="56" rx="12" fill="#ffffff"/>
    <rect x="140" y="410" width="470" height="56" rx="12" fill="#ffffff" opacity="0.85"/>
    <rect x="140" y="490" width="360" height="30" rx="10" fill="#8b93ad"/>
    <rect x="140" y="540" width="300" height="30" rx="10" fill="#8b93ad" opacity="0.7"/>
    <rect x="140" y="640" width="270" height="76" rx="16" fill="url(#brand)"/>
    <rect x="185" y="668" width="180" height="20" rx="8" fill="#ffffff" opacity="0.95"/>
    <rect x="140" y="770" width="200" height="24" rx="10" fill="#5b6584"/>
    <g opacity="0.5" stroke="#6D5CFF" stroke-width="3">
      <line x1="80" y1="120" x2="1520" y2="120"/><line x1="80" y1="1080" x2="1520" y2="1080"/>
    </g>
    <circle cx="80" cy="120" r="9" fill="#6D5CFF"/><circle cx="1520" cy="120" r="9" fill="#00D4FF"/>
    <circle cx="80" cy="1080" r="9" fill="#6D5CFF"/><circle cx="1520" cy="1080" r="9" fill="#00D4FF"/>
  </svg>`,

  "lifestyle-scene.jpg": `
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 1600 1200">
    ${defs}
    <defs>
      <linearGradient id="sky5" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f2b26b"/><stop offset="0.6" stop-color="#e58a5a"/><stop offset="1" stop-color="#b95f4d"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="1200" fill="url(#sky5)"/>
    <circle cx="1130" cy="330" r="130" fill="#fde9b8"/>
    <path d="M 0 760 Q 300 640 620 730 Q 980 830 1600 700 L 1600 1200 L 0 1200 Z" fill="#6e4a44"/>
    <path d="M 0 900 Q 420 800 900 890 Q 1260 950 1600 870 L 1600 1200 L 0 1200 Z" fill="#4a3038"/>
    <path d="M 0 1030 Q 500 950 1600 1010 L 1600 1200 L 0 1200 Z" fill="#33222c"/>
    <g>
      <rect x="640" y="640" width="200" height="420" rx="60" fill="#f4f1ea"/>
      <rect x="640" y="640" width="70" height="420" rx="60" fill="#ffffff" opacity="0.55"/>
      <rect x="700" y="570" width="80" height="80" rx="16" fill="#2b2f3a"/>
      <rect x="722" y="530" width="36" height="48" rx="10" fill="#2b2f3a"/>
      <rect x="668" y="760" width="144" height="170" rx="12" fill="#2b2f3a" opacity="0.9"/>
      <rect x="694" y="800" width="92" height="14" rx="7" fill="#f4f1ea"/>
      <rect x="710" y="830" width="60" height="10" rx="5" fill="#8b93ad"/>
    </g>
    <circle cx="360" cy="990" r="26" fill="#fde9b8" opacity="0.35"/>
    <circle cx="1290" cy="1050" r="34" fill="#fde9b8" opacity="0.25"/>
    <path d="M 120 520 Q 190 490 260 520" stroke="#ffffff" stroke-width="10" fill="none" opacity="0.4" stroke-linecap="round"/>
    <path d="M 1360 480 Q 1430 450 1500 480" stroke="#ffffff" stroke-width="10" fill="none" opacity="0.4" stroke-linecap="round"/>
  </svg>`,

  "virtual-staging.jpg": `
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 1600 1200">
    ${defs}
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ece7de"/><stop offset="1" stop-color="#ddd6c9"/>
      </linearGradient>
      <linearGradient id="lightbeam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe9b8" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="1200" fill="url(#wall)"/>
    <rect x="0" y="900" width="1600" height="300" fill="#b3906b"/>
    <g stroke="#9c7a55" stroke-width="4" opacity="0.5">
      <line x1="0" y1="960" x2="1600" y2="960"/><line x1="0" y1="1030" x2="1600" y2="1030"/><line x1="0" y1="1110" x2="1600" y2="1110"/>
    </g>
    <rect x="980" y="240" width="440" height="560" rx="10" fill="#8fb6d9"/>
    <rect x="980" y="240" width="440" height="560" rx="10" fill="#fff" opacity="0.15"/>
    <g stroke="#f4f1ea" stroke-width="14">
      <line x1="1200" y1="240" x2="1200" y2="800"/><line x1="980" y1="520" x2="1420" y2="520"/>
    </g>
    <rect x="960" y="220" width="480" height="20" fill="#f4f1ea"/>
    <path d="M 980 800 L 1420 800 L 900 1200 L 460 1200 Z" fill="url(#lightbeam)"/>
    <g>
      <rect x="220" y="640" width="620" height="200" rx="36" fill="#7d8a80"/>
      <rect x="250" y="560" width="270" height="140" rx="28" fill="#93a096"/>
      <rect x="540" y="560" width="270" height="140" rx="28" fill="#93a096"/>
      <rect x="190" y="620" width="80" height="230" rx="24" fill="#66756c"/>
      <rect x="790" y="620" width="80" height="230" rx="24" fill="#66756c"/>
      <rect x="290" y="700" width="110" height="70" rx="16" fill="#d9b26a" opacity="0.85"/>
      <rect x="430" y="700" width="110" height="70" rx="16" fill="#e8e1d4" opacity="0.85"/>
    </g>
    <ellipse cx="620" cy="1010" rx="440" ry="80" fill="#c9a97e"/>
    <ellipse cx="620" cy="1010" rx="440" ry="80" fill="#fff" opacity="0.12"/>
    <rect x="440" y="880" width="360" height="120" rx="18" fill="#8a6c48"/>
    <rect x="440" y="870" width="360" height="26" rx="12" fill="#a8865c"/>
    <rect x="560" y="820" width="24" height="12" rx="4" fill="#3f4a44"/>
    <circle cx="1120" cy="140" r="0" fill="none"/>
    <g>
      <rect x="120" y="300" width="180" height="240" rx="8" fill="#fff"/>
      <rect x="140" y="320" width="140" height="140" rx="4" fill="url(#brand)" opacity="0.7"/>
      <rect x="140" y="480" width="100" height="14" rx="6" fill="#b9bfd3"/>
    </g>
    <g>
      <path d="M 1490 700 Q 1470 560 1520 470" stroke="#4c7a4f" stroke-width="14" fill="none" stroke-linecap="round"/>
      <ellipse cx="1524" cy="452" rx="46" ry="30" fill="#5c8f5f"/>
      <ellipse cx="1478" cy="540" rx="36" ry="24" fill="#4c7a4f"/>
      <rect x="1440" y="700" width="110" height="120" rx="14" fill="#c96f4a"/>
    </g>
  </svg>`,
};

await mkdir(new URL("../public/work/", import.meta.url), { recursive: true });

for (const [name, svg] of Object.entries(images)) {
  const out = new URL(`../public/work/${name}`, import.meta.url).pathname;
  await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(out);
  console.log("wrote", out);
}
