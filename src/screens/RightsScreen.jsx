/**
 * RightsScreen.jsx — حقوق التلميذ
 */
import { C, S } from "../theme";
import { Header } from "../components/ui";

const RIGHTS = [
  {
    id: 1, icon: "📚", color: "#1565C0", bg: "#E3F2FD",
    title: "الحق في التعليم",
    desc: "لكل تلميذ الحق في الحصول على تعليم جيد ومجاني وشامل وفق المناهج الوطنية المعتمدة. يُضمن له الوصول إلى جميع المواد الدراسية والأنشطة التربوية دون تمييز.",
  },
  {
    id: 2, icon: "⚖️", color: "#2E7D32", bg: "#E8F5E9",
    title: "الحق في المساواة",
    desc: "يتمتع جميع التلاميذ بحقوق متساوية بصرف النظر عن الجنس أو الأصل أو الوضع الاجتماعي. لا يُسمح بأي شكل من أشكال التمييز داخل المؤسسة التربوية.",
  },
  {
    id: 3, icon: "🫂", color: "#C62828", bg: "#FCE4EC",
    title: "الحق في الاحترام والكرامة",
    desc: "يُعامَل كل تلميذ باحترام وكرامة من قبل جميع أفراد الهيئة التعليمية والإدارية. يُمنع كل إهانة أو انتقاص من قيمة التلميذ أو تعريضه للإحراج.",
  },
  {
    id: 4, icon: "🛡️", color: "#6A1B9A", bg: "#EDE7F6",
    title: "الحق في الحماية",
    desc: "يحق لكل تلميذ الحماية من العنف الجسدي والنفسي والتنمر بجميع أشكاله داخل المؤسسة وخارجها. على الإدارة اتخاذ الإجراءات الفورية لحماية التلميذ.",
  },
  {
    id: 5, icon: "🗣️", color: "#E65100", bg: "#FFF3E0",
    title: "الحق في التعبير والمشاركة",
    desc: "يحق للتلميذ التعبير عن رأيه باحترام وأدب. يُشجَّع على المشاركة في مجالس التلاميذ، النوادي المدرسية، والأنشطة اللاصفية.",
  },
  {
    id: 6, icon: "📖", color: "#006064", bg: "#E0F7FA",
    title: "الحق في الوصول إلى الموارد التعليمية",
    desc: "يحق لكل تلميذ الاستفادة من المكتبة المدرسية والوسائل التعليمية والتكنولوجيا الحديثة المتاحة. يُزوَّد بالكتب المدرسية اللازمة في بداية كل موسم.",
  },
  {
    id: 7, icon: "🌱", color: "#F57F17", bg: "#FFF8E1",
    title: "الحق في بيئة تعليمية آمنة",
    desc: "يحق للتلميذ التعلم في بيئة نظيفة وآمنة تُراعي احتياجاته الجسمية والنفسية. تُوفَّر له التهوية والإضاءة الكافية وفصول مُجهَّزة.",
  },
  {
    id: 8, icon: "🧠", color: "#283593", bg: "#E8EAF6",
    title: "الحق في الدعم النفسي والتوجيه",
    desc: "يحق لكل تلميذ الحصول على الدعم النفسي من مستشار التوجيه عند الحاجة. يُساعَد في اكتشاف ميوله وقدراته وتحديد مساره الدراسي والمهني.",
  },
  {
    id: 9, icon: "🏃", color: "#558B2F", bg: "#F1F8E9",
    title: "الحق في الراحة والنشاط البدني",
    desc: "يحق للتلميذ الاستمتاع بأوقات الراحة والاستراحة بين الحصص. تُنظَّم له حصص التربية البدنية والألعاب الرياضية لتنمية صحته الجسدية.",
  },
  {
    id: 10, icon: "📝", color: "#4E342E", bg: "#EFEBE9",
    title: "الحق في التقييم العادل",
    desc: "يحق للتلميذ التقييم الموضوعي والشفاف لمستواه الدراسي. يُطَّلع على نتائجه وملاحظات الأساتذة بانتظام ويُحق له الطعن في النتائج وفق الإجراءات الرسمية.",
  },
];

export function RightsScreen({ onBack }) {
  return (
    <div style={{ ...S.screen, paddingBottom: 40 }}>
      <Header title="حقوق التلميذ" onBack={onBack} />

      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg,#2E7D32,#1B5E20)`, padding: "20px 20px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>⚖️</div>
        <div style={{ color: C.white, fontSize: 16, fontWeight: 800, fontFamily: "'Cairo','Segoe UI',sans-serif", marginBottom: 4 }}>ميثاق حقوق التلميذ</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>وفق المنظومة التربوية الجزائرية والمواثيق الدولية لحقوق الطفل</div>
      </div>

      {/* Intro card */}
      <div style={{ margin: "16px 16px 8px", background: "#E8F5E9", borderRadius: 12, padding: "14px 16px", border: "1.5px solid #2E7D32" }}>
        <div style={{ fontSize: 13, color: "#1B5E20", fontFamily: "'Cairo','Segoe UI',sans-serif", lineHeight: 2, direction: "rtl" }}>
          تكفل الجزائر لكل طفل حقه في التعليم، وتضمن له كل الحقوق الأساسية داخل المؤسسة التربوية وفق أحكام الدستور والقوانين المعمول بها. يُشكّل هذا الميثاق إطاراً مرجعياً لتفعيل حقوق التلميذ يومياً.
        </div>
      </div>

      {/* Rights grid */}
      <div style={{ padding: "8px 16px" }}>
        {RIGHTS.map((r) => (
          <div key={r.id} style={{ background: C.white, borderRadius: 14, padding: "16px", marginBottom: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.07)", borderRight: `4px solid ${r.color}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, direction: "rtl" }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: r.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{r.icon}</div>
              <div>
                <div style={{ fontSize: 8, color: r.color, fontWeight: 900, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>الحق {r.id}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.navy, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>{r.title}</div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: C.text, fontFamily: "'Cairo','Segoe UI',sans-serif", lineHeight: 1.9, direction: "rtl" }}>{r.desc}</div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ margin: "0 16px 16px", background: `linear-gradient(135deg,${C.navy},#1a4a9e)`, borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 22, marginBottom: 6 }}>📣</div>
        <div style={{ color: C.white, fontSize: 13, fontWeight: 700, fontFamily: "'Cairo','Segoe UI',sans-serif", marginBottom: 4 }}>هل حقوقك مُنتهَكة؟</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>توجّه لمستشار التوجيه أو الإدارة مباشرة — مكتبنا مفتوح لك دائماً</div>
      </div>
    </div>
  );
}
