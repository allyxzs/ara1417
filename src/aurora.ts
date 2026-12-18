// ARA 1417 Aurora Forecast Planner — core model (no dependencies).
export interface Night {
  kp: number;
  latitude: number;
  darkness_hours: number;
  cloud_pct: number;
  moon_pct: number;
  label?: string;
}

export function ovalBoundaryLat(kp: number): number {
  return Math.max(40, 67 - 2 * kp);
}

export function requiredKp(latitude: number): number {
  return Math.max(0, (67 - Math.abs(latitude)) / 2);
}

function clamp(x: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, x));
}

export function validate(n: Night): void {
  if (!(n.kp >= 0 && n.kp <= 9)) throw new Error("kp out of range 0-9");
  if (!(Math.abs(n.latitude) <= 90)) throw new Error("latitude out of range -90..90");
  if (!(n.darkness_hours >= 0 && n.darkness_hours <= 24)) throw new Error("darkness_hours out of range 0-24");
  if (!(n.cloud_pct >= 0 && n.cloud_pct <= 100)) throw new Error("cloud_pct out of range 0-100");
  if (!(n.moon_pct >= 0 && n.moon_pct <= 100)) throw new Error("moon_pct out of range 0-100");
}

export function probability(n: Night): number {
  validate(n);
  const margin = Math.abs(n.latitude) - ovalBoundaryLat(n.kp);
  const base = 1 / (1 + Math.exp(-margin / 3));
  const darkness = clamp(n.darkness_hours / 6, 0, 1);
  const cloud = 1 - n.cloud_pct / 100;
  const moon = 1 - (n.moon_pct / 100) * 0.35;
  return Math.round(base * darkness * cloud * moon * 1000) / 10;
}

export function verdict(pct: number): string {
  if (pct >= 70) return "excellent chance — go out";
  if (pct >= 45) return "good chance";
  if (pct >= 20) return "possible, worth a look";
  if (pct >= 5) return "unlikely";
  return "very unlikely tonight";
}

export function forecast(n: Night): Record<string, unknown> {
  const pct = probability(n);
  return {
    label: n.label ?? "night", kp: n.kp, latitude: n.latitude,
    darkness_hours: n.darkness_hours, cloud_pct: n.cloud_pct, moon_pct: n.moon_pct,
    oval_boundary_lat: ovalBoundaryLat(n.kp),
    required_kp_for_latitude: Math.round(requiredKp(n.latitude) * 10) / 10,
    probability_pct: pct, verdict: verdict(pct),
    best_window: n.darkness_hours >= 4 ? "around local midnight (±2h)" : "the darkest hour available",
  };
}

export const DEMO_NIGHTS: Night[] = [
  { label: "tonight", kp: 5, latitude: 64.1, darkness_hours: 7, cloud_pct: 15, moon_pct: 30 },
  { label: "tomorrow", kp: 3, latitude: 64.1, darkness_hours: 7, cloud_pct: 60, moon_pct: 45 },
  { label: "weekend", kp: 7, latitude: 64.1, darkness_hours: 8, cloud_pct: 5, moon_pct: 10 },
];

export function plan(nights: Night[]): Record<string, unknown> {
  const rows = nights.map(forecast);
  const best = rows.reduce((a, b) =>
    (b.probability_pct as number) > (a.probability_pct as number) ? b : a);
  return { nights: rows, best_label: best.label, probability_pct: best.probability_pct, best };
}

export function demo(): Record<string, unknown> {
  return plan(DEMO_NIGHTS);
}
