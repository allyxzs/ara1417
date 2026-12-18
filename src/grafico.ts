import { DEMO_NIGHTS, probability } from "./aurora.ts";

export function graficoSvg(): string {
  const base = DEMO_NIGHTS[0];
  const parts: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420">',
    '<rect width="900" height="420" fill="#0a0a0f"/>',
    '<text x="40" y="44" fill="#f4f4f5" font-family="sans-serif" font-size="24">Aurora Forecast Planner — chance (%) by Kp at 64.1°N</text>',
  ];
  for (let kp = 0; kp <= 9; kp++) {
    const pct = probability({ ...base, kp });
    const x = 60 + kp * 86;
    const h = pct * 2.9;
    const y = 350 - h;
    parts.push(`<rect x="${x}" y="${y.toFixed(1)}" width="58" height="${h.toFixed(1)}" rx="9" fill="#4ade80" opacity="0.9"/>`);
    parts.push(`<text x="${x}" y="378" fill="#d4d4d8" font-family="sans-serif" font-size="16">Kp ${kp}</text>`);
    parts.push(`<text x="${x}" y="${(y - 8).toFixed(1)}" fill="#bbf7d0" font-family="sans-serif" font-size="15">${pct}%</text>`);
  }
  parts.push("</svg>");
  return parts.join("\n") + "\n";
}
