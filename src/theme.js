export const C = {
  navy: "#0D2D6B", teal: "#00A896", tealLt: "#E0F7F5",
  gold: "#F4A900", goldLt: "#FFF8E1", red: "#D62B2B",
  white: "#FFFFFF", offWhite: "#F7F9FC",
  gray1: "#F0F4F8", gray2: "#CBD5E1", gray3: "#64748B", text: "#1E293B",
};

export const S = {
  screen: { minHeight: "100vh", background: C.offWhite, fontFamily: "'Cairo','Segoe UI',sans-serif", direction: "rtl" },
  header: { background: `linear-gradient(135deg,${C.navy} 0%,#1a4a9e 100%)`, color: C.white, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 12px rgba(13,45,107,0.3)" },
  backBtn: { background: "rgba(255,255,255,0.15)", border: "none", color: C.white, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 22 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 16, padding: "20px 16px" },
  card: { background: C.white, borderRadius: 16, padding: "20px 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, cursor: "pointer", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", transition: "all 0.2s ease", textAlign: "center" },
  cardLabel: { fontSize: 13, fontWeight: 700, color: C.text, lineHeight: 1.4 },
  sectionTitle: { textAlign: "center", fontSize: 18, fontWeight: 800, color: C.navy, padding: "16px 16px 4px" },
};

// Les trois أطوار التعليم - utilisés pour l'inscription + l'espace personnel
export const LEVELS = [
  { id: "primary", label: "التعليم الابتدائي", emoji: "🏫", color: "#1565C0",
    years: ["القسم التحضيري", "السنة الأولى", "السنة الثانية", "السنة الثالثة", "السنة الرابعة", "السنة الخامسة"] },
  { id: "middle", label: "التعليم المتوسط", emoji: "📚", color: "#6A1B9A",
    years: ["السنة الأولى", "السنة الثانية", "السنة الثالثة", "السنة الرابعة"] },
  { id: "secondary", label: "التعليم الثانوي", emoji: "🎓", color: "#2E7D32",
    years: ["السنة الأولى ثانوي", "السنة الثانية ثانوي", "السنة الثالثة ثانوي"] },
];
