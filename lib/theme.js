// One or two color codes go in, a full website palette comes out.
// Used by the server (real site) and by the admin panel (live preview).

export const DEFAULT_THEME = { primary: "#7a2e5d", accent: "#f2a93b" };

export const PRESETS = [
  { name: "Plum", primary: "#7a2e5d", accent: "#f2a93b" },
  { name: "Teal", primary: "#0f5c63", accent: "#f59e0b" },
  { name: "Royal Blue", primary: "#2447b3", accent: "#ffb020" },
  { name: "Emerald", primary: "#0f7a4f", accent: "#f4b400" },
  { name: "Rose", primary: "#c2255c", accent: "#ffc078" },
  { name: "Orange", primary: "#c2410c", accent: "#fcd34d" },
  { name: "Black", primary: "#18181b", accent: "#d4a017" },
];

export function normalizeHex(value) {
  if (typeof value !== "string") return null;
  let hex = value.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{3}$/.test(hex)) hex = [...hex].map((c) => c + c).join("");
  return /^[0-9a-f]{6}$/.test(hex) ? `#${hex}` : null;
}

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (rgb) => "#" + rgb.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("");

function mix(from, to, amount) {
  const a = toRgb(from);
  const b = toRgb(to);
  return toHex(a.map((v, i) => v + (b[i] - v) * amount));
}

function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// Darken a color until it is readable against white at the wanted ratio.
function darkenTo(color, ratio) {
  let result = color;
  for (let step = 1; step <= 20 && contrast(result, "#ffffff") < ratio; step++) {
    result = mix(color, "#000000", step / 20);
  }
  return result;
}

// White or near-black text, whichever is easier to read on this background.
const textOn = (bg) => (contrast(bg, "#ffffff") >= contrast(bg, "#0b0b0b") ? "#ffffff" : "#0b0b0b");

export function buildTheme(theme) {
  const primary = normalizeHex(theme?.primary) || DEFAULT_THEME.primary;
  const accent = normalizeHex(theme?.accent) || DEFAULT_THEME.accent;
  const onBrand = textOn(primary);

  return {
    "--brand": primary,
    "--on-brand": onBrand,
    "--brand-hover": mix(primary, onBrand === "#ffffff" ? "#000000" : "#ffffff", 0.16),
    "--brand-text": darkenTo(primary, 5),
    "--ink": darkenTo(primary, 11),
    "--deep": darkenTo(primary, 13),
    "--tint": mix(primary, "#ffffff", 0.91),
    "--soft": mix(primary, "#ffffff", 0.7),
    "--surface": mix(primary, "#ffffff", 0.965),
    "--accent": accent,
    "--on-accent": textOn(accent),
  };
}
