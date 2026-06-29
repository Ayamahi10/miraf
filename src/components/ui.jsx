import { useSpeak } from "../hooks/useSpeak";
import { C, S } from "../theme";

// Texte cliquable -> lu à voix haute (only if silent prop is not set)
export function T({ children, style, tag: Tag = "div", silent = false }) {
  const { speak } = useSpeak();
  const text = typeof children === "string" ? children : "";
  return (
    <Tag
      style={{ ...style, cursor: (!silent && text) ? "pointer" : undefined, userSelect: "none" }}
      onClick={(!silent && text) ? (e) => { e.stopPropagation(); speak(text); } : undefined}
      title={(!silent && text) ? "🔊 اضغط للاستماع" : undefined}
    >
      {children}
    </Tag>
  );
}

// Carte cliquable — silent prop disables pronunciation
export function SCard({ label, emoji, bg, onClick, highlight, badge, silent = false }) {
  const { speak } = useSpeak();
  return (
    <div
      style={{ ...S.card, border: highlight ? `2px solid ${C.teal}` : "2px solid transparent", background: highlight ? C.tealLt : C.white }}
      onClick={() => { if (!silent) speak(label.replace(/\n/g, " ")); onClick && onClick(); }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(13,45,107,0.18)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.08)"; }}
    >
      <div style={{ width: 64, height: 64, borderRadius: 16, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>{emoji}</div>
      <div style={{ ...S.cardLabel, whiteSpace: "pre-line" }}>{label}</div>
      {badge && <div style={{ fontSize: 10, color: C.teal, background: "#B2EBF2", borderRadius: 6, padding: "2px 8px", fontWeight: 700 }}>{badge}</div>}
    </div>
  );
}

// Champ de formulaire — no audio (registration/login forms should be silent)
export function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <T silent style={{ fontSize: 13, fontWeight: 700, color: C.navy, marginBottom: 6 }}>{label}</T>
      <input
        type={type} value={value} placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: `2px solid ${C.gray2}`, fontSize: 14, direction: "rtl", boxSizing: "border-box" }}
      />
    </div>
  );
}

// En-tête avec bouton retour — silent: header clicks don't speak
export function Header({ title, onBack, right }) {
  return (
    <div style={S.header}>
      <button style={S.backBtn} onClick={onBack}>→</button>
      <span style={{ fontSize: 16, fontWeight: 700 }}>{title}</span>
      {right || <div style={{ width: 40 }} />}
    </div>
  );
}
