"use client";
import { useState } from "react";
import { saveTheme } from "@/app/admin/actions";
import { buildTheme, normalizeHex, PRESETS } from "@/lib/theme";
import ActionForm from "./ActionForm";

function ColorField({ label, name, value, onChange, fallback }) {
  return (
    <div className="a-field">
      <label htmlFor={name}>{label}</label>
      <div className="a-color">
        <input type="color" aria-label={`${label} picker`} value={normalizeHex(value) || fallback} onChange={(e) => onChange(e.target.value)} />
        <input id={name} type="text" name={name} value={value} onChange={(e) => onChange(e.target.value)} placeholder="#7A2E5D" maxLength={7} spellCheck={false} />
      </div>
      {!normalizeHex(value) && <span className="a-error">Color code aisa likhein: #7A2E5D</span>}
    </div>
  );
}

export default function ThemeEditor({ initial }) {
  const [primary, setPrimary] = useState(initial.primary);
  const [accent, setAccent] = useState(initial.accent);
  const colors = buildTheme({
    primary: normalizeHex(primary) || initial.primary,
    accent: normalizeHex(accent) || initial.accent,
  });

  return (
    <ActionForm action={saveTheme} submitLabel="Poori website par lagayein">
      <div className="a-card">
        <div className="a-colors">
          <ColorField label="Main color" name="primary" value={primary} onChange={setPrimary} fallback={initial.primary} />
          <ColorField label="Accent color (highlight)" name="accent" value={accent} onChange={setAccent} fallback={initial.accent} />
        </div>
        <h2>Tayyar themes</h2>
        <div className="a-presets">
          {PRESETS.map((p) => (
            <button key={p.name} type="button" className="a-preset" onClick={() => { setPrimary(p.primary); setAccent(p.accent); }}>
              <i style={{ background: p.primary }} />
              {p.name}
            </button>
          ))}
        </div>

        <h2>Preview</h2>
        <div className="a-preview" style={colors}>
          <div className="a-preview-bar">
            Website header
            <span className="a-pill" style={{ background: "var(--brand)", color: "var(--on-brand)" }}>Free Consultation</span>
          </div>
          <div className="a-preview-body">
            <h3>Grow your online store</h3>
            <span className="serif">with Afifa by your side</span>
            <span className="a-pill" style={{ background: "var(--brand)", color: "var(--on-brand)" }}>Button</span>
            <span className="a-pill" style={{ background: "var(--tint)", color: "var(--ink)" }}>Price tag</span>
            <span className="a-pill" style={{ background: "var(--accent)", color: "var(--on-accent)" }}>Accent</span>
          </div>
          <div className="a-preview-foot">Website footer</div>
        </div>
      </div>
    </ActionForm>
  );
}
