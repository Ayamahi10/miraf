/**
 * ParentsScreen.jsx — فضاء الأولياء
 * Parent portal with grades, attendance, homework, announcements, calendar.
 */
import { useState } from "react";
import { C, S } from "../theme";
import { Header } from "../components/ui";

// ── Mock data ────────────────────────────────────────────────────────────────
const STUDENT = { name: "محمد بن علي", class: "السنة الأولى ابتدائي - القسم أ", avg: "14.5 / 20", rank: "5 / 28", absences: 2 };

const GRADES = [
  { subject: "اللغة العربية",       grade: "16/20", icon: "📖", color: "#1565C0" },
  { subject: "الرياضيات",           grade: "14/20", icon: "🔢", color: "#2E7D32" },
  { subject: "التربية الإسلامية",   grade: "18/20", icon: "☪️", color: "#C62828" },
  { subject: "التربية العلمية",     grade: "13/20", icon: "🔬", color: "#E65100" },
  { subject: "التربية المدنية",     grade: "15/20", icon: "🏛️", color: "#6A1B9A" },
  { subject: "التربية البدنية",     grade: "17/20", icon: "⚽", color: "#558B2F" },
  { subject: "التربية الفنية",      grade: "16/20", icon: "🎨", color: "#F57F17" },
];

const ATTENDANCE = [
  { date: "الأحد 02/06/2026",   status: "حاضر",  icon: "✅" },
  { date: "الاثنين 03/06/2026", status: "حاضر",  icon: "✅" },
  { date: "الثلاثاء 04/06/2026",status: "غائب",  icon: "❌" },
  { date: "الأربعاء 05/06/2026",status: "حاضر",  icon: "✅" },
  { date: "الخميس 06/06/2026",  status: "متأخر", icon: "⏰" },
  { date: "الأحد 09/06/2026",   status: "حاضر",  icon: "✅" },
  { date: "الاثنين 10/06/2026", status: "حاضر",  icon: "✅" },
];

const HOMEWORK = [
  { subject: "الرياضيات",       task: "حل تمارين الصفحة 84 (التمارين 1 إلى 5)",          due: "الاثنين 16/06",  done: false },
  { subject: "اللغة العربية",   task: "قراءة النص وحفظ الفقرة الأولى (مدينتنا)",           due: "الثلاثاء 17/06", done: true  },
  { subject: "التربية العلمية", task: "رسم الدورة الدموية وتلوينها",                        due: "الأربعاء 18/06", done: false },
  { subject: "التربية الإسلامية","task": "حفظ الآية الكريمة من سورة المائدة",              due: "الخميس 19/06",  done: true  },
];

const ANNOUNCEMENTS = [
  { date: "10 يونيو 2026",  icon: "📅", title: "اجتماع مجلس الأولياء", text: "يُعقد اجتماع مجلس الأولياء والمعلمين يوم الخميس 19/06/2026 الساعة 5 مساءً في قاعة الاجتماعات." },
  { date: "08 يونيو 2026",  icon: "📝", title: "اختبارات الفصل الثالث", text: "تبدأ اختبارات الفصل الثالث يوم 23/06/2026. يرجى متابعة أبنائكم وتشجيعهم على الاستعداد المبكر." },
  { date: "05 يونيو 2026",  icon: "🏫", title: "يوم البيئة المدرسية",    text: "تُنظّم المؤسسة يوم البيئة يوم السبت 14/06 يُشارك فيه جميع التلاميذ في تشجير الساحة." },
  { date: "01 يونيو 2026",  icon: "📢", title: "توزيع الكتب المدرسية",   text: "سيتم توزيع الكتب المدرسية للسنة الدراسية القادمة بدءاً من 01/09/2026 في بداية الموسم." },
];

const CALENDAR = [
  { date: "19 يونيو", event: "اجتماع مجلس الأولياء",     color: C.navy },
  { date: "23 يونيو", event: "بداية اختبارات الفصل 3",   color: "#C62828" },
  { date: "30 يونيو", event: "نهاية السنة الدراسية",      color: "#2E7D32" },
  { date: "01 يوليو", event: "توزيع شهادات نهاية السنة", color: "#E65100" },
  { date: "01 سبتمبر",event: "الدخول المدرسي 2026-2027", color: "#6A1B9A" },
];

const DOCS = [
  { name: "شهادة التمدرس",         icon: "📄", size: "120 KB" },
  { name: "بطاقة الإشعار الفصلي", icon: "📊", size: "95 KB"  },
  { name: "القانون الداخلي",       icon: "📜", size: "210 KB" },
  { name: "جدول الحصص",           icon: "📋", size: "80 KB"  },
];

const TABS = [
  { id: "overview",       label: "نظرة عامة",  icon: "🏠" },
  { id: "grades",         label: "النتائج",    icon: "📊" },
  { id: "attendance",     label: "الحضور",     icon: "📅" },
  { id: "homework",       label: "الواجبات",   icon: "📝" },
  { id: "announcements",  label: "إعلانات",    icon: "📢" },
  { id: "calendar",       label: "التقويم",    icon: "🗓️" },
];

const font = { fontFamily: "'Cairo','Segoe UI',sans-serif" };

export function ParentsScreen({ onBack }) {
  const [tab, setTab] = useState("overview");
  const [msgOpen, setMsgOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div style={{ ...S.screen, paddingBottom: 40 }}>
      <Header title="فضاء الأولياء" onBack={onBack} />

      {/* Student card */}
      <div style={{ background: `linear-gradient(135deg,${C.navy},#1a4a9e)`, padding: "18px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, direction: "rtl" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👦</div>
          <div>
            <div style={{ color: C.white, fontSize: 16, fontWeight: 800, ...font }}>{STUDENT.name}</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, ...font, marginTop: 2 }}>{STUDENT.class}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <span style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontSize: 10, padding: "2px 8px", borderRadius: 8, ...font }}>المعدل: {STUDENT.avg}</span>
              <span style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontSize: 10, padding: "2px 8px", borderRadius: 8, ...font }}>الترتيب: {STUDENT.rank}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab bar — horizontal scroll */}
      <div style={{ display: "flex", overflowX: "auto", background: C.white, borderBottom: `2px solid ${C.gray1}`, padding: "0 4px" }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: "0 0 auto", padding: "10px 14px", border: "none", background: "none",
            ...font, fontWeight: 700, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap",
            color: tab === t.id ? C.navy : C.gray3,
            borderBottom: tab === t.id ? `3px solid ${C.teal}` : "3px solid transparent",
          }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "14px 16px" }}>

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {[
                { label: "المعدل العام", value: STUDENT.avg, icon: "📊", bg: "#E3F2FD", c: C.navy },
                { label: "الترتيب",     value: STUDENT.rank, icon: "🏆", bg: "#FFF8E1", c: "#F57F17" },
                { label: "الغيابات",    value: `${STUDENT.absences} أيام`, icon: "📅", bg: "#FCE4EC", c: "#C62828" },
                { label: "الفصل",      value: "الفصل الثالث", icon: "📆", bg: "#E8F5E9", c: "#2E7D32" },
              ].map((s, i) => (
                <div key={i} style={{ background: s.bg, borderRadius: 14, padding: "14px 12px", textAlign: "center" }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{s.icon}</div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: s.c, ...font }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: C.gray3, ...font }}>{s.label}</div>
                </div>
              ))}
            </div>
            {/* Latest announcement */}
            <div style={{ background: C.white, borderRadius: 14, padding: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.navy, ...font, marginBottom: 8 }}>📢 آخر إعلان</div>
              <div style={{ fontSize: 13, color: C.text, ...font, lineHeight: 1.8, direction: "rtl" }}>{ANNOUNCEMENTS[0].text}</div>
              <div style={{ fontSize: 10, color: C.gray3, ...font, marginTop: 6 }}>{ANNOUNCEMENTS[0].date}</div>
            </div>
            {/* Message teacher button */}
            <button onClick={() => setMsgOpen(true)} style={{ width: "100%", background: C.teal, color: C.white, border: "none", borderRadius: 12, padding: 14, fontSize: 14, fontWeight: 700, cursor: "pointer", ...font }}>
              ✉️ مراسلة الأستاذ
            </button>
          </div>
        )}

        {/* ── GRADES ── */}
        {tab === "grades" && (
          <div>
            <div style={{ background: "#E8F5E9", borderRadius: 12, padding: "12px 14px", marginBottom: 14, border: "1.5px solid #2E7D32" }}>
              <div style={{ fontSize: 13, color: "#1B5E20", ...font, direction: "rtl" }}>📌 نتائج الفصل الثالث — الموسم الدراسي 2025-2026</div>
            </div>
            {GRADES.map((g, i) => (
              <div key={i} style={{ background: C.white, borderRadius: 12, padding: "12px 14px", marginBottom: 10, boxShadow: "0 1px 6px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between", direction: "rtl" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{g.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: C.text, ...font }}>{g.subject}</span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 900, color: g.color, ...font }}>{g.grade}</div>
              </div>
            ))}
            <div style={{ background: C.navy, borderRadius: 12, padding: "12px 16px", display: "flex", justifyContent: "space-between", direction: "rtl" }}>
              <span style={{ color: C.white, fontSize: 14, fontWeight: 800, ...font }}>المعدل العام</span>
              <span style={{ color: C.teal, fontSize: 16, fontWeight: 900, ...font }}>{STUDENT.avg}</span>
            </div>
          </div>
        )}

        {/* ── ATTENDANCE ── */}
        {tab === "attendance" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              {[["✅","حاضر","#2E7D32"], ["❌","غائب","#C62828"], ["⏰","متأخر","#F57F17"]].map(([ic,lb,cl]) => (
                <div key={lb} style={{ flex: 1, background: C.white, borderRadius: 12, padding: "10px 8px", textAlign: "center", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
                  <div style={{ fontSize: 20 }}>{ic}</div>
                  <div style={{ fontSize: 11, color: cl, fontWeight: 700, ...font }}>{lb}</div>
                </div>
              ))}
            </div>
            {ATTENDANCE.map((a, i) => (
              <div key={i} style={{ background: C.white, borderRadius: 12, padding: "12px 14px", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between", direction: "rtl", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <span style={{ fontSize: 14, color: C.text, ...font }}>{a.date}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 16 }}>{a.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: a.status === "حاضر" ? "#2E7D32" : a.status === "غائب" ? "#C62828" : "#F57F17", ...font }}>{a.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── HOMEWORK ── */}
        {tab === "homework" && (
          <div>
            <div style={{ fontSize: 13, color: C.gray3, ...font, marginBottom: 12, direction: "rtl" }}>📚 واجبات الأسبوع الحالي</div>
            {HOMEWORK.map((h, i) => (
              <div key={i} style={{ background: C.white, borderRadius: 14, padding: "14px", marginBottom: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", borderRight: `4px solid ${h.done ? "#2E7D32" : "#E65100"}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, direction: "rtl" }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: C.navy, ...font }}>{h.subject}</span>
                  <span style={{ fontSize: 11, background: h.done ? "#E8F5E9" : "#FFF3E0", color: h.done ? "#2E7D32" : "#E65100", borderRadius: 8, padding: "2px 8px", ...font }}>{h.done ? "✅ منجز" : "⏳ قيد الإنجاز"}</span>
                </div>
                <div style={{ fontSize: 13, color: C.text, ...font, lineHeight: 1.8, direction: "rtl" }}>{h.task}</div>
                <div style={{ fontSize: 11, color: C.gray3, ...font, marginTop: 6 }}>📆 الموعد النهائي: {h.due}</div>
              </div>
            ))}
          </div>
        )}

        {/* ── ANNOUNCEMENTS ── */}
        {tab === "announcements" && (
          <div>
            {ANNOUNCEMENTS.map((a, i) => (
              <div key={i} style={{ background: C.white, borderRadius: 14, padding: 14, marginBottom: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, direction: "rtl" }}>
                  <span style={{ fontSize: 24 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: C.navy, ...font }}>{a.title}</div>
                    <div style={{ fontSize: 10, color: C.gray3, ...font }}>{a.date}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: C.text, ...font, lineHeight: 1.9, direction: "rtl" }}>{a.text}</div>
              </div>
            ))}
          </div>
        )}

        {/* ── CALENDAR ── */}
        {tab === "calendar" && (
          <div>
            <div style={{ fontSize: 13, color: C.gray3, ...font, marginBottom: 12, direction: "rtl" }}>📆 المواعيد والأحداث القادمة</div>
            {CALENDAR.map((e, i) => (
              <div key={i} style={{ background: C.white, borderRadius: 12, padding: "12px 14px", marginBottom: 10, display: "flex", alignItems: "center", gap: 12, boxShadow: "0 1px 6px rgba(0,0,0,0.07)", direction: "rtl" }}>
                <div style={{ width: 52, height: 52, borderRadius: 12, background: e.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: C.white, fontSize: 10, fontWeight: 900, ...font, textAlign: "center", lineHeight: 1.3 }}>{e.date}</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: C.text, ...font }}>{e.event}</span>
              </div>
            ))}
            {/* Downloadable docs */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.navy, ...font, marginBottom: 10, direction: "rtl" }}>📁 الوثائق القابلة للتحميل</div>
              {DOCS.map((d, i) => (
                <div key={i} style={{ background: C.white, borderRadius: 12, padding: "12px 14px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", direction: "rtl" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 20 }}>{d.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.text, ...font }}>{d.name}</div>
                      <div style={{ fontSize: 10, color: C.gray3, ...font }}>{d.size}</div>
                    </div>
                  </div>
                  <button style={{ background: C.teal, color: C.white, border: "none", borderRadius: 8, padding: "6px 12px", fontSize: 11, fontWeight: 700, cursor: "pointer", ...font }}>تحميل ⬇</button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Message modal */}
      {msgOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "flex-end", zIndex: 200 }} onClick={() => setMsgOpen(false)}>
          <div style={{ background: C.white, width: "100%", borderRadius: "20px 20px 0 0", padding: 24 }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 16, fontWeight: 800, color: C.navy, ...font, marginBottom: 14, direction: "rtl" }}>✉️ مراسلة الأستاذ</div>
            <textarea
              value={msg} onChange={e => setMsg(e.target.value)} rows={4}
              placeholder="اكتب رسالتك هنا..."
              style={{ width: "100%", borderRadius: 12, border: `2px solid ${C.gray2}`, padding: 12, fontSize: 14, direction: "rtl", ...font, boxSizing: "border-box", resize: "none" }}
            />
            {sent ? (
              <div style={{ textAlign: "center", marginTop: 12, color: "#2E7D32", fontWeight: 700, ...font }}>✅ تم إرسال رسالتك بنجاح</div>
            ) : (
              <button onClick={() => { if (msg.trim()) setSent(true); }} style={{ width: "100%", marginTop: 12, background: C.navy, color: C.white, border: "none", borderRadius: 12, padding: 14, fontSize: 14, fontWeight: 700, cursor: "pointer", ...font }}>
                إرسال ✈️
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
