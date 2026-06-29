import { C, S, LEVELS } from "../theme";
import { T, SCard } from "../components/ui";

// Espace personnel affiché après connexion : niveau de l'utilisateur + sections fixes
export function PersonalSpace({ user, onNav, onLogout }) {
  const levelObj = LEVELS.find((l) => l.id === user?.level) || LEVELS[0];

  const items = [
    { id: "level-entry", label: levelObj.label + (user?.year ? ("\n" + user.year) : ""), emoji: levelObj.emoji, bg: `${levelObj.color}1A`, highlight: true },
    { id: "rules", label: "القانون الداخلي", emoji: "📋", bg: "#FFF3E0" },
    { id: "rights", label: "حقوق التلميذ", emoji: "⚖️", bg: "#FCE4EC" },
    { id: "parents", label: "فضاء الأولياء", emoji: "👨‍👩‍👧", bg: "#E0F7FA" },
    { id: "guidance", label: "مستشار التوجيه الآلي", emoji: "🤖", bg: "#EDE7F6" },
  ];

  const handleNav = (id) => {
    if (id === "level-entry") {
      if (user?.level === "primary") onNav(user.year === "السنة الأولى" ? "grade1" : "gradePlaceholder");
      else if (user?.level === "middle") onNav("middle");
      else if (user?.level === "secondary") onNav("secondary");
    } else onNav(id);
  };

  return (
    <div style={S.screen}>
      <div style={{ background: `linear-gradient(135deg,${C.navy} 0%,#1a4a9e 100%)`, padding: "22px 20px 30px", position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src="/MM.png" alt="MIRAF" style={{ width: 54, height: 54, borderRadius: 12, background: "rgba(255,255,255,0.08)", padding: 4, objectFit: "contain" }} />
            <div>
              <T silent style={{ color: C.white, fontSize: 18, fontWeight: 800 }}>{"أهلاً، " + (user?.name || "")}</T>
              <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, background: "rgba(255,255,255,0.15)", color: "#fff", padding: "3px 10px", borderRadius: 10 }}>{levelObj.label}</span>
                <span style={{ fontSize: 11, background: "rgba(255,255,255,0.15)", color: "#fff", padding: "3px 10px", borderRadius: 10 }}>{user?.year}</span>
              </div>
            </div>
          </div>
          <button onClick={onLogout} title="تسجيل الخروج" style={{ background: "rgba(255,255,255,0.15)", border: "none", color: C.white, borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>خروج ⏏</button>
        </div>
        <div style={{ position: "absolute", top: -40, left: -40, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
      </div>
      <T silent style={S.sectionTitle}>مساحتي التعليمية</T>
      <div style={S.grid}>
        {items.map((it) => (
          <SCard silent key={it.id} label={it.label} emoji={it.emoji} bg={it.bg} highlight={it.highlight} onClick={() => handleNav(it.id)} />
        ))}
      </div>
      <T silent style={{ textAlign: "center", padding: "8px 0 24px", color: C.gray3, fontSize: 11 }}>معراف © 2026 • تطبيق تعليمي تفاعلي</T>
    </div>
  );
}
