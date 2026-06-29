import { useState, useEffect } from "react";
import { useSpeak } from "../hooks/useSpeak";
import { C, S } from "../theme";
import { Header, SCard, T } from "../components/ui";
import { BookViewer } from "./info";
import { VideoBook } from "./VideoBook";
import { ReligionVideoBook } from "./ReligionVideoBook";
import { HomelandVideoBook } from "./HomelandVideoBook";
import { BusVideoBook } from "./BusVideoBook";

// ── Liste des élèves (utilisée dans Grade1Screen) ──────────────────────────
export function StudentListScreen({ onBack }) {
  const [students, setStudents] = useState([
    { id: 1, name: "أحمد بن عمر", absences: 2, stars: 4 },
    { id: 2, name: "فاطمة الزهراء", absences: 0, stars: 5 },
    { id: 3, name: "يوسف بلقاسم", absences: 1, stars: 3 },
  ]);
  const [newName, setNewName] = useState("");
  const [report, setReport] = useState(false);

  return (
    <div style={S.screen}>
      <Header title="قائمة التلاميذ" onBack={onBack} />
      <div style={{ padding: 16, background: C.white, margin: "12px 16px", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <T silent style={{ fontSize: 14, fontWeight: 700, marginBottom: 10, color: C.navy }}>➕ إضافة تلميذ جديد</T>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="الاسم واللقب" style={{ flex: 1, padding: "10px 12px", borderRadius: 8, border: `2px solid ${C.gray2}`, fontSize: 14, direction: "rtl" }} />
          <button onClick={() => { if (newName.trim()) { setStudents((s) => [...s, { id: Date.now(), name: newName, absences: 0, stars: 3 }]); setNewName(""); } }} style={{ background: C.teal, color: C.white, border: "none", borderRadius: 8, padding: "10px 18px", fontWeight: 700, cursor: "pointer", fontSize: 20 }}>+</button>
        </div>
      </div>
      <div style={{ padding: "0 16px 16px" }}>
        {students.map((st) => (
          <div key={st.id} style={{ background: C.white, borderRadius: 12, padding: 14, marginBottom: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: C.tealLt, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👤</div>
                <T silent style={{ fontWeight: 700 }}>{st.name}</T>
              </div>
              <button onClick={() => setStudents((s) => s.map((x) => x.id === st.id ? { ...x, absences: x.absences + 1 } : x))} style={{ background: st.absences > 0 ? "#FFF3E0" : C.gray1, border: "none", borderRadius: 8, padding: "4px 10px", color: st.absences > 0 ? C.red : C.gray3, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>غياب: {st.absences}</button>
            </div>
            <div style={{ display: "flex", gap: 4, justifyContent: "flex-end" }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} onClick={() => setStudents((s) => s.map((x) => x.id === st.id ? { ...x, stars: n } : x))} style={{ cursor: "pointer", fontSize: 20, color: n <= st.stars ? C.gold : C.gray2 }}>★</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: "0 16px 24px" }}>
        <button onClick={() => setReport(true)} style={{ width: "100%", background: C.navy, color: C.white, border: "none", borderRadius: 12, padding: 14, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>📤 إرسال تقرير الغياب للأولياء</button>
      </div>
      {report && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }} onClick={() => setReport(false)}>
          <div style={{ background: C.white, borderRadius: 16, padding: 24, maxWidth: 320, width: "90%", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
            <T silent style={{ fontSize: 16, fontWeight: 700, color: C.navy, marginBottom: 8 }}>تم إرسال التقرير</T>
            <T silent style={{ color: C.gray3, fontSize: 13 }}>تم إرسال تقارير الغياب لأولياء الأمور بنجاح</T>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Livre interactif (المقطع 5) — delegates to VideoBook ──────────────────
export function InteractiveBook({ onBack, title = "الكتاب التفاعلي" }) {
  return <VideoBook onBack={onBack} title={title} />;
}

// ── الحروف ح / ج ──────────────────────────────────────────────────────────
// Standalone TTS for ح — same pattern used in BusVideoBook/ReligionVideoBook.
// Called directly from onClick so the browser allows it (user-gesture rule).
let _haLetterVoice = null;
function speakHa() {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt  = new SpeechSynthesisUtterance("حاء");
  utt.lang   = "ar-SA";
  utt.rate   = 0.8;
  utt.pitch  = 1.1;
  utt.volume = 1.0;
  // Pick best Arabic voice, cache it
  if (!_haLetterVoice) {
    const vs = window.speechSynthesis.getVoices();
    _haLetterVoice = vs.find(v => v.lang === "ar-SA")
                  || vs.find(v => v.lang === "ar-EG")
                  || vs.find(v => v.lang.startsWith("ar"))
                  || null;
  }
  if (_haLetterVoice) utt.voice = _haLetterVoice;
  window.speechSynthesis.speak(utt);
}
// Pre-load voices as early as possible
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => { _haLetterVoice = null; };
}

export function LettersScreen({ onBack }) {
  const [busOpen, setBusOpen] = useState(false);

  if (busOpen) return <BusVideoBook onBack={() => setBusOpen(false)} />;

  const vocab = [
    { word: "حَافِلَة", image: "🚌", color: C.teal,    interactive: true  },
    { word: "حَدِيقَة", image: "🌳", color: C.gold,    interactive: false },
    { word: "مَسْبَح",  image: "🏊", color: C.red,     interactive: false },
    { word: "جَمَل",    image: "🐪", color: "#8B5CF6", interactive: false },
    { word: "جَبَل",    image: "⛰️", color: "#059669", interactive: false },
    { word: "حَصَان",   image: "🐴", color: "#DC2626", interactive: false },
  ];
  return (
    <div style={S.screen}>
      <Header title="الحروف - ح / ج" onBack={onBack} />
      <div style={{ display: "flex", gap: 16, padding: "20px 16px 8px", justifyContent: "center" }}>
        {["ح", "ج"].map((l, i) => (
          <div
            key={l}
            onClick={i === 0 ? speakHa : undefined}
            style={{
              width: 90, height: 90, borderRadius: 20,
              background: i === 0 ? C.navy : C.teal,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              cursor: i === 0 ? "pointer" : "default",
            }}
          >
            <span style={{ fontSize: 48, fontWeight: 900, color: C.white }}>{l}</span>
          </div>
        ))}
      </div>
      <T silent style={S.sectionTitle}>بطاقات المفردات</T>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, padding: "12px 16px" }}>
        {vocab.map((v) => (
          <div
            key={v.word}
            onClick={v.interactive ? () => setBusOpen(true) : undefined}
            style={{ borderRadius: 14, overflow: "hidden", background: C.white, border: `3px solid ${v.color}`, boxShadow: "0 3px 10px rgba(0,0,0,0.1)", textAlign: "center", cursor: v.interactive ? "pointer" : "default", position: "relative" }}
          >
            <div style={{ fontSize: 52, padding: "14px 0 8px", background: `${v.color}22` }}>{v.image}</div>
            <div style={{ padding: "8px 4px 12px", fontSize: 15, fontWeight: 900, color: C.navy }}>{v.word}</div>
            {v.interactive && (
              <div style={{ position: "absolute", top: 6, left: 6, background: C.teal, borderRadius: 6, padding: "2px 6px", fontSize: 9, color: C.white, fontFamily: "'Cairo','Segoe UI',sans-serif", fontWeight: 700 }}>
                🎬 فيديو
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ margin: "12px 16px 24px", background: C.goldLt, borderRadius: 16, padding: 16, border: `2px dashed ${C.gold}` }}>
        <T silent style={{ fontSize: 14, fontWeight: 700, color: C.navy, marginBottom: 10 }}>✏️ تمرين الكتابة</T>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {["حَ", "حِ", "حُ", "جَ", "جِ", "جُ"].map((h) => (
            <div key={h} style={{ width: 44, height: 44, borderRadius: 10, border: `2px dashed ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: C.gray3 }}>{h}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── أحب ديني — interactive video (Video2.mp4) ────────────────────────────────
export function ReligionScreen({ onBack }) {
  return <ReligionVideoBook onBack={onBack} />;
}

// ── أحب وطني — interactive video (Video5.mp4) ────────────────────────────────
export function HomelandScreen({ onBack }) {
  return <HomelandVideoBook onBack={onBack} />;
}

// ── المقطع 5 (مدينتنا) ────────────────────────────────────────────────────────
export function Segment5Screen({ onBack }) {
  const [active, setActive] = useState(null);
  if (active === "letters") return <LettersScreen onBack={() => setActive(null)} />;
  if (active === "reading") return <InteractiveBook onBack={() => setActive(null)} title="القراءة - مدينتنا" />;
  if (active === "religion") return <ReligionScreen onBack={() => setActive(null)} />;
  if (active === "homeland") return <HomelandScreen onBack={() => setActive(null)} />;
  const acts = [
    { id: "listening", label: "فهم المنطوق\nبلادنا الجميلة", emoji: "👂", bg: "#E8F5E9" },
    { id: "letters",   label: "الحروف\nح - ج",               emoji: "🔤", bg: "#FFF3E0" },
    { id: "reading",   label: "القراءة\nمدينتنا",             emoji: "📖", bg: "#E3F2FD" },
    { id: "religion",  label: "أحب ديني\nأتعاون مع غيري",    emoji: "☪️", bg: "#FCE4EC" },
    { id: "homeland",  label: "أحب وطني\nاحترم الكبير",      emoji: "🇩🇿", bg: "#E0F7FA" },
    { id: "nasheed",   label: "أنشد\nرفيقي الأرنب",          emoji: "🎵", bg: "#EDE7F6" },
  ];
  return (
    <div style={S.screen}>
      <Header title="المقطع الخامس" onBack={onBack} right={<span style={{ fontSize: 12, background: "rgba(0,168,150,0.25)", padding: "4px 10px", borderRadius: 10, color: "#90EFE7" }}>مدينتنا</span>} />
      <T silent style={S.sectionTitle}>أنشطة المقطع 5</T>
      <div style={S.grid}>
        {acts.map((a) => (<SCard silent key={a.id} label={a.label} emoji={a.emoji} bg={a.bg} onClick={() => setActive(a.id)} />))}
      </div>
    </div>
  );
}

// ── اللغة العربية (les 8 مقاطع) ──────────────────────────────────────────────
export function ArabicScreen({ onBack }) {
  const [active, setActive] = useState(null);
  if (active === 5) return <Segment5Screen onBack={() => setActive(null)} />;
  return (
    <div style={S.screen}>
      <Header title="اللغة العربية - س1 ابتدائي" onBack={onBack} />
      <T silent style={S.sectionTitle}>المقاطع الثمانية</T>
      <div style={S.grid}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <SCard silent key={n} label={"المقطع " + n} emoji={n + ""} bg={n === 5 ? "#B2EBF2" : C.gray1} highlight={n === 5} badge={n === 5 ? "مدينتنا" : undefined} onClick={() => setActive(n)} />
        ))}
      </div>
    </div>
  );
}

// ── السنة الأولى ابتدائي ───────────────────────────────────────────────────
export function Grade1Screen({ onBack }) {
  const [active, setActive] = useState(null);
  if (active === "arabic") return <ArabicScreen onBack={() => setActive(null)} />;
  if (active === "students") return <StudentListScreen onBack={() => setActive(null)} />;
  if (active === "arabicbook") return <BookViewer title="كتابي في اللغة العربية" note="كتاب اللغة العربية السنة أولى ابتدائي الجيل الثاني" onBack={() => setActive(null)} />;
  if (active === "mathbook") return <BookViewer title="كتابي في الرياضيات" note="كتاب الرياضيات السنة أولى ابتدائي الجيل الثاني" onBack={() => setActive(null)} />;
  if (active === "math") return <BookViewer title="الرياضيات" note="السنة الأولى ابتدائي" onBack={() => setActive(null)} />;
  if (active === "science") return <BookViewer title="التربية العلمية والتكنولوجية" note="السنة الأولى ابتدائي" onBack={() => setActive(null)} />;
  if (active === "games") return <BookViewer title="الألعاب التعليمية" note="ألعاب تفاعلية تعليمية" onBack={() => setActive(null)} />;
  if (active === "projects") return <BookViewer title="المشاريع" note="مشاريع السنة الأولى ابتدائي" onBack={() => setActive(null)} />;
  const subjects = [
    { id: "arabic",     label: "اللغة العربية",                  emoji: "📖", bg: "#E3F2FD" },
    { id: "math",       label: "الرياضيات",                      emoji: "🔢", bg: "#E8F5E9" },
    { id: "science",    label: "التربية العلمية والتكنولوجية",   emoji: "🔬", bg: "#E0F7FA" },
    { id: "arabicbook", label: "كتابي في اللغة العربية",         emoji: "📝", bg: "#FFF3E0" },
    { id: "mathbook",   label: "كتابي في الرياضيات",             emoji: "📐", bg: "#F3E5F5" },
    { id: "students",   label: "قائمة التلاميذ",                 emoji: "👩‍🎓", bg: "#FCE4EC" },
    { id: "games",      label: "الألعاب التعليمية",              emoji: "🎮", bg: "#EDE7F6" },
    { id: "projects",   label: "المشاريع",                       emoji: "🌟", bg: "#FFF9C4" },
  ];
  return (
    <div style={S.screen}>
      <Header title="السنة الأولى ابتدائي" onBack={onBack} />
      <T silent style={S.sectionTitle}>المواد الدراسية</T>
      <div style={S.grid}>
        {subjects.map((s) => (<SCard silent key={s.id} label={s.label} emoji={s.emoji} bg={s.bg} onClick={() => setActive(s.id)} />))}
      </div>
    </div>
  );
}

// ── التعليم الابتدائي ──────────────────────────────────────────────────────
export function PrimaryScreen({ onBack }) {
  const [active, setActive] = useState(null);
  if (active === 1) return <Grade1Screen onBack={() => setActive(null)} />;
  if (active !== null && active !== 1) return <BookViewer title={"السنة " + active} note="محتوى هذا المستوى قيد الإضافة، سيتوفر قريباً بإذن الله." onBack={() => setActive(null)} />;
  const grades = [
    { id: 0, label: "القسم التحضيري", emoji: "🧸",  bg: "#FFF9C4" },
    { id: 1, label: "السنة الأولى",   emoji: "1️⃣", bg: "#E3F2FD" },
    { id: 2, label: "السنة الثانية",  emoji: "2️⃣", bg: "#E8F5E9" },
    { id: 3, label: "السنة الثالثة", emoji: "3️⃣", bg: "#FFF3E0" },
    { id: 4, label: "السنة الرابعة", emoji: "4️⃣", bg: "#F3E5F5" },
    { id: 5, label: "السنة الخامسة", emoji: "5️⃣", bg: "#FCE4EC" },
  ];
  return (
    <div style={S.screen}>
      <Header title="التعليم الابتدائي" onBack={onBack} />
      <T silent style={S.sectionTitle}>اختر المستوى</T>
      <div style={S.grid}>
        {grades.map((g) => (<SCard silent key={g.id} label={g.label} emoji={g.emoji} bg={g.bg} badge={g.id === 1 ? "مفعّل ✓" : undefined} onClick={() => setActive(g.id)} />))}
      </div>
    </div>
  );
}
