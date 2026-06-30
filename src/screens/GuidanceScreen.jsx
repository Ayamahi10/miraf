/**
 * GuidanceScreen.jsx — مستشار التوجيه الآلي
 * Offline AI-style guidance chatbot with smart keyword matching,
 * stream recommendations, FAQs, and resources.
 */
import { useState, useRef, useEffect } from "react";
import { C, S } from "../theme";
import { Header } from "../components/ui";

const font = { fontFamily: "'Cairo','Segoe UI',sans-serif" };

// ── Knowledge base — keyword → answer ────────────────────────────────────────
const KB = [
  {
    keys: ["رياضيات","علوم","فيزياء","تقنية","هندسة","رياضي"],
    answer: `🔬 **شعبة العلوم والتكنولوجيا**\n\nبناءً على اهتمامك بالرياضيات والعلوم التطبيقية، أنصحك بـ:\n\n• شعبة **الرياضيات** (BAC رياضي) → تفتح أمامك أبواب الهندسة والطب والصيدلة\n• شعبة **العلوم التجريبية** → مثالية للطب والبيولوجيا وعلم الأحياء\n• شعبة **التقني الرياضي** → للراغبين في الهندسة الصناعية والميكانيك\n\n📌 المهن المقترحة: مهندس، طبيب، صيدلاني، عالم، مبرمج`,
  },
  {
    keys: ["أدب","لغة","تاريخ","جغرافيا","فلسفة","قراءة","كتابة","إنسانية"],
    answer: `📜 **شعبة الآداب والعلوم الإنسانية**\n\nاهتمامك بالأدب والتاريخ يدل على شخصية تحليلية ومبدعة. إليك خياراتك:\n\n• شعبة **الآداب والفلسفة** → للمهتمين بالتفكير النقدي والكتابة الأكاديمية\n• شعبة **الآداب واللغات الأجنبية** → للراغبين في تعلم اللغات وأعمال الترجمة\n• شعبة **التاريخ والجغرافيا** → لمهن التعليم والبحث والدبلوماسية\n\n📌 المهن المقترحة: أستاذ، صحفي، محامي، دبلوماسي، مترجم`,
  },
  {
    keys: ["اقتصاد","تسيير","مال","محاسبة","تجارة","إدارة","أعمال"],
    answer: `💼 **شعبة التسيير والاقتصاد**\n\nاهتمامك بالاقتصاد والأعمال يُشير إلى مواهب قيادية وتحليلية. نقترح عليك:\n\n• شعبة **التسيير والاقتصاد** → للمهتمين بإدارة الأعمال والتخطيط\n• دراسات **علوم تجارية** → لمهن المحاسبة والمراجعة المالية\n• **علوم اقتصادية** → للتحليل الاقتصادي والسياسات العامة\n\n📌 المهن المقترحة: محاسب، مدير مالي، محلل اقتصادي، رجل أعمال`,
  },
  {
    keys: ["رسم","فن","موسيقى","إبداع","تصميم","فنون"],
    answer: `🎨 **المسار الإبداعي والفني**\n\nالإبداع موهبة نادرة. إليك المسارات الملائمة لك:\n\n• **التصميم الجرافيكي** → دراسات في الفنون التطبيقية\n• **التعليم الفني** → أستاذ فنون في المدارس\n• **العمارة** → تجمع بين الفن والعلوم التطبيقية\n• **الإعلام والاتصال** → للمهتمين بالمحتوى الرقمي والإعلان\n\n📌 المهن المقترحة: مصمم، معماري، مصوّر، منتج محتوى`,
  },
  {
    keys: ["حاسوب","إعلام آلي","برمجة","تقنية معلومات","كمبيوتر","ذكاء اصطناعي"],
    answer: `💻 **مسار الإعلام الآلي والتكنولوجيا**\n\nشغفك بالتقنية يفتح لك مستقبلاً واعداً. إليك التوجه:\n\n• **شعبة التقني الرياضي** في الثانوي → للانتقال لدراسة الإعلام الآلي\n• **بكالوريوس علوم الحاسوب** في الجامعة → البرمجة وتطوير البرمجيات\n• **الذكاء الاصطناعي وتحليل البيانات** → التخصصات الأكثر طلباً\n\n📌 المهن المقترحة: مطوّر تطبيقات، مهندس شبكات، خبير أمن معلوماتي`,
  },
  {
    keys: ["طب","صحة","ممرض","علاج","مستشفى","صيدلية"],
    answer: `🏥 **المسار الطبي والصحي**\n\nالطموح نحو خدمة الإنسان مسار عظيم. إليك ما تحتاجه:\n\n• **البكالوريا علوم تجريبية** بمعدل عالٍ → شرط للالتحاق بكليات الطب\n• **طب الأسنان والصيدلة** → تخصصات مطلوبة جداً\n• **التمريض وعلوم طبية مساعدة** → مسارات أسرع وذات قيمة\n\n📌 ملاحظة: يتطلب قبول كلية الطب معدل بكالوريا 15/20 أو أكثر`,
  },
  {
    keys: ["تعليم","تدريس","أستاذ","تربية","مدرسة"],
    answer: `👩‍🏫 **مسار التعليم والتربية**\n\nالتعليم رسالة نبيلة وحاجة وطنية. إليك الطريق:\n\n• **المدارس العليا للأساتذة (ENS)** → لتكوين أساتذة التعليم الثانوي\n• **معاهد تكوين المعلمين** → لأساتذة الابتدائي والمتوسط\n• **علوم التربية** في الجامعة → للراغبين في البحث التربوي\n\n📌 المهن: معلم، أستاذ، مستشار تربوي، مدير مؤسسة`,
  },
  {
    keys: ["قانون","حقوق","عدالة","شرطة","جيش","أمن"],
    answer: `⚖️ **مسار الحقوق والأمن**\n\nالدفاع عن العدالة والوطن مسار شريف. الخيارات:\n\n• **كلية الحقوق** → المحاماة، القضاء، التوثيق\n• **كلية العلوم السياسية** → الدبلوماسية والإدارة العامة\n• **المدارس العسكرية والشرطية** → بعد البكالوريا بمسابقة\n\n📌 المهن: محامي، قاضي، ضابط شرطة، دبلوماسي`,
  },
  {
    keys: ["مرحبا","السلام","اهلا","أهلاً","هلا"],
    answer: `مرحباً بك! 👋\n\nأنا مستشار التوجيه الآلي معراف. يمكنني مساعدتك في:\n\n• اختيار الشعبة المناسبة في الثانوي\n• التعرف على المسارات الجامعية\n• اكتشاف المهن المناسبة لاهتمامك\n• الإجابة على أسئلتك التربوية\n\nأخبرني عن اهتماماتك ومادتك المفضّلة لأبدأ مساعدتك 🎓`,
  },
  {
    keys: ["شكرا","شكراً","ممتاز","جيد","بارك الله"],
    answer: "شكراً لك! 😊\n\nيسعدني أن المعلومات كانت مفيدة. لا تتردد في السؤال عن أي موضوع آخر — أنا هنا دائماً لمساعدتك في رسم مستقبلك التعليمي والمهني. 🌟",
  },
  {
    keys: ["مدينة","مدرسة","قسنطينة","وهران","الجزائر","جامعة"],
    answer: `🏛️ **الجامعات والمؤسسات التعليمية في الجزائر**\n\nتمتلك الجزائر شبكة واسعة من الجامعات والمعاهد:\n\n• **جامعة الجزائر 1، 2، 3** → متعددة التخصصات\n• **جامعة قسنطينة وعنابة** → علوم وتقنية وطب\n• **جامعة وهران** → علوم اجتماعية وطب\n• **المدارس العليا للأساتذة** → في كل ولايات كبرى\n\nاختر المؤسسة الأقرب إليك وتحقق من التخصصات المتاحة`,
  },
];

const FAQS = [
  { q: "متى أحدد شعبتي في الثانوي؟",         a: "يتم اختيار الشعبة في نهاية السنة الأولى ثانوي بناءً على نتائجك واهتماماتك وتوصية الأستاذ." },
  { q: "ما هو المعدل المطلوب لدخول كلية الطب؟", a: "يتطلب الالتحاق بكلية الطب الجزائرية معدل لا يقل عن 14-15/20 في البكالوريا شعبة علوم تجريبية." },
  { q: "هل يمكن تغيير الشعبة بعد البكالوريا؟",  a: "نعم، يمكن الالتحاق بتخصصات متعددة عبر البوابة الوطنية للتوجيه الجامعي حسب المعدل المحصّل." },
  { q: "ما هو الفرق بين الليسانس والهندسة؟",    a: "الليسانس (LMD): 3 سنوات + ماستر 2 سنتين. الهندسة والطب: تكوين متكامل 5-7 سنوات." },
  { q: "ما هي أكثر التخصصات طلباً في سوق العمل؟", a: "أكثر التخصصات طلباً: الإعلام الآلي، الهندسة، الطب، التعليم، الاقتصاد والمحاسبة." },
];

const SUGGESTIONS = [
  "أحب الرياضيات والفيزياء",
  "مادتي المفضلة اللغة العربية",
  "أريد العمل في الطب",
  "أحب الحاسوب والبرمجة",
  "لا أعرف ما يناسبني",
];

function getBotReply(text) {
  const lower = text.toLowerCase();
  for (const entry of KB) {
    if (entry.keys.some(k => lower.includes(k))) {
      return entry.answer;
    }
  }
  return `🤔 سؤال جيد!\n\nللإجابة بدقة، أحتاج معرفة:\n\n• ما المادة التي تحبها أكثر؟\n• ما هواياتك واهتماماتك؟\n• ما المهنة التي تحلم بها؟\n\nأخبرني بذلك وسأقترح عليك أفضل مسار دراسي يناسبك 🎓`;
}

export function GuidanceScreen({ onBack }) {
  const [tab, setTab] = useState("chat");
  const [msgs, setMsgs] = useState([
    { role: "bot", text: "مرحباً! أنا مستشار التوجيه الآلي 🤖\n\nيمكنني مساعدتك في اختيار شعبتك الدراسية ومسارك المهني.\n\nأخبرني عن اهتماماتك أو اختر إحدى الاقتراحات أدناه 👇" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = text.trim();
    setInput("");
    setMsgs(m => [...m, { role: "user", text: userMsg }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs(m => [...m, { role: "bot", text: getBotReply(userMsg) }]);
    }, 900);
  };

  return (
    <div style={{ ...S.screen, display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header title="مستشار التوجيه الآلي 🤖" onBack={onBack} />

      {/* Tab bar */}
      <div style={{ display: "flex", background: C.white, borderBottom: `2px solid ${C.gray1}` }}>
        {[["chat","💬 محادثة"], ["faq","❓ أسئلة شائعة"], ["resources","📚 موارد"]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            flex: 1, padding: "10px 0", border: "none", background: "none",
            ...font, fontWeight: 700, fontSize: 12, cursor: "pointer",
            color: tab === id ? C.navy : C.gray3,
            borderBottom: tab === id ? `3px solid ${C.teal}` : "3px solid transparent",
          }}>{label}</button>
        ))}
      </div>

      {/* ── CHAT TAB ── */}
      {tab === "chat" && (
        <>
          <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{
                maxWidth: "85%",
                alignSelf: m.role === "user" ? "flex-start" : "flex-end",
                background: m.role === "user" ? C.navy : C.white,
                color: m.role === "user" ? C.white : C.text,
                padding: "12px 14px",
                borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                fontSize: 13, lineHeight: 1.9, whiteSpace: "pre-wrap",
                ...font, direction: "rtl",
              }}>{m.text}</div>
            ))}
            {typing && (
              <div style={{ alignSelf: "flex-end", background: C.white, borderRadius: 16, padding: "12px 16px", color: C.gray3, ...font, fontSize: 13 }}>
                <span style={{ animation: "pulse 1s infinite" }}>⏳ يُفكّر...</span>
              </div>
            )}
            {/* Suggestions chips — show after first bot message only */}
            {msgs.length === 1 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "flex-end" }}>
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} onClick={() => sendMessage(s)} style={{
                    background: "#EDE7F6", color: "#4527A0", border: "none",
                    borderRadius: 20, padding: "6px 12px", fontSize: 12, fontWeight: 700,
                    cursor: "pointer", ...font,
                  }}>{s}</button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "10px 14px 18px", background: C.white, display: "flex", gap: 8, borderTop: `1px solid ${C.gray1}` }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage(input)}
              placeholder="اكتب سؤالك هنا..."
              style={{ flex: 1, padding: "12px 14px", borderRadius: 12, border: `2px solid ${C.gray2}`, fontSize: 13, direction: "rtl", ...font }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || typing}
              style={{ background: !input.trim() || typing ? C.gray2 : C.navy, color: C.white, border: "none", borderRadius: 12, padding: "12px 16px", cursor: "pointer", fontSize: 18 }}
            >✈️</button>
          </div>
        </>
      )}

      {/* ── FAQ TAB ── */}
      {tab === "faq" && (
        <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
          <div style={{ fontSize: 13, color: C.gray3, ...font, marginBottom: 12, direction: "rtl" }}>أسئلة يطرحها التلاميذ كثيراً</div>
          {FAQS.map((f, i) => (
            <div key={i} style={{ background: C.white, borderRadius: 14, marginBottom: 10, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
              <div onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", cursor: "pointer", direction: "rtl" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: C.navy, ...font }}>{f.q}</span>
                <span style={{ fontSize: 14, color: C.gray3, transform: openFaq === i ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
              </div>
              {openFaq === i && (
                <div style={{ padding: "0 16px 14px", fontSize: 13, color: C.text, ...font, lineHeight: 1.9, direction: "rtl" }}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── RESOURCES TAB ── */}
      {tab === "resources" && (
        <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
          {[
            { icon: "🎓", title: "البوابة الوطنية للتوجيه", desc: "orientation.onps.dz — تسجيل ورغبات الجامعة", color: C.navy },
            { icon: "📊", title: "مناهج التعليم الثانوي", desc: "تعرّف على مناهج كل شعبة وخططها الدراسية", color: "#2E7D32" },
            { icon: "💼", title: "سوق العمل الجزائري", desc: "أكثر المهن طلباً والتخصصات الواعدة لـ2030", color: "#E65100" },
            { icon: "🏛️", title: "دليل الجامعات والمعاهد", desc: "قائمة شاملة بجميع مؤسسات التعليم العالي", color: "#6A1B9A" },
            { icon: "📝", title: "نماذج اختبارات البكالوريا", desc: "نماذج الاختبارات السابقة وملاحق التصحيح", color: "#C62828" },
            { icon: "🤝", title: "تواصل مع مستشار التوجيه", desc: "مكتب التوجيه — مفتوح كل يوم من 8ص إلى 4م", color: C.teal },
          ].map((r, i) => (
            <div key={i} style={{ background: C.white, borderRadius: 14, padding: 14, marginBottom: 12, display: "flex", gap: 12, alignItems: "center", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", direction: "rtl" }}>
              <div style={{ width: 50, height: 50, borderRadius: 12, background: `${r.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{r.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: C.navy, ...font }}>{r.title}</div>
                <div style={{ fontSize: 12, color: C.gray3, ...font, marginTop: 3 }}>{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  );
}
