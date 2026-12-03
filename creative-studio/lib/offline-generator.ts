import type { AssetFamily } from "./library";

const palette = {
  deep: "#081715",
  emerald: "#1E443A",
  forest: "#305B4F",
  sage: "#6D9E8F",
  mint: "#9BC7B8",
  pale: "#B2D6C9",
  accent: "#348C6F",
};

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function createOfflineSvg(family: AssetFamily, seed = Date.now()): Blob {
  const random = seededRandom(seed);
  const shapes: string[] = [];
  const pick = (items: string[]) => items[Math.floor(random() * items.length)];

  if (family === "FIELD") {
    for (let i = 0; i < 7; i += 1) {
      const y = 260 + i * 105 + random() * 50;
      const lift = 150 + random() * 360;
      const drift = 680 + random() * 420;
      shapes.push(`<path d="M-120 ${y} C 180 ${y-lift}, 360 ${y+lift}, 650 ${y-80} S 1120 ${y-lift/2}, 1340 ${y-180}" fill="none" stroke="${i%2 ? palette.sage : palette.mint}" stroke-opacity="${0.16 + random()*0.2}" stroke-width="${2 + random()*4}"/>`);
    }
    shapes.push(`<circle cx="820" cy="510" r="210" fill="none" stroke="${palette.pale}" stroke-opacity=".16" stroke-width="2"/><circle cx="820" cy="510" r="285" fill="none" stroke="${palette.mint}" stroke-opacity=".1"/>`);
  } else if (family === "SYSTEM") {
    const nodes: Array<{x:number;y:number;r:number}> = [];
    for (let row = 0; row < 4; row += 1) for (let col = 0; col < 4; col += 1) {
      nodes.push({ x: 245 + col*235 + (random()-.5)*50, y: 280 + row*225 + (random()-.5)*48, r: 7 + random()*9 });
    }
    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      if (i%4 !== 3) { const next=nodes[i+1]; shapes.push(`<path d="M${n.x} ${n.y} L${next.x} ${next.y}" stroke="${palette.mint}" stroke-opacity=".25" stroke-width="2"/>`); }
      if (i < 12) { const next=nodes[i+4]; shapes.push(`<path d="M${n.x} ${n.y} L${next.x} ${next.y}" stroke="${palette.sage}" stroke-opacity=".2" stroke-width="2"/>`); }
      shapes.push(`<circle cx="${n.x}" cy="${n.y}" r="${n.r+12}" fill="none" stroke="${palette.mint}" stroke-opacity=".13"/><circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${pick([palette.mint,palette.pale,palette.accent])}"/>`);
    }
  } else if (family === "ENGINEERING") {
    shapes.push(`<rect x="180" y="180" width="840" height="840" rx="22" fill="url(#grid)" stroke="${palette.sage}" stroke-opacity=".4"/><rect x="340" y="340" width="520" height="520" rx="14" fill="none" stroke="${palette.mint}" stroke-opacity=".55" stroke-width="2" transform="rotate(12 600 600)"/><path d="M600 170 V1030 M170 600 H1030" stroke="${palette.pale}" stroke-opacity=".35" stroke-dasharray="8 12"/><circle cx="600" cy="600" r="190" fill="none" stroke="${palette.mint}" stroke-width="2" stroke-opacity=".55"/>`);
    for(let i=0;i<28;i++){const x=210+random()*780,y=210+random()*780;shapes.push(`<circle cx="${x}" cy="${y}" r="2.5" fill="${palette.pale}" fill-opacity=".65"/>`);}
  } else if (family === "CAPABILITY") {
    for(let i=0;i<5;i++){
      const x=105+i*220;
      shapes.push(`<rect x="${x}" y="${385+(i%2)*24}" width="165" height="240" rx="18" fill="${palette.emerald}" fill-opacity=".75" stroke="${i===2?palette.pale:palette.sage}" stroke-opacity="${i===2?.8:.42}" stroke-width="${i===2?3:2}"/><circle cx="${x+82}" cy="${475+(i%2)*24}" r="${25+i*2}" fill="none" stroke="${palette.mint}" stroke-opacity=".6" stroke-width="2"/><path d="M${x+36} ${555+(i%2)*24} H${x+130} M${x+36} ${580+(i%2)*24} H${x+105}" stroke="${palette.sage}" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>`);
      if(i<4) shapes.push(`<path d="M${x+165} ${505+(i%2)*24} H${x+220}" stroke="${palette.pale}" stroke-opacity=".7" stroke-width="3"/><circle cx="${x+192}" cy="${505+(i%2)*24}" r="5" fill="${palette.mint}"/>`);
    }
  } else if (family === "EVIDENCE") {
    shapes.push(`<circle cx="600" cy="600" r="330" fill="none" stroke="${palette.sage}" stroke-opacity=".3" stroke-width="2"/><circle cx="600" cy="600" r="260" fill="none" stroke="${palette.mint}" stroke-opacity=".5" stroke-width="2"/><circle cx="600" cy="600" r="165" fill="${palette.emerald}" fill-opacity=".55" stroke="${palette.pale}" stroke-opacity=".6" stroke-width="3"/><circle cx="600" cy="600" r="72" fill="url(#glow)"/>`);
    for(let i=0;i<72;i++){const a=i*Math.PI/36,inner=i%6===0?340:352,outer=374;const x1=600+Math.cos(a)*inner,y1=600+Math.sin(a)*inner,x2=600+Math.cos(a)*outer,y2=600+Math.sin(a)*outer;shapes.push(`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${palette.mint}" stroke-opacity="${i%6===0?.75:.25}" stroke-width="${i%6===0?3:1.5}"/>`);}
  } else if (family === "HUMAN") {
    shapes.push(`<path d="M180 780 C250 500 390 360 560 360 C720 360 780 520 920 470 C1030 430 1090 520 1020 630 C960 720 840 730 780 850 C720 980 560 1030 420 930 C320 860 250 880 180 780Z" fill="${palette.forest}" fill-opacity=".55" stroke="${palette.mint}" stroke-opacity=".48" stroke-width="3"/><path d="M300 720 C410 610 490 570 590 590 C700 612 730 700 840 650" fill="none" stroke="${palette.pale}" stroke-opacity=".72" stroke-width="5" stroke-linecap="round"/><circle cx="600" cy="600" r="115" fill="none" stroke="${palette.mint}" stroke-opacity=".35" stroke-width="2"/><circle cx="600" cy="600" r="160" fill="none" stroke="${palette.sage}" stroke-opacity=".2" stroke-width="2"/>`);
  } else if (family === "SIGNAL") {
    shapes.push(`<circle cx="760" cy="560" r="285" fill="url(#glow)"/><circle cx="760" cy="560" r="220" fill="none" stroke="${palette.pale}" stroke-opacity=".75" stroke-width="3"/><circle cx="760" cy="560" r="165" fill="${palette.emerald}" fill-opacity=".7" stroke="${palette.mint}" stroke-opacity=".65" stroke-width="2"/><circle cx="760" cy="560" r="92" fill="none" stroke="${palette.pale}" stroke-opacity=".8" stroke-width="2"/><path d="M160 890 C420 780 540 760 760 560 C920 420 1020 320 1160 220" fill="none" stroke="${palette.mint}" stroke-opacity=".45" stroke-width="3"/>`);
  } else {
    for(let i=0;i<6;i++){const x=160+i*155,y=250+(i%3)*190;shapes.push(`<rect x="${x}" y="${y}" width="125" height="150" rx="10" fill="${palette.emerald}" fill-opacity=".7" stroke="${palette.sage}" stroke-opacity=".5"/><path d="M${x+22} ${y+42} H${x+100} M${x+22} ${y+62} H${x+82} M${x+22} ${y+102} H${x+100}" stroke="${palette.mint}" stroke-opacity=".48" stroke-width="4" stroke-linecap="round"/>`);}
    shapes.push(`<path d="M120 900 H1080 M120 940 H860" stroke="${palette.pale}" stroke-opacity=".35" stroke-width="2"/>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${palette.deep}"/><stop offset=".58" stop-color="${palette.emerald}"/><stop offset="1" stop-color="${palette.deep}"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="${palette.mint}" stop-opacity=".55"/><stop offset="1" stop-color="${palette.accent}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="${palette.mint}" stroke-opacity=".12" stroke-width="1"/></pattern>
    <filter id="blur"><feGaussianBlur stdDeviation="55"/></filter>
  </defs>
  <rect width="1200" height="1200" fill="url(#bg)"/>
  <ellipse cx="790" cy="420" rx="440" ry="360" fill="url(#glow)" filter="url(#blur)"/>
  <rect x="36" y="36" width="1128" height="1128" rx="26" fill="none" stroke="${palette.pale}" stroke-opacity=".14"/>
  ${shapes.join("")}
  <path d="M80 1080 H1120" stroke="${palette.mint}" stroke-opacity=".2"/>
  <circle cx="88" cy="1110" r="4" fill="${palette.mint}"/><circle cx="1112" cy="1110" r="4" fill="${palette.mint}"/>
  </svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}
