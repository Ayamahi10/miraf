import { useState, useEffect } from "react";
import { useSpeak } from "../hooks/useSpeak";
import { C, S } from "../theme";
import { Header } from "../components/ui";

// Chatbot IA. Appelle ton propre backend (api/guidance.js) plutôt que l'API
// Anthropic directement, pour ne jamais exposer ta clé API côté client.
export function GuidanceScreen({ onBack }) {
  const { speak } = useSpeak();
  const [msgs, setMsgs] = useState([{ role: "bot", text: "مرحباً! أنا مستشار التوجيه الآلي 🤖\nكيف يمكنني مساعدتك اليوم؟" }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => { speak("مرحباً! أنا مستشار التوجيه الآلي. كيف يمكنني مساعدتك اليوم؟"); }, []);

  const send = async () => {
    if (!input.trim() || loading) return;
    const txt = input.trim();
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: txt }]);
    setLoading(true);
    try {
      const r = await fetch("/api/guidance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: txt }),
      });
      const d = await r.json();
      const ans = d.answer || "عذراً، حدث خطأ.";
      setMsgs((m) => [...m, { role: "bot", text: ans }]);
      speak(ans);
    } catch {
      const err = "تعذّر الاتصال، حاول مجدداً.";
      setMsgs((m) => [...m, { role: "bot", text: err }]);
      speak(err);
    }
    setLoading(false);
  };

  return (
    <div style={{ ...S.screen, display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header title="مستشار التوجيه الآلي 🤖" onBack={onBack} />
      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        {msgs.map((m, i) => (
          <div key={i} onClick={() => speak(m.text)} style={{ maxWidth: "82%", alignSelf: m.role === "user" ? "flex-start" : "flex-end", background: m.role === "user" ? C.navy : C.white, color: m.role === "user" ? C.white : C.text, padding: "12px 16px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-wrap", cursor: "pointer" }}>{m.text}</div>
        ))}
        {loading && <div style={{ alignSelf: "flex-end", background: C.white, borderRadius: 16, padding: "12px 16px", color: C.gray3 }}>⏳ جارٍ التفكير...</div>}
      </div>
      <div style={{ padding: "12px 16px 20px", background: C.white, display: "flex", gap: 8, borderTop: `1px solid ${C.gray1}` }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="اكتب سؤالك هنا..." style={{ flex: 1, padding: "12px 14px", borderRadius: 12, border: `2px solid ${C.gray2}`, fontSize: 14, direction: "rtl" }} />
        <button onClick={send} disabled={loading} style={{ background: loading ? C.gray2 : C.navy, color: C.white, border: "none", borderRadius: 12, padding: "12px 18px", cursor: loading ? "default" : "pointer", fontSize: 18 }}>✈️</button>
      </div>
    </div>
  );
}
