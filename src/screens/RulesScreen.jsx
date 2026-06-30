/**
 * RulesScreen.jsx — القانون الداخلي للمؤسسة
 * Comprehensive school rules with sections, icons, and collapsible cards.
 */
import { useState } from "react";
import { C, S } from "../theme";
import { Header } from "../components/ui";

const SECTIONS = [
  {
    id: "attendance",
    icon: "🕐",
    title: "الحضور والانضباط",
    color: "#E3F2FD",
    border: "#1565C0",
    items: [
      "يلتزم التلميذ بالحضور اليومي المنتظم وفق التوقيت الرسمي للمؤسسة.",
      "يُعدّ التأخر المتكرر عن ثلاث مرات في الأسبوع غياباً غير مبرر.",
      "كل غياب يستوجب تقديم مبرر كتابي موقّع من وليّ الأمر في اليوم الأول للعودة.",
      "الغياب غير المبرر لأكثر من ثلاثة أيام متتالية يستوجب التحقيق الإداري.",
      "يُحفظ سجل الحضور وتُرسَل التقارير الشهرية لأولياء الأمور.",
    ],
  },
  {
    id: "behavior",
    icon: "🎓",
    title: "السلوك داخل الفصل",
    color: "#E8F5E9",
    border: "#2E7D32",
    items: [
      "يحترم التلميذ الأستاذ والزملاء ويستمع باهتمام أثناء الشرح.",
      "يُمنع استخدام الهاتف النقّال داخل الفصل أثناء الحصة.",
      "يُحافظ على نظافة الفصل ويضع الأوراق في سلة المهملات.",
      "يرفع التلميذ يده قبل الكلام ولا يقاطع الأستاذ أو الزملاء.",
      "يأتي التلميذ بالأدوات والكتب اللازمة لكل حصة.",
      "يُمنع الأكل والشرب داخل قاعة الدراسة.",
    ],
  },
  {
    id: "respect",
    icon: "🤝",
    title: "الاحترام المتبادل",
    color: "#FFF3E0",
    border: "#E65100",
    items: [
      "يُعامل جميع أفراد المجتمع المدرسي بالاحترام والتقدير بصرف النظر عن الاختلافات.",
      "يُمنع التنمر والإيذاء اللفظي أو الجسدي لأي سبب كان.",
      "يُحترم ممتلكات الآخرين ولا يُؤخذ شيء دون إذن.",
      "يُستخدم أسلوب راقٍ في التعبير وتُتجنب الألفاظ الجارحة.",
      "يُبادر التلميذ بالتحية والابتسامة مع الجميع.",
    ],
  },
  {
    id: "safety",
    icon: "🛡️",
    title: "السلامة والأمان",
    color: "#FCE4EC",
    border: "#C62828",
    items: [
      "يُمنع الجري داخل أروقة المؤسسة والتسلق على الحواجز أو الأثاث.",
      "يُبلَّغ الإدارة فوراً عن أي حادث أو سلوك مشبوه.",
      "يُمنع إحضار أي أداة حادة أو خطيرة إلى المؤسسة.",
      "يُلتزم بتعليمات الإخلاء في حالات الطوارئ.",
      "يُستخدم طريق مخصص عند الدخول والخروج لتفادي الازدحام.",
    ],
  },
  {
    id: "uniform",
    icon: "👕",
    title: "الزي المدرسي والمظهر",
    color: "#EDE7F6",
    border: "#4527A0",
    items: [
      "يرتدي التلميذ الزي المدرسي الرسمي في جميع الأيام الدراسية.",
      "يكون الزي نظيفاً ومرتباً ويعكس الانضباط المؤسسي.",
      "تُمنع الإكسسوارات المبالَغ فيها أو الألبسة غير اللائقة.",
      "يُعتمد الزي الرياضي حصراً خلال حصص التربية البدنية.",
    ],
  },
  {
    id: "property",
    icon: "🏫",
    title: "المحافظة على ممتلكات المؤسسة",
    color: "#E0F7FA",
    border: "#006064",
    items: [
      "يُحافظ على الكتب المدرسية والمعدات المقدمة من المؤسسة.",
      "يُعوَّض كل تلف متعمد للأثاث أو المعدات من قِبل وليّ الأمر.",
      "يُمنع الكتابة على الطاولات أو الجدران أو أي سطح في المؤسسة.",
      "يُبلَّغ عن أي عطب أو خلل في التجهيزات للإدارة مباشرة.",
    ],
  },
  {
    id: "discipline",
    icon: "⚖️",
    title: "الجزاءات التأديبية",
    color: "#FFF8E1",
    border: "#F57F17",
    items: [
      "الإنذار الشفوي: للمخالفات البسيطة الأولى.",
      "الإنذار الكتابي: في حالة التكرار أو المخالفة الجسيمة.",
      "الاستدعاء الفوري لوليّ الأمر: عند استمرار المخالفات.",
      "الإيقاف المؤقت: لا يتجاوز ثلاثة أيام وفق السلّم التأديبي.",
      "الإحالة إلى مجلس التأديب: في الحالات الجسيمة وفق المادة 50 من القانون الداخلي.",
    ],
  },
];

function SectionCard({ section }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", marginBottom: 12 }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{ background: section.color, borderRight: `4px solid ${section.border}`, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>{section.icon}</span>
          <span style={{ fontSize: 15, fontWeight: 800, color: C.navy, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>{section.title}</span>
        </div>
        <span style={{ fontSize: 18, color: C.gray3, transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
      </div>
      {open && (
        <div style={{ background: "#fff", padding: "12px 16px 16px" }}>
          {section.items.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, direction: "rtl" }}>
              <span style={{ color: section.border, fontWeight: 900, fontSize: 16, flexShrink: 0 }}>•</span>
              <span style={{ fontSize: 14, color: C.text, fontFamily: "'Cairo','Segoe UI',sans-serif", lineHeight: 1.8 }}>{item}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function RulesScreen({ onBack }) {
  return (
    <div style={{ ...S.screen, paddingBottom: 40 }}>
      <Header title="القانون الداخلي للمؤسسة" onBack={onBack} />

      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg,${C.navy},#1a4a9e)`, padding: "20px 20px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>📜</div>
        <div style={{ color: C.white, fontSize: 16, fontWeight: 800, fontFamily: "'Cairo','Segoe UI',sans-serif", marginBottom: 4 }}>القانون الداخلي</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>المؤسسة التربوية • السنة الدراسية 2025-2026</div>
      </div>

      {/* Intro */}
      <div style={{ margin: "16px 16px 8px", background: "#FFF8E1", borderRadius: 12, padding: "14px 16px", border: `1.5px solid ${C.gold}` }}>
        <div style={{ fontSize: 13, color: "#5D4037", fontFamily: "'Cairo','Segoe UI',sans-serif", lineHeight: 2, direction: "rtl" }}>
          يُعدّ القانون الداخلي الوثيقة المرجعية التي تُنظّم الحياة المدرسية وتُحدّد حقوق وواجبات جميع أطراف العملية التربوية من تلاميذ وأساتذة وإداريين. يلتزم كل تلميذ بالتوقيع على هذه الوثيقة مع وليّ أمره في بداية كل سنة دراسية.
        </div>
      </div>

      <div style={{ padding: "8px 16px" }}>
        {SECTIONS.map(s => <SectionCard key={s.id} section={s} />)}
      </div>

      {/* Footer */}
      <div style={{ margin: "0 16px 16px", background: C.navy, borderRadius: 12, padding: "14px 16px", textAlign: "center" }}>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>
          📌 هذا القانون مستند إلى المرسوم التنفيذي رقم 09-152 المتعلق بالحياة المدرسية في الجزائر
        </div>
      </div>
    </div>
  );
}
